import * as THREE from 'three';

export type VoxelColorInput =
  | number
  | ((x: number, y: number, z: number) => number | null | undefined);

export interface BuildVoxelMeshOptions {
  voxelSize: number;
  origin?: { x: number; y: number; z: number };
  roughness?: number;
  metalness?: number;
  emissive?: number;
  emissiveIntensity?: number;
  aoStrength?: number;
  edgeGridOpacity?: number;
  outlineColor?: number;
  outlineOpacity?: number;
  castShadow?: boolean;
  receiveShadow?: boolean;
}

interface FaceDef {
  dir: [number, number, number];
  t: [number, number, number];
  b: [number, number, number];
  shade: number;
}

const VOXEL_FACES: readonly FaceDef[] = [
  { dir: [0, 1, 0], t: [1, 0, 0], b: [0, 0, -1], shade: 1.08 },
  { dir: [0, -1, 0], t: [1, 0, 0], b: [0, 0, 1], shade: 0.64 },
  { dir: [0, 0, 1], t: [1, 0, 0], b: [0, 1, 0], shade: 1.0 },
  { dir: [0, 0, -1], t: [-1, 0, 0], b: [0, 1, 0], shade: 0.81 },
  { dir: [1, 0, 0], t: [0, 0, -1], b: [0, 1, 0], shade: 0.9 },
  { dir: [-1, 0, 0], t: [0, 0, 1], b: [0, 1, 0], shade: 0.85 },
];

function axisDirRank(vx: number, vy: number, vz: number): number {
  return (vx + 1) * 9 + (vy + 1) * 3 + (vz + 1);
}

const textureCache = new Map<number, THREE.CanvasTexture>();

/**
 * MagicaVoxel 精细体素微棱线贴图（NearestFilter 零模糊）
 */
export function getVoxelCellEdgeTexture(edgeOpacity = 0.065): THREE.CanvasTexture {
  const key = Math.round(edgeOpacity * 1000);
  const hit = textureCache.get(key);
  if (hit) return hit;

  const size = 16;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, size, size);

  if (edgeOpacity > 0.005) {
    const darkByte = Math.max(185, Math.round(255 * (1 - edgeOpacity)));
    const midByte = Math.max(205, Math.round(255 * (1 - edgeOpacity * 0.45)));
    ctx.fillStyle = `rgb(${midByte},${midByte},${midByte})`;
    ctx.fillRect(0, 0, size, 1);
    ctx.fillRect(0, 0, 1, size);

    ctx.fillStyle = `rgb(${darkByte},${darkByte},${darkByte})`;
    ctx.fillRect(0, size - 1, size, 1);
    ctx.fillRect(size - 1, 0, 1, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}

// 30-bit 紧凑整数坐标打包 [-512..+511]^3，零字符串分配，支持十万级精细体素毫秒级编译！
const OFFSET = 512;
function packCoord(x: number, y: number, z: number): number {
  return ((x + OFFSET) & 1023) | (((y + OFFSET) & 1023) << 10) | (((z + OFFSET) & 1023) << 20);
}

function resolveColor(
  input: VoxelColorInput,
  x: number,
  y: number,
  z: number
): number | null {
  if (typeof input === 'number') return input;
  const res = input(x, y, z);
  return res === undefined ? null : res;
}

export class VoxelGrid {
  private readonly cells = new Map<number, number>();

  set(x: number, y: number, z: number, color: number): this {
    this.cells.set(packCoord(Math.round(x), Math.round(y), Math.round(z)), color);
    return this;
  }

  del(x: number, y: number, z: number): this {
    this.cells.delete(packCoord(Math.round(x), Math.round(y), Math.round(z)));
    return this;
  }

  has(x: number, y: number, z: number): boolean {
    return this.cells.has(packCoord(x, y, z));
  }

  get size(): number {
    return this.cells.size;
  }

  box(
    x0: number,
    y0: number,
    z0: number,
    x1: number,
    y1: number,
    z1: number,
    colorInput: VoxelColorInput
  ): this {
    const minX = Math.min(Math.round(x0), Math.round(x1));
    const maxX = Math.max(Math.round(x0), Math.round(x1));
    const minY = Math.min(Math.round(y0), Math.round(y1));
    const maxY = Math.max(Math.round(y0), Math.round(y1));
    const minZ = Math.min(Math.round(z0), Math.round(z1));
    const maxZ = Math.max(Math.round(z0), Math.round(z1));

    for (let y = minY; y <= maxY; y++) {
      for (let z = minZ; z <= maxZ; z++) {
        for (let x = minX; x <= maxX; x++) {
          const c = resolveColor(colorInput, x, y, z);
          if (c !== null) {
            this.cells.set(packCoord(x, y, z), c);
          }
        }
      }
    }
    return this;
  }

  carveBox(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number): this {
    const minX = Math.min(Math.round(x0), Math.round(x1));
    const maxX = Math.max(Math.round(x0), Math.round(x1));
    const minY = Math.min(Math.round(y0), Math.round(y1));
    const maxY = Math.max(Math.round(y0), Math.round(y1));
    const minZ = Math.min(Math.round(z0), Math.round(z1));
    const maxZ = Math.max(Math.round(z0), Math.round(z1));
    for (let y = minY; y <= maxY; y++) {
      for (let z = minZ; z <= maxZ; z++) {
        for (let x = minX; x <= maxX; x++) {
          this.cells.delete(packCoord(x, y, z));
        }
      }
    }
    return this;
  }

  ellipsoid(
    cx: number,
    cy: number,
    cz: number,
    rx: number,
    ry: number,
    rz: number,
    colorInput: VoxelColorInput
  ): this {
    const minX = Math.floor(cx - rx);
    const maxX = Math.ceil(cx + rx);
    const minY = Math.floor(cy - ry);
    const maxY = Math.ceil(cy + ry);
    const minZ = Math.floor(cz - rz);
    const maxZ = Math.ceil(cz + rz);

    for (let y = minY; y <= maxY; y++) {
      for (let z = minZ; z <= maxZ; z++) {
        for (let x = minX; x <= maxX; x++) {
          const nx = (x - cx) / Math.max(0.45, rx);
          const ny = (y - cy) / Math.max(0.45, ry);
          const nz = (z - cz) / Math.max(0.45, rz);
          if (nx * nx + ny * ny + nz * nz <= 1.02) {
            const c = resolveColor(colorInput, x, y, z);
            if (c !== null) {
              this.cells.set(packCoord(x, y, z), c);
            }
          }
        }
      }
    }
    return this;
  }

  cylinderY(
    cx: number,
    cz: number,
    y0: number,
    y1: number,
    rx: number,
    rz: number,
    colorInput: VoxelColorInput
  ): this {
    const minY = Math.min(Math.round(y0), Math.round(y1));
    const maxY = Math.max(Math.round(y0), Math.round(y1));
    const minX = Math.floor(cx - rx);
    const maxX = Math.ceil(cx + rx);
    const minZ = Math.floor(cz - rz);
    const maxZ = Math.ceil(cz + rz);

    for (let y = minY; y <= maxY; y++) {
      for (let z = minZ; z <= maxZ; z++) {
        for (let x = minX; x <= maxX; x++) {
          const nx = (x - cx) / Math.max(0.45, rx);
          const nz = (z - cz) / Math.max(0.45, rz);
          if (nx * nx + nz * nz <= 1.03) {
            const c = resolveColor(colorInput, x, y, z);
            if (c !== null) {
              this.cells.set(packCoord(x, y, z), c);
            }
          }
        }
      }
    }
    return this;
  }

  stadiumY(
    cx: number,
    cz: number,
    halfSpanX: number,
    radiusZ: number,
    y0: number,
    y1: number,
    colorInput: VoxelColorInput
  ): this {
    const minY = Math.min(Math.round(y0), Math.round(y1));
    const maxY = Math.max(Math.round(y0), Math.round(y1));
    const minX = Math.floor(cx - halfSpanX - radiusZ);
    const maxX = Math.ceil(cx + halfSpanX + radiusZ);
    const minZ = Math.floor(cz - radiusZ);
    const maxZ = Math.ceil(cz + radiusZ);

    for (let y = minY; y <= maxY; y++) {
      for (let z = minZ; z <= maxZ; z++) {
        for (let x = minX; x <= maxX; x++) {
          const clampedX = Math.max(cx - halfSpanX, Math.min(cx + halfSpanX, x));
          const dx = x - clampedX;
          const dz = z - cz;
          if (dx * dx + dz * dz <= radiusZ * radiusZ + 0.25) {
            const c = resolveColor(colorInput, x, y, z);
            if (c !== null) {
              this.cells.set(packCoord(x, y, z), c);
            }
          }
        }
      }
    }
    return this;
  }

  line3D(
    x0: number,
    y0: number,
    z0: number,
    x1: number,
    y1: number,
    z1: number,
    radius: number,
    colorInput: VoxelColorInput
  ): this {
    const dist = Math.hypot(x1 - x0, y1 - y0, z1 - z0);
    const steps = Math.max(1, Math.ceil(dist * 2.6));
    const rCeil = Math.ceil(radius);
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const px = x0 + (x1 - x0) * t;
      const py = y0 + (y1 - y0) * t;
      const pz = z0 + (z1 - z0) * t;
      if (radius <= 0.6) {
        const ix = Math.round(px);
        const iy = Math.round(py);
        const iz = Math.round(pz);
        const c = resolveColor(colorInput, ix, iy, iz);
        if (c !== null) this.cells.set(packCoord(ix, iy, iz), c);
      } else {
        for (let dy = -rCeil; dy <= rCeil; dy++) {
          for (let dz = -rCeil; dz <= rCeil; dz++) {
            for (let dx = -rCeil; dx <= rCeil; dx++) {
              if (dx * dx + dy * dy + dz * dz <= radius * radius + 0.2) {
                const ix = Math.round(px + dx);
                const iy = Math.round(py + dy);
                const iz = Math.round(pz + dz);
                const c = resolveColor(colorInput, ix, iy, iz);
                if (c !== null) this.cells.set(packCoord(ix, iy, iz), c);
              }
            }
          }
        }
      }
    }
    return this;
  }

  /** 支持渐细圆锥体素束（用于精细漫画发束、自然叶片、人体工学手臂过渡） */
  taperedLine3D(
    x0: number,
    y0: number,
    z0: number,
    x1: number,
    y1: number,
    z1: number,
    rStart: number,
    rEnd: number,
    colorInput: VoxelColorInput
  ): this {
    const dist = Math.hypot(x1 - x0, y1 - y0, z1 - z0);
    const steps = Math.max(1, Math.ceil(dist * 2.8));
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const r = rStart + (rEnd - rStart) * t;
      const px = x0 + (x1 - x0) * t;
      const py = y0 + (y1 - y0) * t;
      const pz = z0 + (z1 - z0) * t;
      const rc = Math.ceil(r);
      for (let dy = -rc; dy <= rc; dy++) {
        for (let dz = -rc; dz <= rc; dz++) {
          for (let dx = -rc; dx <= rc; dx++) {
            if (dx * dx + dy * dy + dz * dz <= r * r + 0.18) {
              const ix = Math.round(px + dx);
              const iy = Math.round(py + dy);
              const iz = Math.round(pz + dz);
              const c = resolveColor(colorInput, ix, iy, iz);
              if (c !== null) this.cells.set(packCoord(ix, iy, iz), c);
            }
          }
        }
      }
    }
    return this;
  }

  /** 支持二次贝塞尔弧形渐尖体素束（专用于日漫少年尖锐弧形刺发簇、自然下垂弯折衣袖与植物脉络） */
  taperedCurve3D(
    x0: number,
    y0: number,
    z0: number,
    cx: number,
    cy: number,
    cz: number,
    x1: number,
    y1: number,
    z1: number,
    rStart: number,
    rEnd: number,
    colorInput: VoxelColorInput
  ): this {
    const chord =
      Math.hypot(cx - x0, cy - y0, cz - z0) + Math.hypot(x1 - cx, y1 - cy, z1 - cz);
    const steps = Math.max(2, Math.ceil(chord * 3.0));
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const omt = 1 - t;
      const px = omt * omt * x0 + 2 * omt * t * cx + t * t * x1;
      const py = omt * omt * y0 + 2 * omt * t * cy + t * t * y1;
      const pz = omt * omt * z0 + 2 * omt * t * cz + t * t * z1;
      const r = rStart + (rEnd - rStart) * t;
      if (r <= 0.55) {
        const ix = Math.round(px);
        const iy = Math.round(py);
        const iz = Math.round(pz);
        const c = resolveColor(colorInput, ix, iy, iz);
        if (c !== null) this.cells.set(packCoord(ix, iy, iz), c);
      } else {
        const rc = Math.ceil(r);
        for (let dy = -rc; dy <= rc; dy++) {
          for (let dz = -rc; dz <= rc; dz++) {
            for (let dx = -rc; dx <= rc; dx++) {
              if (dx * dx + dy * dy + dz * dz <= r * r + 0.16) {
                const ix = Math.round(px + dx);
                const iy = Math.round(py + dy);
                const iz = Math.round(pz + dz);
                const c = resolveColor(colorInput, ix, iy, iz);
                if (c !== null) this.cells.set(packCoord(ix, iy, iz), c);
              }
            }
          }
        }
      }
    }
    return this;
  }

  stampAsciiZ(
    leftX: number,
    bottomY: number,
    z0: number,
    z1: number,
    rowsTopToBottom: readonly string[],
    palette: Record<string, number>
  ): this {
    const h = rowsTopToBottom.length;
    const minZ = Math.min(Math.round(z0), Math.round(z1));
    const maxZ = Math.max(Math.round(z0), Math.round(z1));
    for (let rowIdx = 0; rowIdx < h; rowIdx++) {
      const row = rowsTopToBottom[rowIdx];
      const y = bottomY + (h - 1 - rowIdx);
      for (let colIdx = 0; colIdx < row.length; colIdx++) {
        const ch = row[colIdx];
        if (ch === '.' || ch === ' ') continue;
        const color = palette[ch];
        if (color === undefined) continue;
        for (let z = minZ; z <= maxZ; z++) {
          this.cells.set(packCoord(leftX + colIdx, y, z), color);
        }
      }
    }
    return this;
  }

  toBufferGeometry(options: BuildVoxelMeshOptions): THREE.BufferGeometry {
    const { voxelSize, origin = { x: 0, y: 0, z: 0 }, aoStrength = 1.0 } = options;

    const positions: number[] = [];
    const normals: number[] = [];
    const colors: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];

    const tmpColor = new THREE.Color();
    const cornerSigns: readonly [number, number][] = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ];
    const cornerUvs: readonly [number, number][] = [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1],
    ];
    const aoTable = [
      1.0,
      1.0 - 0.15 * aoStrength,
      1.0 - 0.3 * aoStrength,
      1.0 - 0.46 * aoStrength,
    ];

    let vertCount = 0;
    const map = this.cells;

    for (const [packed, color] of map.entries()) {
      const x = (packed & 1023) - OFFSET;
      const y = ((packed >> 10) & 1023) - OFFSET;
      const z = ((packed >> 20) & 1023) - OFFSET;

      tmpColor.setHex(color);
      const baseR = tmpColor.r;
      const baseG = tmpColor.g;
      const baseB = tmpColor.b;

      for (const face of VOXEL_FACES) {
        const [dx, dy, dz] = face.dir;
        const nx = x + dx;
        const ny = y + dy;
        const nz = z + dz;
        if (map.has(packCoord(nx, ny, nz))) continue;

        const [tx, ty, tz] = face.t;
        const [bx, by, bz] = face.b;
        let ao0 = 1;
        let ao1 = 1;
        let ao2 = 1;
        let ao3 = 1;

        for (let cIdx = 0; cIdx < 4; cIdx++) {
          const [su, sv] = cornerSigns[cIdx];
          const vx = (x + 0.5 + 0.5 * dx + 0.5 * su * tx + 0.5 * sv * bx - origin.x) * voxelSize;
          const vy = (y + 0.5 + 0.5 * dy + 0.5 * su * ty + 0.5 * sv * by - origin.y) * voxelSize;
          const vz = (z + 0.5 + 0.5 * dz + 0.5 * su * tz + 0.5 * sv * bz - origin.z) * voxelSize;

          positions.push(vx, vy, vz);
          normals.push(dx, dy, dz);
          uvs.push(cornerUvs[cIdx][0], cornerUvs[cIdx][1]);

          const side1 = map.has(packCoord(nx + su * tx, ny + su * ty, nz + su * tz)) ? 1 : 0;
          const side2 = map.has(packCoord(nx + sv * bx, ny + sv * by, nz + sv * bz)) ? 1 : 0;
          const diag = map.has(
            packCoord(nx + su * tx + sv * bx, ny + su * ty + sv * by, nz + su * tz + sv * bz)
          )
            ? 1
            : 0;
          const occ = side1 && side2 ? 3 : side1 + side2 + diag;
          const aoVal = aoTable[occ];
          if (cIdx === 0) ao0 = aoVal;
          else if (cIdx === 1) ao1 = aoVal;
          else if (cIdx === 2) ao2 = aoVal;
          else ao3 = aoVal;

          const lightMul = aoVal * face.shade;
          colors.push(
            Math.min(1, baseR * lightMul),
            Math.min(1, baseG * lightMul),
            Math.min(1, baseB * lightMul)
          );
        }

        if (ao0 + ao2 > ao1 + ao3) {
          indices.push(vertCount, vertCount + 1, vertCount + 2);
          indices.push(vertCount, vertCount + 2, vertCount + 3);
        } else {
          indices.push(vertCount + 1, vertCount + 2, vertCount + 3);
          indices.push(vertCount + 1, vertCount + 3, vertCount);
        }
        vertCount += 4;
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeBoundingSphere();
    return geo;
  }

  /**
   * 基于 3D 体素拓扑精确提取所有 90° 外凸轮廓边与内凹折痕边（自动剔除共面平缝，呈现锐利像素画描边质感）
   */
  toCreaseGeometry(options: Pick<BuildVoxelMeshOptions, 'voxelSize' | 'origin'>): THREE.BufferGeometry {
    const { voxelSize, origin = { x: 0, y: 0, z: 0 } } = options;
    const linePositions: number[] = [];
    const cornerSigns: readonly [number, number][] = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ];
    const map = this.cells;

    for (const packed of map.keys()) {
      const x = (packed & 1023) - OFFSET;
      const y = ((packed >> 10) & 1023) - OFFSET;
      const z = ((packed >> 20) & 1023) - OFFSET;

      for (const face of VOXEL_FACES) {
        const [dx, dy, dz] = face.dir;
        if (map.has(packCoord(x + dx, y + dy, z + dz))) continue;

        const [tx, ty, tz] = face.t;
        const [bx, by, bz] = face.b;
        const nRank = axisDirRank(dx, dy, dz);

        // 四个角点缓存
        const cx = [0, 0, 0, 0];
        const cy = [0, 0, 0, 0];
        const cz = [0, 0, 0, 0];
        for (let i = 0; i < 4; i++) {
          const [su, sv] = cornerSigns[i];
          cx[i] = (x + 0.5 + 0.5 * dx + 0.5 * su * tx + 0.5 * sv * bx - origin.x) * voxelSize;
          cy[i] = (y + 0.5 + 0.5 * dy + 0.5 * su * ty + 0.5 * sv * by - origin.y) * voxelSize;
          cz[i] = (z + 0.5 + 0.5 * dz + 0.5 * su * tz + 0.5 * sv * bz - origin.z) * voxelSize;
        }

        const edgeDirs: readonly [number, number, number, number, number][] = [
          [-bx, -by, -bz, 0, 1],
          [tx, ty, tz, 1, 2],
          [bx, by, bz, 2, 3],
          [-tx, -ty, -tz, 3, 0],
        ];

        for (const [ex, ey, ez, i0, i1] of edgeDirs) {
          const hasSide = map.has(packCoord(x + ex, y + ey, z + ez));
          const hasDiag = map.has(packCoord(x + dx + ex, y + dy + ey, z + dz + ez));
          if (hasSide && !hasDiag) continue; // 共面连续平缝，不画线

          const emit =
            hasSide && hasDiag
              ? nRank < axisDirRank(-ex, -ey, -ez)
              : nRank < axisDirRank(ex, ey, ez);

          if (emit) {
            linePositions.push(cx[i0], cy[i0], cz[i0], cx[i1], cy[i1], cz[i1]);
          }
        }
      }
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    lineGeo.computeBoundingSphere();
    return lineGeo;
  }

  toMesh(options: BuildVoxelMeshOptions): THREE.Mesh {
    const geo = this.toBufferGeometry(options);
    const hasOutline = options.outlineColor !== undefined && (options.outlineOpacity ?? 0.65) > 0;
    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      map: getVoxelCellEdgeTexture(options.edgeGridOpacity ?? 0.065),
      roughness: options.roughness ?? 0.8,
      metalness: options.metalness ?? 0.05,
      emissive:
        options.emissive !== undefined
          ? new THREE.Color(options.emissive)
          : new THREE.Color(0x000000),
      emissiveIntensity: options.emissiveIntensity ?? 0,
      polygonOffset: hasOutline,
      polygonOffsetFactor: hasOutline ? 1 : 0,
      polygonOffsetUnits: hasOutline ? 1 : 0,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = options.castShadow ?? true;
    mesh.receiveShadow = options.receiveShadow ?? true;

    if (hasOutline) {
      const creaseGeo = this.toCreaseGeometry(options);
      const creaseMat = new THREE.LineBasicMaterial({
        color: options.outlineColor,
        transparent: (options.outlineOpacity ?? 0.65) < 0.99,
        opacity: options.outlineOpacity ?? 0.65,
      });
      const lines = new THREE.LineSegments(creaseGeo, creaseMat);
      lines.raycast = () => {}; // 避免线框拦截射线检测
      mesh.add(lines);
    }

    return mesh;
  }
}
