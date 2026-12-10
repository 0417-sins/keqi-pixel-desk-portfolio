import * as THREE from 'three';
import type { CharacterPhase } from '../core/characterState';
import type { WorkId } from '../data/deskWorks';
import type { SceneTargetId } from '../pixel/hitTest';
import { ROOM_PALETTES, type RoomTimeMode } from '../pixel/palette';
import {
  createCampusMapPixelTexture,
  createIsleBlancGalleryAnimator,
  createPickleballScreenAnimator,
  createRemodPixelScreenTexture,
} from './textures';
import { VoxelGrid } from './voxelEngine';

export interface DioramaSceneHandle {
  scene: THREE.Scene;
  interactiveRoots: Map<SceneTargetId, THREE.Object3D>;
  pickables: THREE.Object3D[];
  getAnchorWorldPosition: (id: SceneTargetId, out?: THREE.Vector3) => THREE.Vector3;
  setTimeMode: (mode: RoomTimeMode) => void;
  triggerWorkLaunchAction: (workId: WorkId) => void;
  updateFrame: (
    timeSec: number,
    dtSec: number,
    hovered: SceneTargetId | null,
    characterPhase: CharacterPhase
  ) => void;
  dispose: () => void;
}

function tagPickableHierarchy(
  root: THREE.Object3D,
  targetId: SceneTargetId,
  pickables: THREE.Object3D[]
): void {
  root.userData.targetId = targetId;
  root.traverse((child) => {
    child.userData.targetId = targetId;
    if ((child as THREE.Mesh).isMesh) {
      pickables.push(child);
    }
  });
}

function hash3(x: number, y: number, z: number): number {
  let n = x * 374761393 + y * 668265263 + z * 2147483647;
  n = (n ^ (n >> 13)) * 1274126177;
  return (n ^ (n >> 16)) >>> 0;
}

/**
 * 构建高密度 MagicaVoxel 级「C · 暗紫霓虹街机 × 样式 2 · 精细立体体素 HD-2D」创作者 3D 书桌
 * 全场景体素密度提升 2.4x~3.0x（0.0065m ~ 0.022m 微体素精度），复刻演示图样式 2 的细腻微缩体素质感
 */
export function buildDeskDiorama(renderer: THREE.WebGLRenderer): DioramaSceneHandle {
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();

  const interactiveRoots = new Map<SceneTargetId, THREE.Object3D>();
  const anchorOffsets = new Map<SceneTargetId, THREE.Vector3>();
  const baseRestY = new Map<SceneTargetId, number>();
  const pickables: THREE.Object3D[] = [];
  const disposableTexs: THREE.Texture[] = [];

  const registerInteractive = (
    id: SceneTargetId,
    group: THREE.Object3D,
    anchorOffset: THREE.Vector3
  ) => {
    interactiveRoots.set(id, group);
    anchorOffsets.set(id, anchorOffset);
    baseRestY.set(id, group.position.y);
    tagPickableHierarchy(group, id, pickables);
  };

  // ============================================================================
  // 1. 暗紫霓虹街机 HD-2D 空间光影系统
  // ============================================================================
  const hemiLight = new THREE.HemisphereLight(0x886bfa, 0x150d26, 0.78);
  hemiLight.position.set(0, 6, 0);
  scene.add(hemiLight);

  const dirLight = new THREE.DirectionalLight(0xebe4ff, 1.05);
  dirLight.position.set(2.8, 5.8, 4.2);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.set(2048, 2048);
  dirLight.shadow.camera.near = 1.0;
  dirLight.shadow.camera.far = 16.0;
  dirLight.shadow.camera.left = -3.2;
  dirLight.shadow.camera.right = 3.2;
  dirLight.shadow.camera.top = 3.2;
  dirLight.shadow.camera.bottom = -2.0;
  dirLight.shadow.bias = -0.0004;
  scene.add(dirLight);

  const frontFillLight = new THREE.DirectionalLight(0xd8ccff, 0.54);
  frontFillLight.position.set(-1.6, 2.8, 5.2);
  scene.add(frontFillLight);

  const leftNeonLight = new THREE.PointLight(0xf43f5e, 2.2, 4.2, 1.55);
  leftNeonLight.position.set(-1.68, 0.32, -0.1);
  scene.add(leftNeonLight);

  const rightNeonLight = new THREE.PointLight(0x38bdf8, 2.2, 4.2, 1.55);
  rightNeonLight.position.set(1.68, 0.32, -0.1);
  scene.add(rightNeonLight);

  const monitorGlowLight = new THREE.PointLight(0x60a5fa, 0.95, 2.0, 1.7);
  monitorGlowLight.position.set(0, 1.15, 0.08);
  scene.add(monitorGlowLight);

  const flowerGlowLight = new THREE.PointLight(0x7dd3fc, 0.85, 1.4, 1.8);
  flowerGlowLight.position.set(0.56, 1.04, 0.16);
  scene.add(flowerGlowLight);

  // ============================================================================
  // 2. 高密度精细体素工作室切面（3D 凹凸像素砖墙 + 细腻木地板 + 赛博穿线管, archVox = 0.022）
  // ============================================================================
  const archVox = 0.022;
  const FX = 84; // 169 * 0.022 = 3.72m
  const FZ_BACK = -42; // -0.924m
  const FZ_WING_END = 18; // +0.396m 齐整建筑翼墙切口（告别大锯齿阶梯！）
  const FZ_FRONT = 52; // +1.144m

  // 2A. 精细错缝木纹地板与深黑紫建筑厚剖面底座
  const floorGrid = new VoxelGrid();
  floorGrid.box(-FX - 2, -6, FZ_BACK - 2, FX + 2, -1, FZ_FRONT + 2, (x, y, z) => {
    const isRim = x <= -FX || x >= FX || z <= FZ_BACK || z >= FZ_FRONT;
    if (isRim) {
      if (y === -1) return 0x352659;
      if (y === -2) return 0x22183b;
      return 0x120c21;
    }
    if (y < -1) return null; // 内部空心极速减面！
    // 精细 4-微体素宽木地板条与 1-微体素深缝
    const plankRow = Math.floor((z - FZ_BACK) / 5);
    const isRowGroove = (z - FZ_BACK) % 5 === 0;
    const isEndJoint = (x + plankRow * 17 + 400) % 26 === 0;
    if (isRowGroove || isEndJoint) return 0x130d22;
    const shade = (plankRow + (hash3(x >> 2, 0, plankRow) % 3)) % 3;
    return shade === 0 ? 0x23193b : shade === 1 ? 0x1e1533 : 0x281c42;
  });

  // 墙顶精致平直金属压顶梁 + 侧翼墙精细斜切开放剖面（旋转到左右任意角度均不遮挡墙上天商地图与赛博夜窗！）
  const wingHeightAtZ = (z: number): number => {
    if (z <= FZ_BACK + 10) return 93;
    // 从 z=-32 向 z=+18 平滑精细下降至矮护墙高 y=8，彻底消除侧向旋转视线遮挡
    return Math.max(8, Math.round(93 - ((z - (FZ_BACK + 10)) / (FZ_WING_END - (FZ_BACK + 10))) * 85));
  };

  floorGrid.box(-FX - 1, 93, FZ_BACK - 1, FX + 1, 94, FZ_BACK + 2, 0x3e2f68);
  for (let z = FZ_BACK - 1; z <= FZ_WING_END; z++) {
    const wh = wingHeightAtZ(z);
    floorGrid.box(-FX - 1, wh, z, -FX + 2, wh + 1, z, 0x3e2f68);
    floorGrid.box(FX - 2, wh, z, FX + 1, wh + 1, z, 0x3e2f68);
  }
  floorGrid.box(-FX - 1, 0, FZ_WING_END, -FX + 2, 9, FZ_WING_END + 1, 0x2b204a);
  floorGrid.box(FX - 2, 0, FZ_WING_END, FX + 1, 9, FZ_WING_END + 1, 0x2b204a);

  // 背墙双路精细赛博线缆穿线管与卡扣（1 微体素直径 = 2.2cm 真实比例！）
  for (let y = 26; y <= 92; y++) {
    floorGrid.set(-34, y, FZ_BACK + 3, 0x120d22);
    floorGrid.set(-32, y, FZ_BACK + 3, 0x2a1f4a);
    if (y % 14 === 0) {
      floorGrid.box(-35, y, FZ_BACK + 3, -31, y, FZ_BACK + 4, 0x3f3169); // 管线金属卡扣
    }
    if (y >= 56) {
      floorGrid.set(16, y, FZ_BACK + 3, 0x120d22);
      floorGrid.set(18, y, FZ_BACK + 3, 0x2a1f4a);
    }
  }
  // 左翼墙角精细双孔电源插座 + 弯折电源软线连接地脚霓虹灯（复刻演示图 C 左下插座细节！）
  floorGrid.box(-FX + 2, 10, -8, -FX + 3, 15, -1, 0x352957);
  floorGrid.box(-FX + 3, 11, -6, -FX + 4, 14, -5, 0x120c20); // 插头
  floorGrid.set(-FX + 3, 12, -3, 0x0d0917);
  floorGrid.line3D(-FX + 4, 11, -6, -FX + 3, 2, -2, 0.7, 0x110c1f);

  scene.add(
    floorGrid.toMesh({
      voxelSize: archVox,
      edgeGridOpacity: 0.055,
      roughness: 0.84,
    })
  );

  // 2B. 真实 3D 凹凸微体素砖墙（每块砖 10x4 微体素 + 1 微体素内凹灰缝，复刻演示图样式 2 细腻立体砖墙！）
  const wallGrid = new VoxelGrid();
  const isWindowHole = (x: number, y: number) => x >= 24 && x <= 73 && y >= 42 && y <= 82;

  // 背墙内层灰缝底板 z = FZ_BACK + 1
  for (let y = 0; y <= 92; y++) {
    for (let x = -FX; x <= FX; x++) {
      if (isWindowHole(x, y)) continue;
      wallGrid.set(x, y, FZ_BACK + 1, 0xb8b0d8);
      // 外露凸起 1 微体素的精细砖块面 z = FZ_BACK + 2
      if (y <= 3) {
        wallGrid.set(x, y, FZ_BACK + 2, 0x8e84b8); // 踢脚线基座
      } else {
        const brickRow = Math.floor(y / 4);
        const isHJoint = y % 4 === 0;
        const isVJoint = (x + (brickRow & 1) * 5 + 200) % 10 === 0;
        if (!isHJoint && !isVJoint) {
          const bVar = hash3(Math.floor((x + (brickRow & 1) * 5) / 10), brickRow, 3) % 3;
          wallGrid.set(
            x,
            y,
            FZ_BACK + 2,
            bVar === 0 ? 0xffffff : bVar === 1 ? 0xebe6ff : 0xdcd4f5
          );
        }
      }
    }
  }

  // 左右两侧开放斜剖翼墙内表面同样铺设精细 3D 凹凸体素砖纹（旋转视角零遮挡！）
  for (let z = FZ_BACK + 1; z < FZ_WING_END; z++) {
    const maxH = wingHeightAtZ(z) - 1;
    for (let y = 0; y <= maxH; y++) {
      wallGrid.set(-FX, y, z, 0xb8b0d8);
      wallGrid.set(FX, y, z, 0xb8b0d8);
      if (y <= 3) {
        wallGrid.set(-FX + 1, y, z, 0x8e84b8);
        wallGrid.set(FX - 1, y, z, 0x8e84b8);
      } else {
        const brickRow = Math.floor(y / 4);
        const isHJoint = y % 4 === 0;
        const isVJoint = (z + (brickRow & 1) * 5 + 200) % 10 === 0;
        if (!isHJoint && !isVJoint) {
          const bVar = hash3(brickRow, Math.floor((z + (brickRow & 1) * 5) / 10), 9) % 3;
          const c = bVar === 0 ? 0xffffff : bVar === 1 ? 0xebe6ff : 0xdcd4f5;
          wallGrid.set(-FX + 1, y, z, c);
          wallGrid.set(FX - 1, y, z, c);
        }
      }
    }
  }

  const wallMesh = wallGrid.toMesh({
    voxelSize: archVox,
    edgeGridOpacity: 0.045,
    roughness: 0.88,
  });
  const wallMat = wallMesh.material as THREE.MeshStandardMaterial;
  wallMat.color.setHex(0x23193d);
  scene.add(wallMesh);

  // 2C. 纤细精致的 1-微体素左右地脚霓虹灯条（告别粗大光柱，复刻演示图 C 纤细精致光带！）
  const leftLedGrid = new VoxelGrid();
  leftLedGrid.box(-FX + 2, 0, FZ_BACK + 3, -FX + 2, 0, FZ_WING_END - 1, 0xffffff);
  leftLedGrid.box(-FX + 2, 0, FZ_BACK + 3, -18, 0, FZ_BACK + 3, 0xffffff);
  const leftLedMesh = leftLedGrid.toMesh({
    voxelSize: archVox,
    emissive: 0xf43f5e,
    emissiveIntensity: 1.75,
    castShadow: false,
  });
  const leftLedMat = leftLedMesh.material as THREE.MeshStandardMaterial;
  scene.add(leftLedMesh);

  const rightLedGrid = new VoxelGrid();
  rightLedGrid.box(FX - 2, 0, FZ_BACK + 3, FX - 2, 0, FZ_WING_END - 1, 0xffffff);
  rightLedGrid.box(18, 0, FZ_BACK + 3, FX - 2, 0, FZ_BACK + 3, 0xffffff);
  const rightLedMesh = rightLedGrid.toMesh({
    voxelSize: archVox,
    emissive: 0x38bdf8,
    emissiveIntensity: 1.75,
    castShadow: false,
  });
  const rightLedMat = rightLedMesh.material as THREE.MeshStandardMaterial;
  scene.add(rightLedMesh);

  // ============================================================================
  // 3. 右上墙面：高密度微体素赛博夜城天际线窗户 (`window`, winVox = 0.011, 2.9倍精细度！)
  // ============================================================================
  const windowRoot = new THREE.Group();
  // 精确对齐墙洞 x: (24+74)/2 * 0.022 = 1.078, y: (42+83)/2 * 0.022 = 1.375, z = -0.87
  windowRoot.position.set(1.078, 1.375, -0.875);
  scene.add(windowRoot);

  const skyPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(1.12, 0.92),
    new THREE.MeshBasicMaterial({ color: 0x070a18 })
  );
  skyPlane.position.set(0, 0, -0.08);
  windowRoot.add(skyPlane);

  const winVox = 0.011; // 102 x 84 精细微体素格！
  const winFrameGrid = new VoxelGrid();
  winFrameGrid.box(-52, -43, 0, 51, 42, 4, 0x302550);
  winFrameGrid.carveBox(-48, -39, -1, 47, 38, 5);
  // 纤细十字窗棂与内框阴影线
  winFrameGrid.box(-1, -39, 1, 1, 38, 3, 0x251c3f);
  winFrameGrid.box(-48, -1, 1, 47, 1, 3, 0x251c3f);
  // 精致立体窗台板
  winFrameGrid.box(-55, -46, -1, 54, -43, 7, (x) => ((x >> 2) % 2 === 0 ? 0x3c2e63 : 0x352857));
  windowRoot.add(winFrameGrid.toMesh({ voxelSize: winVox, edgeGridOpacity: 0.06 }));

  // 窗外 9 栋高细节赛博摩天楼群 + 针尖级霓虹小窗 + 精细像素弯月
  const cityGrid = new VoxelGrid();
  const cityLightsGrid = new VoxelGrid();
  const fineTowers: readonly [number, number, number, number, boolean][] = [
    [-46, -36, 4, 0x10172e, true],
    [-35, -24, 16, 0x16203f, true],
    [-23, -14, -4, 0x0e1429, false],
    [-13, -1, 22, 0x182345, true],
    [0, 10, 2, 0x111933, false],
    [11, 23, 26, 0x172142, true],
    [24, 34, 8, 0x121a36, false],
    [35, 46, 14, 0x151e3d, true],
  ];
  for (const [x0, x1, topY, bCol, hasSpire] of fineTowers) {
    cityGrid.box(x0, -38, -4, x1, topY, -4, bCol);
    // 楼顶赛博霓虹天际轮廓灯线与天线塔尖
    cityLightsGrid.box(x0 + 1, topY, -4, x1 - 1, topY, -4, x0 < 0 ? 0x38bdf8 : 0xf43f5e);
    if (hasSpire) {
      const mid = Math.round((x0 + x1) / 2);
      cityGrid.box(mid, topY + 1, -4, mid, topY + 6, -4, 0x1e293b);
      cityLightsGrid.set(mid, topY + 7, -4, 0xf43f5e);
    }
    // 密集细小的 1x1 摩天楼像素灯光矩阵
    for (let wy = -35; wy <= topY - 3; wy += 3) {
      for (let wx = x0 + 2; wx <= x1 - 2; wx += 2) {
        const h = hash3(wx, wy, 19) % 5;
        if (h === 0 || h === 1) {
          const c = h === 0 ? 0x38bdf8 : (wx + wy) % 3 === 0 ? 0xf43f5e : 0xfef08a;
          cityLightsGrid.set(wx, wy, -3, c);
        }
      }
    }
  }
  // 精细 11x11 像素弯月与针尖星点
  cityLightsGrid.stampAsciiZ(
    -38,
    22,
    -5,
    -5,
    [
      '...MMMM....',
      '.MMMMMM....',
      '.MMMM......',
      'MMMM.......',
      'MMMM.......',
      'MMMM.......',
      '.MMMM......',
      '.MMMMMM....',
      '...MMMM....',
    ],
    { M: 0xfef08a }
  );
  for (const [sx, sy, sc] of [
    [-20, 31, 0xffffff],
    [-6, 33, 0x38bdf8],
    [6, 28, 0xffffff],
    [30, 32, 0xf43f5e],
    [39, 25, 0xfef08a],
  ]) {
    cityLightsGrid.set(sx, sy, -5, sc);
  }
  windowRoot.add(cityGrid.toMesh({ voxelSize: winVox, castShadow: false }));
  windowRoot.add(
    new THREE.Mesh(
      cityLightsGrid.toBufferGeometry({ voxelSize: winVox, aoStrength: 0 }),
      new THREE.MeshBasicMaterial({ vertexColors: true })
    )
  );

  registerInteractive('window', windowRoot, new THREE.Vector3(0, 0.48, 0.08));

  // 中央上方双层精致微体素搁板与微缩书籍摆件 (voxelSize = 0.011)
  const shelfGrid = new VoxelGrid();
  shelfGrid.box(-22, 0, -6, 14, 2, 6, 0x342757);
  // 精细书脊分层的 6 本微体素书 + 微缩魔方摆件
  for (const [bx, bw, bh, bc] of [
    [-19, 3, 14, 0xf43f5e],
    [-15, 3, 16, 0x38bdf8],
    [-11, 2, 13, 0xfacc15],
    [-8, 3, 15, 0xa855f7],
    [-4, 2, 12, 0x34d399],
  ] as const) {
    shelfGrid.box(bx, 3, -4, bx + bw, 3 + bh, 4, (x, y, z) =>
      z === 4 && y === 3 + bh - 2 ? 0xf8fafc : x === bx ? bc : bc
    );
  }
  shelfGrid.box(4, 3, -3, 10, 9, 3, (x, y, z) =>
    ((x + y + z) & 1) === 0 ? 0x38bdf8 : 0x1e293b
  );
  // 下层错位搁板
  shelfGrid.box(-8, -18, -6, 24, -16, 6, 0x342757);
  shelfGrid.box(-3, -15, -3, 4, -9, 3, 0xf43f5e);
  shelfGrid.box(9, -15, -4, 19, -8, 4, 0x475569);
  shelfGrid.set(14, -11, 5, 0x22d3ee);

  const shelfMesh = shelfGrid.toMesh({ voxelSize: 0.011, edgeGridOpacity: 0.065 });
  shelfMesh.position.set(0.08, 1.88, -0.84);
  scene.add(shelfMesh);

  // ============================================================================
  // 4. 精细体素暗紫胡桃书桌 (deskVox = 0.016, 2.5倍精细度！) + 小键鼠垫 + 独立键帽机械键盘 + 鼠标
  // ============================================================================
  const deskVox = 0.016;
  const DESK_TOP_Y = 45 * deskVox; // 0.72m
  const deskGrid = new VoxelGrid();

  // 桌面: x: -82..82 (2.64m), y: 42..44, z: -26..24 (0.816m)
  deskGrid.box(-82, 42, -26, 82, 44, 24, (x, y, z) => {
    // 前沿与左右微倒角棱边
    if (y === 44 && (z === 24 || x === -82 || x === 82)) return 0x3b2d5e;
    if (y < 44) return 0x1c1430;
    const plank = Math.floor((z + 26) / 6);
    if ((z + 26) % 6 === 0) return 0x221838;
    const grain = hash3(x >> 3, 2, plank) % 3;
    return grain === 0 ? 0x2d2147 : grain === 1 ? 0x291e41 : 0x32254f;
  });

  // 左侧三抽屉精细体素柜 (x: -78..-48, y: 0..41, z: -23..21)
  deskGrid.box(-78, 0, -23, -48, 41, 20, (_x, y) => (y <= 1 ? 0x110b1f : 0x1e1633));
  for (const [dy0, dy1] of [
    [4, 14],
    [17, 27],
    [30, 40],
  ]) {
    deskGrid.box(-75, dy0, 21, -51, dy1, 21, (x, y) =>
      x === -75 || x === -51 || y === dy0 || y === dy1 ? 0x161029 : 0x271d40
    );
    const hy = Math.round((dy0 + dy1) / 2);
    deskGrid.box(-67, hy, 22, -59, hy, 22, 0x38bdf8);
  }
  // 右侧纤细现代金属桌腿框架
  deskGrid.box(72, 0, -22, 77, 41, -17, 0x1c1430);
  deskGrid.box(72, 0, 17, 77, 41, 22, 0x1c1430);
  deskGrid.box(73, 4, -17, 76, 6, 17, 0x160f26);

  scene.add(deskGrid.toMesh({ voxelSize: deskVox, edgeGridOpacity: 0.055, roughness: 0.8 }));

  // 4B. 紧凑小尺寸暗色键鼠垫 (padVox = 0.008 => 78x32 微体素 = 0.62m x 0.26m)
  const padVox = 0.008;
  const PAD_TOP_Y = DESK_TOP_Y + padVox; // 0.728m
  const padGrid = new VoxelGrid();
  padGrid.box(-39, 0, 0, 38, 0, 31, (x, _y, z) => {
    if ((z === 0 || z === 31) && (x === -39 || x === 38)) return null;
    const isBorder = x === -39 || x === 38 || z === 0 || z === 31;
    if (isBorder) return x < 0 ? 0x6b214e : 0x1e4d6b;
    return 0x110c1e;
  });
  const padMesh = padGrid.toMesh({ voxelSize: padVox, edgeGridOpacity: 0.04 });
  padMesh.position.set(0.03, DESK_TOP_Y, 0.05);
  scene.add(padMesh);

  // 4C. 超精细 65% RGB 机械键盘（kbVox = 0.0068，逐颗 3x3 独立立体微体素键帽 + 真实键缝！）
  const kbGroup = new THREE.Group();
  kbGroup.position.set(-0.09, PAD_TOP_Y, 0.185);
  scene.add(kbGroup);

  const kbVox = 0.0068;
  const kbCaseGrid = new VoxelGrid();
  // 铝合金斜坡窄边外壳 (-29..29, 0..3, -11..11 => 0.39m x 0.15m)
  kbCaseGrid.box(-29, 0, -11, 29, 2, 11, (x, _y, z) =>
    Math.abs(x) === 29 || Math.abs(z) === 11 ? 0x281f42 : 0x151026
  );
  kbGroup.add(kbCaseGrid.toMesh({ voxelSize: kbVox, edgeGridOpacity: 0.06 }));

  // 5 行 × 14 列 真实独立微体素键帽（每颗键帽 3x3 微体素，间隔 1 微体素暗槽，完全复刻样式 2 机械键盘质感！）
  const kbKeysGrid = new VoxelGrid();
  const keyPalette = [0x2d2647, 0x332b52, 0x282140];
  const rgbAccentPalette = [0xf43f5e, 0xa855f7, 0x38bdf8, 0x22d3ee];
  for (let row = 0; row < 5; row++) {
    const kz = -9 + row * 4;
    for (let col = 0; col < 14; col++) {
      const kx = -27 + col * 4;
      // 底部空格长键合并 (row=4, col 4..9)
      if (row === 4 && col >= 4 && col <= 9) {
        if (col === 4) {
          kbKeysGrid.box(kx, 3, kz, kx + 22, 4, kz + 2, (_x, y) =>
            y === 3 ? 0x38bdf8 : 0x383059
          );
        }
        continue;
      }
      const isEsc = row === 0 && col === 0;
      const isEnter = row === 2 && col === 13;
      const baseTop = isEsc
        ? 0xf43f5e
        : isEnter
        ? 0x38bdf8
        : keyPalette[(row + col) % keyPalette.length];
      const underGlow = rgbAccentPalette[(row + col) % rgbAccentPalette.length];
      kbKeysGrid.box(kx, 3, kz, kx + 2, 4, kz + 2, (_x, y) => (y === 3 ? underGlow : baseTop));
    }
  }
  const kbKeysMesh = kbKeysGrid.toMesh({
    voxelSize: kbVox,
    emissive: 0x7c3aed,
    emissiveIntensity: 0.24,
    edgeGridOpacity: 0.05,
    castShadow: false,
  });
  const kbKeysMat = kbKeysMesh.material as THREE.MeshStandardMaterial;
  kbGroup.add(kbKeysMesh);

  // 精细航插螺旋键盘线
  const coilGrid = new VoxelGrid();
  coilGrid.box(-10, 0, -2, 4, 1, 0, (x) => (x % 2 === 0 ? 0x2d244a : 0x19132b));
  coilGrid.line3D(4, 0, -1, 10, 0, -16, 0.8, 0x1c1530);
  const coilMesh = coilGrid.toMesh({ voxelSize: 0.0068, castShadow: false });
  coilMesh.position.set(-0.04, PAD_TOP_Y + 0.002, 0.08);
  scene.add(coilMesh);

  // 4D. 精细人体工学体素鼠标 (`mouseGroup`, kbVox = 0.0068 => 10x16x5 微体素，跟随右手同步滑动！)
  const MOUSE_BASE_X = 0.22;
  const MOUSE_BASE_Z = 0.195;
  const mouseGroup = new THREE.Group();
  mouseGroup.position.set(MOUSE_BASE_X, PAD_TOP_Y, MOUSE_BASE_Z);
  scene.add(mouseGroup);

  const mouseGrid = new VoxelGrid();
  mouseGrid.ellipsoid(0, 1.5, 0, 4.6, 2.4, 7.2, (x, y, z) => {
    if (y <= 0) return z >= 5 ? 0xf43f5e : 0x140f24;
    // 左右按键中缝与发光青色滚轮
    if (z <= -2 && x === 0 && y >= 2) return z >= -5 && z <= -3 ? 0x38bdf8 : 0x0f0b1c;
    return 0x2b2345;
  });
  mouseGroup.add(mouseGrid.toMesh({ voxelSize: kbVox, edgeGridOpacity: 0.06 }));

  // ============================================================================
  // 5. 五大作品超精细微体素模型（比例协调精致，严丝合缝对标演示图样式 2！）
  // ============================================================================

  // ---------- 作品 ①：《破界匹克球 · PADDLE SHIFT 3D》（超窄边框精细体素显示器, monVox = 0.012） ----------
  const pickleballGroup = new THREE.Group();
  pickleballGroup.position.set(0, DESK_TOP_Y, -0.14);
  scene.add(pickleballGroup);

  const monVox = 0.012;
  const monGrid = new VoxelGrid();
  // 现代金属 V 字分叉显示器支架底座与立柱
  monGrid.line3D(0, 1, -4, -15, 0, 5, 1.8, 0x2c2347);
  monGrid.line3D(0, 1, -4, 15, 0, 5, 1.8, 0x2c2347);
  monGrid.box(-4, 1, -6, 4, 22, -3, 0x221a38);
  // 纤薄 2-微体素超窄黑框宽屏显示器 (x: -48..48 => 1.16m, y: 21..75 => 底沿高 0.72 + 0.25 = 0.97m)
  monGrid.box(-48, 21, -2, 48, 75, 1, (x, y, z) => {
    if (z === 1 && y === 22 && (x === 41 || x === 42)) return 0x34d399; // 1px 电源指示灯
    return y === 21 ? 0x281f42 : 0x171228;
  });
  monGrid.carveBox(-46, 24, 1, 46, 73, 1);
  pickleballGroup.add(monGrid.toMesh({ voxelSize: monVox, edgeGridOpacity: 0.05 }));

  const pickleScreenAnim = createPickleballScreenAnimator();
  disposableTexs.push(pickleScreenAnim.texture);
  const screenPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(92 * monVox, 50 * monVox),
    new THREE.MeshBasicMaterial({ map: pickleScreenAnim.texture })
  );
  screenPlane.position.set(0.5 * monVox, 49 * monVox, 1.06 * monVox);
  pickleballGroup.add(screenPlane);

  // 显示器右前微缩精细体素球拍与多孔匹克球 (voxelSize = 0.0068)
  const paddleGrid = new VoxelGrid();
  paddleGrid.stadiumY(0, 0, 6, 8, 1, 2, (x, _y, z) => {
    const isRim = Math.abs(z) >= 7 || Math.abs(x) >= 11;
    if (isRim) return 0xfacc15;
    return (x + z) % 2 === 0 ? 0x10b981 : 0x059669;
  });
  paddleGrid.box(-18, 1, -2, -9, 2, 2, (x) => (x % 2 === 0 ? 0x1e293b : 0x475569));
  paddleGrid.ellipsoid(18, 5, 4, 4.5, 4.5, 4.5, (x, y, z) =>
    (x * x + y * y + z * z) % 5 === 0 ? 0x4d7c0f : 0xbef264
  );
  const paddleMesh = paddleGrid.toMesh({ voxelSize: 0.0068, edgeGridOpacity: 0.06 });
  paddleMesh.position.set(0.32, 0, 0.03);
  paddleMesh.rotation.y = -0.38;
  pickleballGroup.add(paddleMesh);

  registerInteractive('pickleball', pickleballGroup, new THREE.Vector3(0, 0.98, 0.05));

  // ---------- 作品 ②：《REMOD V5.0 · 模块化智能遥控器》（remVox = 0.0065 真实精致比例 ~0.20m 高，仅留极简小圆底座！） ----------
  const remodGroup = new THREE.Group();
  remodGroup.position.set(-0.47, DESK_TOP_Y, 0.14);
  remodGroup.rotation.y = 0.26;
  scene.add(remodGroup);

  const remVox = 0.0065;
  const remDockGrid = new VoxelGrid();
  // 1. 精致小巧的纯白极简圆环充电小底座 (直径仅 10.5cm，高 3.2cm，对标演示图 C 左侧精致小遥控器！)
  remDockGrid.cylinderY(0, 0, 0, 5, 8.2, 8.2, (x, y, z) => {
    if (z >= 7 && y === 2 && Math.abs(x) <= 1) return 0x38bdf8;
    if (y === 5 && x * x + z * z <= 32) return 0xcbd5e1;
    return y === 0 ? 0xcbd5e1 : 0xf1f5f9;
  });
  // 2. 修长圆润的微体素纯白遥控器下机身 (x: -5..5 => 7.1cm 宽, y: 5..25, z: -2..2)
  remDockGrid.box(-5, 5, -2, 5, 25, 2, (x, _y, z) =>
    Math.abs(x) === 5 && Math.abs(z) === 2 ? null : 0xf8fafc
  );
  // 右侧三档精细物理滑块
  remDockGrid.box(5, 14, -1, 6, 19, 1, 0x92b1a1);
  // 正面精致微凸环形方向键 (y: 8..13)
  remDockGrid.cylinderY(0, 3, 8, 8, 0, 0, 0xffffff);
  for (let y = 7; y <= 13; y++) {
    for (let x = -3; x <= 3; x++) {
      const r2 = x * x + (y - 10) * (y - 10);
      if (r2 >= 3 && r2 <= 9) remDockGrid.set(x, y, 3, 0xdbe2ec);
      else if (r2 <= 1) remDockGrid.set(x, y, 3, 0x334155);
    }
  }
  remodGroup.add(remDockGrid.toMesh({ voxelSize: remVox, edgeGridOpacity: 0.06 }));

  // 3. 顶部可上下咔哒吸附的【莫兰迪鼠尾草绿 #92B1A1】精细磁吸头 (y: 26..32 => 总高 33*0.0065 = 0.214m)
  const remodTopModulePivot = new THREE.Group();
  remodGroup.add(remodTopModulePivot);
  const remTopGrid = new VoxelGrid();
  remTopGrid.box(-5, 26, -2, 5, 26, 2, (x, _y, z) =>
    Math.abs(x) === 5 && Math.abs(z) === 2 ? null : 0xd4af37
  );
  remTopGrid.box(-5, 27, -2, 5, 32, 2, (x, y, z) => {
    if (Math.abs(x) === 5 && Math.abs(z) === 2) return null;
    if (y === 32 && (Math.abs(x) === 5 || Math.abs(z) === 2)) return null;
    return y === 32 ? 0xa9c7b8 : 0x92b1a1;
  });
  remodTopModulePivot.add(remTopGrid.toMesh({ voxelSize: remVox, edgeGridOpacity: 0.06 }));

  const remodScreenTex = createRemodPixelScreenTexture();
  disposableTexs.push(remodScreenTex);
  const remodFace = new THREE.Mesh(
    new THREE.PlaneGeometry(8 * remVox, 10 * remVox),
    new THREE.MeshBasicMaterial({ map: remodScreenTex })
  );
  remodFace.position.set(0.5 * remVox, 19.5 * remVox, 3.05 * remVox);
  remodGroup.add(remodFace);

  registerInteractive('smart-remote', remodGroup, new THREE.Vector3(0, 0.28, 0));

  // ---------- 作品 ③：《E-FLOWER 息生 · 俯岚》+ 右腔茶托陶瓷杯（flwVox = 0.0068 超精细微体素！） ----------
  const flowerGroup = new THREE.Group();
  flowerGroup.position.set(0.56, DESK_TOP_Y, 0.15);
  flowerGroup.rotation.y = -0.24;
  scene.add(flowerGroup);

  const flwVox = 0.0068;
  const baseGrid = new VoxelGrid();
  // 1. 细腻圆润的哑光黑陶椭圆双腔底座 (halfSpanX=21, radiusZ=14, y=0..7 => 长 47cm, 宽 19cm, 厚 5.4cm)
  baseGrid.stadiumY(0, 0, 21, 14, 0, 7, (x, y, z) => {
    // 上下边缘精细 1-微体素圆角削边
    const clampedX = Math.max(-21, Math.min(21, x));
    const r2 = (x - clampedX) * (x - clampedX) + z * z;
    if ((y === 0 || y === 7) && r2 > 165) return null;
    return y <= 1 ? 0x0b0b0f : 0x1d1d24;
  });
  baseGrid.cylinderY(-18, 0, 6, 7, 11, 11, () => null);
  baseGrid.cylinderY(18, 0, 7, 7, 11, 11, () => null);

  // 左腔：细腻深灰流石颗粒 + 外圈冰青导光环 + 黄铜磁吸花茎座
  baseGrid.cylinderY(-18, 0, 6, 6, 10.8, 10.8, (x, _y, z) => {
    const r2 = (x + 18) * (x + 18) + z * z;
    if (r2 >= 94) return 0x38bdf8; // 纤细 1-微体素冰青导光环（复刻演示图 C！）
    const h = hash3(x + 80, 6, z + 80) % 4;
    return h === 0 ? 0x3f3f46 : h === 1 ? 0x27272a : h === 2 ? 0x52525b : 0x32323a;
  });
  baseGrid.cylinderY(-18, 0, 7, 10, 2.8, 2.8, 0xd4af37);

  // 右腔：精细拉丝古铜圆茶席 (cx = +18)
  baseGrid.cylinderY(18, 0, 7, 7, 10.5, 10.5, (x, _y, z) => {
    const r2 = (x - 18) * (x - 18) + z * z;
    if (r2 >= 90) return 0x784f2a;
    return (x + z) % 2 === 0 ? 0xa97a49 : 0x96693b;
  });

  // 2. 直接置于右腔茶托正中央的精细微体素陶瓷咖啡杯 (cx = +18, y = 8..23 => 16层微体素细腻弧面！)
  baseGrid.cylinderY(18, 0, 8, 22, 7.6, 7.6, (_x, y) => {
    if (y === 8) return 0x94a3b8;
    if (y === 9) return 0xcbd5e1;
    if (y === 22) return 0xf8fafc;
    return 0xe2e8f0;
  });
  // 挖出杯口内壁深度，填入深褐醇厚咖啡与拉花像素点！
  baseGrid.cylinderY(18, 0, 20, 22, 6.1, 6.1, () => null);
  baseGrid.cylinderY(18, 0, 20, 20, 6.0, 6.0, (x, _y, z) => {
    const d2 = (x - 18) * (x - 18) + z * z;
    return d2 <= 5 ? 0xd6b899 : 0x3b1704;
  });
  // 精细弧形微体素杯耳
  baseGrid.taperedLine3D(25, 19, 0, 29, 17, 0, 1.3, 1.2, 0xe2e8f0);
  baseGrid.taperedLine3D(29, 17, 0, 29, 13, 0, 1.2, 1.2, 0xe2e8f0);
  baseGrid.taperedLine3D(29, 13, 0, 25, 11, 0, 1.2, 1.3, 0xcbd5e1);

  flowerGroup.add(baseGrid.toMesh({ voxelSize: flwVox, edgeGridOpacity: 0.055 }));

  // 茶托咖啡杯口轻盈细腻的微体素蒸汽粒子
  const steamCubes: THREE.Mesh[] = [];
  const steamGeo = new THREE.BoxGeometry(0.009, 0.009, 0.009);
  const steamMat = new THREE.MeshBasicMaterial({
    color: 0xe2e8f0,
    transparent: true,
    opacity: 0.45,
  });
  for (let i = 0; i < 4; i++) {
    const sc = new THREE.Mesh(steamGeo, steamMat);
    sc.position.set(18 * flwVox + ((i % 2) - 0.5) * 0.012, 24 * flwVox + i * 0.02, 0);
    flowerGroup.add(sc);
    steamCubes.push(sc);
  }

  // 3. 左腔高密度精细体素【喜马拉雅冰川蓝绿绒蒿】(`flowerSwayPivot`)
  const flowerSwayPivot = new THREE.Group();
  flowerSwayPivot.position.set(-18 * flwVox, 9 * flwVox, 0);
  flowerGroup.add(flowerSwayPivot);

  const stemGrid = new VoxelGrid();
  stemGrid.taperedLine3D(0, 0, 0, 2, 18, 0, 1.8, 1.5, 0x3b7a57);
  stemGrid.taperedLine3D(2, 18, 0, 5, 36, 2, 1.5, 1.3, 0x4d946d);
  // 细腻羽状舒展叶片
  stemGrid.taperedLine3D(1, 5, 0, -13, 15, 4, 1.8, 0.8, 0x4d946d);
  stemGrid.taperedLine3D(-5, 10, 2, -10, 15, 6, 1.2, 0.6, 0x65a882);
  stemGrid.taperedLine3D(1, 7, 0, 12, 17, -3, 1.8, 0.8, 0x4d946d);
  // 微垂侧蕾细枝
  stemGrid.taperedLine3D(2, 14, 0, -14, 24, -1, 1.2, 0.9, 0x4d946d);
  stemGrid.taperedLine3D(-14, 24, -1, -18, 20, 1, 0.9, 0.8, 0x3b7a57);
  flowerSwayPivot.add(stemGrid.toMesh({ voxelSize: flwVox, edgeGridOpacity: 0.055 }));

  const petalsGrid = new VoxelGrid();
  // 精细水滴状垂首冰蓝侧花苞
  petalsGrid.ellipsoid(-19, 17, 1, 3.6, 4.8, 3.6, (_x, y) =>
    y >= 19 ? 0x60a5fa : y >= 16 ? 0x93c5fd : 0xe0f2fe
  );
  // 顶部 32-微体素直径高密度五瓣喜马拉雅冰川蓝绿绒蒿花冠（弧线细腻柔美，复刻样式 2 发光蓝花！）
  const fcx = 5;
  const fcy = 38;
  const fcz = 2;
  for (let i = 0; i < 5; i++) {
    const ang = (i / 5) * Math.PI * 2 + 0.2;
    const dirX = Math.cos(ang);
    const dirY = Math.sin(ang) * 0.48 + 0.55;
    const dirZ = Math.sin(ang) * 0.66 + 0.35;
    const perpX = -Math.sin(ang);
    const perpZ = Math.cos(ang) * 0.65;

    for (let rad = 3; rad <= 16; rad++) {
      const normR = rad / 16;
      const spread = Math.ceil(Math.sin(normR * Math.PI * 0.88) * 10.5);
      for (let w = -spread; w <= spread; w++) {
        const cupLift = Math.round(rad * rad * 0.028 - w * w * 0.025);
        const px = Math.round(fcx + dirX * rad + perpX * w * 0.85);
        const py = Math.round(fcy + dirY * rad * 0.62 + cupLift);
        const pz = Math.round(fcz + dirZ * rad * 0.72 + perpZ * w * 0.65);

        let petalHex = 0x7dd3fc;
        if (rad <= 5) petalHex = 0xf0f9ff;
        else if (rad <= 9) petalHex = 0xbae6fd;
        else if (rad <= 13) petalHex = (rad + w) % 2 === 0 ? 0x7dd3fc : 0x38bdf8;
        else petalHex = 0x93c5fd;
        petalsGrid.set(px, py, pz, petalHex);
      }
    }
  }
  flowerSwayPivot.add(
    petalsGrid.toMesh({
      voxelSize: flwVox,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.32,
      edgeGridOpacity: 0.045,
    })
  );

  // 精细青瓷蒴果与 18 枚纤细黄金花蕊
  const stamenGrid = new VoxelGrid();
  stamenGrid.ellipsoid(fcx, fcy + 2, fcz + 3, 2.8, 3.2, 2.8, 0x6ee7b7);
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    const sx = Math.round(fcx + Math.cos(a) * 5.2);
    const sy = Math.round(fcy + 3 + Math.sin(a) * 2.8);
    const sz = Math.round(fcz + 5 + Math.sin(a) * 2.0);
    stamenGrid.line3D(fcx, fcy + 2, fcz + 3, sx, sy, sz, 0.55, 0xfde047);
  }
  const stamenMesh = stamenGrid.toMesh({
    voxelSize: flwVox,
    emissive: 0xfacc15,
    emissiveIntensity: 1.2,
    castShadow: false,
  });
  const stamenMat = stamenMesh.material as THREE.MeshStandardMaterial;
  flowerSwayPivot.add(stamenMesh);

  registerInteractive('electronic-flower', flowerGroup, new THREE.Vector3(-0.04, 0.44, 0));

  // ---------- 作品 ④：《网上天商 · 天津商业大学 3D 校园地图》（mapVox = 0.011 高密度微缩建筑沙盘！） ----------
  const campusGroup = new THREE.Group();
  campusGroup.position.set(-1.02, 1.46, -0.855);
  scene.add(campusGroup);

  const mapVox = 0.011; // 106 x 68 精细微体素建筑沙盘！
  const mapGrid = new VoxelGrid();
  mapGrid.box(-53, -34, 0, 53, 34, 4, 0x251b42);
  mapGrid.carveBox(-50, -31, 2, 50, 31, 5);

  // 精细双子湖（北湖/南湖）与青年湖阶梯岸线
  mapGrid.box(-42, -5, 3, -22, 12, 3, 0x0284c7);
  mapGrid.box(-40, -24, 3, -22, -12, 3, 0x0ea5e9);
  mapGrid.box(-10, 10, 3, 3, 22, 3, 0x38bdf8);

  // 双椭圆形运动场（红跑道 + 绿茵场内圈）
  for (const [scx, scy] of [
    [-16, 16],
    [-4, -18],
  ]) {
    mapGrid.box(scx - 4, scy - 6, 3, scx + 4, scy + 6, 4, (x, y) =>
      Math.abs(x - scx) >= 3 || Math.abs(y - scy) >= 5 ? 0xf43f5e : 0x10b981
    );
  }

  // 标志性多层圆形阶梯【91 图书馆】穹顶
  for (let y = -23; y <= -10; y++) {
    for (let x = -20; x <= -7; x++) {
      const d2 = (x + 13.5) * (x + 13.5) + (y + 16.5) * (y + 16.5);
      if (d2 <= 36) {
        const h = d2 <= 8 ? 9 : d2 <= 20 ? 7 : 5;
        mapGrid.box(x, y, 3, x, y, h, (_x, _y, z) =>
          z === h ? (d2 <= 8 ? 0x38bdf8 : 0xe2e8f0) : 0x64748b
        );
      }
    }
  }

  // 18 栋带微缩窗户点阵的精细立体教学楼与宿舍楼群（对标演示图 C 墙面微缩沙盘细节！）
  const fineBuildings: readonly [number, number, number, number, number, number][] = [
    [8, 16, 18, 23, 8, 0x94a3b8],
    [21, 16, 32, 23, 10, 0xcbd5e1],
    [35, 16, 45, 23, 7, 0x94a3b8],
    [8, 5, 17, 12, 9, 0xcbd5e1],
    [20, 5, 33, 12, 11, 0xe2e8f0],
    [36, 5, 46, 12, 7, 0xfacc15],
    [8, -6, 18, 1, 8, 0x94a3b8],
    [21, -6, 31, 1, 9, 0x38bdf8],
    [34, -6, 45, 1, 8, 0xcbd5e1],
    [8, -18, 17, -10, 8, 0x94a3b8],
    [20, -18, 31, -10, 9, 0xcbd5e1],
    [34, -18, 45, -10, 7, 0x94a3b8],
    [8, -27, 22, -21, 6, 0x64748b],
    [25, -27, 42, -21, 6, 0x94a3b8],
    [-38, 15, -25, 23, 8, 0xcbd5e1],
  ];
  for (const [bx0, by0, bx1, by1, bh, roofCol] of fineBuildings) {
    mapGrid.box(bx0, by0, 3, bx1, by1, bh, (x, y, z) => {
      if (z === bh) return roofCol;
      // 立面微缩像素窗格点！
      if ((x + y + z) % 2 === 0 && z > 3) return 0x1e293b;
      return 0x475569;
    });
  }
  campusGroup.add(mapGrid.toMesh({ voxelSize: mapVox, edgeGridOpacity: 0.06 }));

  // 纤细 1-微体素赛博霓虹四角括号框与地标针
  const mapNeonGrid = new VoxelGrid();
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cx = sx * 53;
      const cy = sy * 34;
      const c = sx * sy < 0 ? 0x38bdf8 : 0xf43f5e;
      mapNeonGrid.box(cx, cy, 5, cx - sx * 10, cy, 5, c);
      mapNeonGrid.box(cx, cy, 5, cx, cy - sy * 8, 5, c);
    }
  }
  for (const [px, py] of [
    [-31, 4],
    [26, 8],
    [43, -2],
  ]) {
    mapNeonGrid.box(px, py, 5, px + 1, py + 1, 11, 0xf43f5e);
  }
  campusGroup.add(
    mapNeonGrid.toMesh({
      voxelSize: mapVox,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.75,
      castShadow: false,
    })
  );

  const campusTex = createCampusMapPixelTexture();
  disposableTexs.push(campusTex);
  const campusPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(100 * mapVox, 62 * mapVox),
    new THREE.MeshBasicMaterial({ map: campusTex })
  );
  campusPlane.position.set(0.5 * mapVox, 0.5 * mapVox, 2.55 * mapVox);
  campusGroup.add(campusPlane);

  registerInteractive('digital-twin', campusGroup, new THREE.Vector3(0, 0.44, 0.1));

  // ---------- 作品 ⑤：《白屿收藏馆 · ISLE BLANC》（frmVox = 0.008 精雕巴洛克古董金体素画框！） ----------
  const isleGroup = new THREE.Group();
  isleGroup.position.set(-0.78, DESK_TOP_Y, -0.14);
  isleGroup.rotation.y = 0.32;
  scene.add(isleGroup);

  const framePivot = new THREE.Group();
  framePivot.rotation.x = -0.16;
  isleGroup.add(framePivot);

  const frmVox = 0.008;
  const frmGrid = new VoxelGrid();
  // 52 x 38 微体素多层雕花鎏金画框
  frmGrid.box(-26, 0, 0, 26, 37, 4, (x, y, z) => {
    const ax = Math.abs(x);
    const isOuterCorner = ax >= 22 && (y <= 4 || y >= 33);
    if (isOuterCorner) return (x + y) % 2 === 0 ? 0xfef08a : 0xeab308;
    const isInnerBead = (ax === 20 && y >= 5 && y <= 32) || ((y === 5 || y === 32) && ax <= 20);
    if (isInnerBead) return 0xfde047;
    if (z === 4) return (x + y) % 3 === 0 ? 0xd4af37 : 0xb8860b;
    return 0x855f12;
  });
  frmGrid.carveBox(-19, 6, 2, 19, 31, 5);
  frmGrid.taperedLine3D(0, 22, -1, 0, 0, -11, 1.8, 1.4, 0x18181b);
  framePivot.add(frmGrid.toMesh({ voxelSize: frmVox, edgeGridOpacity: 0.065 }));

  const isleAnim = createIsleBlancGalleryAnimator();
  disposableTexs.push(isleAnim.texture);
  const isleCanvasPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(39 * frmVox, 26 * frmVox),
    new THREE.MeshBasicMaterial({ map: isleAnim.texture })
  );
  isleCanvasPlane.position.set(0.5 * frmVox, 19 * frmVox, 2.08 * frmVox);
  framePivot.add(isleCanvasPlane);

  registerInteractive('ai-prompts', isleGroup, new THREE.Vector3(0, 0.34, 0));

  // ============================================================================
  // 6. 高密度微体素红衣黑刺发主角 & 电竞转椅 (chrVox = 0.0098，体素精细度翻倍提升！)
  // ============================================================================
  const creatorRoot = new THREE.Group();
  creatorRoot.position.set(0.03, 0, 0.54);
  scene.add(creatorRoot);

  const chrVox = 0.0098;

  // 6A. 精细五星双轮电竞椅脚底座
  const chairBaseGrid = new VoxelGrid();
  chairBaseGrid.cylinderY(0, 0, 5, 38, 2.8, 2.8, 0x1e1833);
  chairBaseGrid.cylinderY(0, 0, 5, 16, 3.8, 3.8, 0x140f24);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const lx = Math.round(Math.cos(a) * 21);
    const lz = Math.round(Math.sin(a) * 21);
    chairBaseGrid.taperedLine3D(0, 7, 0, lx, 4, lz, 2.4, 1.8, 0x2d2447);
    chairBaseGrid.cylinderY(lx, lz, 0, 3, 2.4, 2.4, 0x0d0917); // 精细双轮滑轮
  }
  creatorRoot.add(chairBaseGrid.toMesh({ voxelSize: chrVox, edgeGridOpacity: 0.06 }));

  // 6B. 随点击 180° 旋转的人体工学桶形电竞椅 + 红衣连帽少年躯干 (`chairSwivelPivot`)
  const chairSwivelPivot = new THREE.Group();
  creatorRoot.add(chairSwivelPivot);

  const bodyGrid = new VoxelGrid();
  // 电竞椅桶形包裹坐垫 (y: 38..43 => 0.37m..0.42m)
  bodyGrid.box(-17, 38, -15, 17, 42, 15, (x, y, z) => {
    const ax = Math.abs(x);
    if (ax === 17 && (z <= -13 || z >= 13)) return null;
    if (ax >= 14 && y >= 41) return 0x312552; // 坐垫两侧包裹护翼
    return 0x211a36;
  });
  // 精致 T 字可调扶手 (x = ±19, y = 41..56)
  for (const sx of [-19, 19]) {
    bodyGrid.box(sx - 1, 41, -3, sx + 1, 54, 3, 0x171226);
    bodyGrid.stadiumY(sx, -2, 1, 8, 55, 56, 0x2d254a);
  }
  // 桶形包裹电竞椅靠背（带肩部侧翼与镂空穿带孔，完美复刻演示图 C 电竞椅！）
  bodyGrid.box(-15, 43, 13, 15, 72, 17, (x, y, z) => {
    const ax = Math.abs(x);
    if (y >= 68 && ax >= 13) return null;
    // 电竞椅领口双镂空透气槽
    if (y >= 64 && y <= 67 && ax >= 4 && ax <= 7) return null;
    if (ax >= 12 && z === 13) return 0x3f2e69; // 紫色包边缝线
    return 0x1d1630;
  });

  // 少年深蓝牛仔裤双腿与精细红白板鞋
  for (const lx of [-8, 8]) {
    bodyGrid.box(lx - 4, 42, -23, lx + 4, 49, 3, 0x172554);
    bodyGrid.box(lx - 4, 9, -25, lx + 4, 42, -16, 0x172554);
    bodyGrid.stadiumY(lx, -23, 3, 9, 4, 9, (_x, y, z) => {
      if (y <= 5) return 0xf8fafc; // 白橡胶鞋底
      if (z <= -27 && y <= 7) return 0xf1f5f9; // 白鞋头
      return 0xdc2626;
    });
  }

  // 精细红衣敞怀连帽夹克躯干 (x: -15..15, y: 44..76 => 肩高 0.745m，自然略高于桌面 0.72m！)
  bodyGrid.box(-15, 44, -9, 15, 76, 10, (x, y, z) => {
    const ax = Math.abs(x);
    // 圆润肩线过渡
    if (y >= 74 && ax >= 14) return null;
    if (ax === 15 && Math.abs(z) >= 8) return null;
    // 衣摆深红罗纹收口
    if (y <= 46) return 0x991b1b;
    // 正面 (-Z 侧，z <= -8) 敞开拉链夹克露出米白内搭 T 恤与黑色领边
    if (z <= -8 && ax <= 7) {
      if (y >= 73 && ax <= 4) return 0xfbd8b8;
      if (y === 72 && ax <= 5) return 0x18181b;
      if (ax === 7) return 0x991b1b; // 拉链门襟立边
      return 0xf8f5ec;
    }
    // 背后衣褶立体明暗细节
    if (z >= 9 && (y === 54 || y === 62) && ax <= 10) return 0xb91c1c;
    return z <= -3 ? 0xef4444 : 0xdc2626;
  });

  // 背后多褶皱立体叠放连帽 (Sculpted Draped 3D Voxel Hood，1:1 复刻演示图样式 2 连帽立体褶皱！)
  bodyGrid.ellipsoid(0, 72, 11, 13.5, 6.5, 6.5, (x, y, z) => {
    if (y >= 75 && z >= 11 && Math.abs(x) <= 7) return 0x7f1d1d; // 帽窝内凹阴影
    if (y === 70 && z >= 14) return 0xb91c1c; // 帽沿折痕
    return 0xdc2626;
  });

  chairSwivelPivot.add(bodyGrid.toMesh({ voxelSize: chrVox, edgeGridOpacity: 0.055 }));

  // 6C. 高精细【左臂 + 分指左手】(`leftArmPivot` 锚定于左肩 local x = -16, y = 73, z = 0)
  // 前伸自然弯曲手肘搭过扶手上方，五指悬落于机械键盘键帽之上 (world z ≈ 0.19m)！
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-16 * chrVox, 73 * chrVox, 0);
  chairSwivelPivot.add(leftArmPivot);

  const leftArmGrid = new VoxelGrid();
  // 上臂斜向下至肘部 (0,0,0) -> (-2, -9, -14)
  leftArmGrid.taperedLine3D(0, 0, 0, -2, -9, -14, 4.2, 3.6, 0xdc2626);
  // 前臂由肘部微收向键盘上方 (-2, -9, -14) -> (3, -1, -30)
  leftArmGrid.taperedLine3D(-2, -9, -14, 3, -1, -30, 3.5, 2.8, 0xef4444);
  // 深红罗纹袖口
  leftArmGrid.cylinderY(0, 0, 0, 0, 0, 0, 0xffffff);
  leftArmGrid.ellipsoid(3, -1, -31, 2.8, 2.4, 1.5, 0x991b1b);
  // 精细体素左手掌 + 分离的四根敲键手指与拇指 (z = -32..-38 => world z = 0.54 - 36*0.0098 = 0.187m 精准落在键盘正中！)
  leftArmGrid.ellipsoid(4, 0, -34, 3.2, 1.6, 2.6, 0xfbd8b8);
  for (const fx of [2, 4, 6, 7]) {
    leftArmGrid.taperedLine3D(fx, 0, -35, fx, -1, -38, 0.9, 0.75, 0xf5cba7);
  }
  leftArmGrid.taperedLine3D(7, 0, -33, 9, -1, -35, 0.9, 0.75, 0xf5cba7); // 左拇指敲空格！
  leftArmPivot.add(leftArmGrid.toMesh({ voxelSize: chrVox, edgeGridOpacity: 0.055 }));

  // 6D. 高精细【右臂 + 握鼠右手】(`rightArmPivot` 锚定于右肩 local x = +16, y = 73, z = 0)
  const rightArmPivot = new THREE.Group();
  rightArmPivot.rotation.order = 'ZYX';
  rightArmPivot.position.set(16 * chrVox, 73 * chrVox, 0);
  chairSwivelPivot.add(rightArmPivot);

  const rightArmGrid = new VoxelGrid();
  // 上臂斜向下至右扶手肘部 (0,0,0) -> (3, -9, -14)
  rightArmGrid.taperedLine3D(0, 0, 0, 3, -9, -14, 4.2, 3.6, 0xdc2626);
  // 前臂伸向紧凑鼠标垫上的鼠标 (3, -9, -14) -> (3, -1, -30)
  rightArmGrid.taperedLine3D(3, -9, -14, 3, -1, -30, 3.5, 2.8, 0xef4444);
  rightArmGrid.ellipsoid(3, -1, -31, 2.8, 2.4, 1.5, 0x991b1b);
  // 贴合握在鼠标背上的精细右手掌与食指/中指 (x = +3 => world x = 0.03 + 19*0.0098 = 0.216m, z = 0.54 - 35*0.0098 = 0.197m 严丝合缝握住鼠标！)
  rightArmGrid.ellipsoid(3, 1, -34, 3.0, 1.6, 2.8, 0xfbd8b8);
  rightArmGrid.taperedLine3D(2, 1, -35, 2, 0, -38, 0.95, 0.75, 0xf5cba7); // 右食指按左键
  rightArmGrid.taperedLine3D(4, 1, -35, 4, 0, -38, 0.95, 0.75, 0xf5cba7); // 右中指按右键
  rightArmPivot.add(rightArmGrid.toMesh({ voxelSize: chrVox, edgeGridOpacity: 0.055 }));

  // 6E. 30x26x26 高密度精细体素头部 + 蓬松凌乱黑色漫画刺发 (`headPivot`, y = 77 * chrVox = 0.755m)
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 77 * chrVox, 0);
  chairSwivelPivot.add(headPivot);

  const headGrid = new VoxelGrid();
  // 立体脖颈
  headGrid.cylinderY(0, 0, -3, 3, 4.5, 4.2, 0xedb993);
  // 少年感圆润倒角立体头颅 (x: -13..13, y: 2..25, z: -12..12)
  headGrid.box(-13, 2, -12, 13, 25, 12, (x, y, z) => {
    const ax = Math.abs(x);
    const az = Math.abs(z);
    // 精细下颌收窄与四角圆润削边（彻底告别大方块盒子头！）
    if (y <= 5 && ax >= 11) return null;
    if (y <= 3 && (ax >= 9 || az >= 11)) return null;
    if (ax + az >= 23) return null;
    if (y >= 24 && (ax >= 12 || az >= 11)) return null;
    return y <= 4 ? 0xf0be97 : 0xfce0c5;
  });
  // 精细立体耳朵 (x = ±14, y = 8..15)
  for (const ex of [-14, 14]) {
    headGrid.box(ex, 9, -2, ex, 15, 2, 0xf0be97);
    headGrid.set(ex, 12, 0, 0xdca37b);
  }

  // 正面 (-Z 侧，z = -12) 23x15 清爽俊朗漫画少年像素五官（双眸间距分明，复刻上传漫画肖像神韵！）
  headGrid.stampAsciiZ(
    -11,
    5,
    -12,
    -12,
    [
      'HHHHHHHHHHHHHHHHHHHHHHH',
      'HH..HH....HHH....HH..HH',
      'H....H.....H.....H....H',
      '...BBBBB.......BBBBB...',
      '....BBBBB.....BBBBB....',
      '.......................',
      '....EEWWEE...EEWWEE....',
      '....EEWWEE...EEWWEE....',
      '....EEEEEE...EEEEEE....',
      '...........N...........',
      '..CC...............CC..',
      '.......................',
      '........MMMMMMM........',
      '.......................',
    ],
    {
      H: 0x141722,
      B: 0x181c28,
      E: 0x11131d,
      W: 0xffffff,
      C: 0xf4b99b,
      N: 0xe3ac86,
      M: 0x8c3b2b,
    }
  );

  // 蓬松多层立体微体素黑刺发（对标演示图样式 2 后脑与头顶层次丰富的微体素黑碎发！）
  headGrid.ellipsoid(0, 22, 1, 15.2, 8.5, 14.5, (x, y, z) => {
    if (z <= -11 && y <= 18) return null; // 留出正面五官区
    return (hash3(x + 30, y, z + 30) % 4) === 0 ? 0x252b3d : 0x151822;
  });
  // 包裹后脑与鬓角的自然碎发层
  headGrid.ellipsoid(0, 15, 4, 15.0, 10.5, 11.8, (x, y, z) => {
    if (z <= -4 && Math.abs(x) <= 12) return null;
    if (y <= 7 && (x + z) % 2 !== 0) return null;
    return (x + y) % 5 === 0 ? 0x222838 : 0x141720;
  });

  // 24 簇精细渐细立体发束 (taperedLine3D)，塑造自然蓬松漫画刺发质感！
  const fineSpikes: readonly [[number, number, number], [number, number, number], number][] = [
    [[-5, 25, 0], [-11, 31, -2], 3.2],
    [[5, 25, 0], [11, 31, -2], 3.2],
    [[0, 26, 2], [2, 32, 5], 3.4],
    [[-3, 26, -3], [-6, 30, -7], 2.8],
    [[4, 26, -3], [7, 30, -7], 2.8],
    [[-10, 22, 1], [-17, 26, 3], 3.0],
    [[10, 22, 1], [17, 26, 3], 3.0],
    [[-12, 17, 2], [-18, 19, 6], 2.8],
    [[12, 17, 2], [18, 19, 6], 2.8],
    [[-12, 13, -3], [-16, 11, -5], 2.2],
    [[12, 13, -3], [16, 11, -5], 2.2],
    [[-8, 21, 10], [-14, 25, 16], 3.2],
    [[8, 21, 10], [14, 25, 16], 3.2],
    [[0, 23, 11], [0, 27, 18], 3.4],
    [[-5, 17, 12], [-9, 18, 19], 3.0],
    [[5, 17, 12], [9, 18, 19], 3.0],
    [[0, 16, 13], [1, 15, 19], 2.8],
    [[-8, 12, 11], [-12, 10, 16], 2.6],
    [[8, 12, 11], [12, 10, 16], 2.6],
    [[-4, 10, 12], [-6, 7, 16], 2.4],
    [[4, 10, 12], [6, 7, 16], 2.4],
    [[0, 10, 12], [0, 6, 16], 2.4],
  ];
  for (const [p0, p1, r0] of fineSpikes) {
    headGrid.taperedLine3D(p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], r0, 0.85, (x, y) =>
      (x + y) % 6 === 0 ? 0x262d40 : 0x151822
    );
  }

  headPivot.add(headGrid.toMesh({ voxelSize: chrVox, edgeGridOpacity: 0.05 }));

  registerInteractive('creator', creatorRoot, new THREE.Vector3(0, 1.15, 0));

  // ============================================================================
  // 7. 精细微体素悬浮霓虹 RPG 游标 (`▼`)
  // ============================================================================
  const rpgCursorGrid = new VoxelGrid();
  rpgCursorGrid.stampAsciiZ(
    -5,
    0,
    0,
    1,
    [
      'CCCCCCCCCCC',
      '.CMMMMMMMC.',
      '..CMMMMMC..',
      '...CMMMC...',
      '....CMC....',
      '.....C.....',
    ],
    { C: 0x38bdf8, M: 0xf43f5e }
  );
  const rpgCursorMesh = rpgCursorGrid.toMesh({
    voxelSize: 0.012,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.9,
    castShadow: false,
  });
  rpgCursorMesh.visible = false;
  scene.add(rpgCursorMesh);

  // ============================================================================
  // 8. 暗黑霓虹氛围切换、专属触发动作与 60fps 主循环
  // ============================================================================
  const setTimeMode = (mode: RoomTimeMode) => {
    const pal = ROOM_PALETTES[mode];
    wallMat.color.setHex(pal.wallHex);
    hemiLight.color.setHex(pal.hemiSkyHex);
    hemiLight.groundColor.setHex(pal.hemiGroundHex);
    dirLight.color.setHex(pal.keyLightHex);

    leftNeonLight.color.setHex(pal.leftLedHex);
    leftLedMat.emissive.setHex(pal.leftLedHex);

    rightNeonLight.color.setHex(pal.rightLedHex);
    rightLedMat.emissive.setHex(pal.rightLedHex);
  };

  setTimeMode('morning');

  let currentCharYaw = 0;
  let armWaveBlend = 0;
  let remodClickBounce = 0;
  let flowerLaunchBurst = 0;
  const tmpAnchor = new THREE.Vector3();

  const triggerWorkLaunchAction = (workId: WorkId) => {
    if (workId === 'smart-remote') {
      remodClickBounce = 1.0;
    } else if (workId === 'electronic-flower') {
      flowerLaunchBurst = 1.0;
    }
  };

  const getAnchorWorldPosition = (id: SceneTargetId, out = new THREE.Vector3()): THREE.Vector3 => {
    const root = interactiveRoots.get(id);
    const offset = anchorOffsets.get(id);
    if (!root || !offset) return out.set(0, 1, 0);
    root.getWorldPosition(out);
    out.add(offset);
    return out;
  };

  const updateFrame = (
    timeSec: number,
    dtSec: number,
    hovered: SceneTargetId | null,
    characterPhase: CharacterPhase
  ) => {
    pickleScreenAnim.update(timeSec);
    isleAnim.update(timeSec);

    for (let i = 0; i < steamCubes.length; i++) {
      const phase = (timeSec * 0.55 + i * 0.25) % 1;
      steamCubes[i].position.y = 23 * flwVox + Math.floor(phase * 9) * 0.01;
      steamCubes[i].scale.setScalar(1 - phase * 0.45);
    }

    flowerSwayPivot.rotation.z = Math.sin(timeSec * 1.45) * 0.04;
    flowerSwayPivot.rotation.x = Math.cos(timeSec * 1.1) * 0.022;
    if (flowerLaunchBurst > 0.01) {
      flowerLaunchBurst = Math.max(0, flowerLaunchBurst - dtSec * 1.4);
    }
    stamenMat.emissiveIntensity = 1.1 + Math.sin(timeSec * 2.8) * 0.3 + flowerLaunchBurst * 1.8;

    if (remodClickBounce > 0.005) {
      remodClickBounce = Math.max(0, remodClickBounce - dtSec * 2.4);
      remodTopModulePivot.position.y = -Math.sin(remodClickBounce * Math.PI) * 0.018;
    } else {
      remodTopModulePivot.position.y = 0;
    }

    // 主角：常态【左手持续敲键盘 + 右手持续滑动鼠标】 <-> 点击【180° 转椅转身抬头挥手】
    const facingViewer =
      characterPhase === 'turning-to-front' || characterPhase === 'greeting-front';
    const targetYaw = facingViewer ? Math.PI : 0;
    const damp = 1 - Math.exp(-10 * dtSec);
    currentCharYaw += (targetYaw - currentCharYaw) * damp;
    chairSwivelPivot.rotation.y = currentCharYaw;

    const targetWave = facingViewer ? 1 : 0;
    armWaveBlend += (targetWave - armWaveBlend) * damp;
    const workWeight = 1 - armWaveBlend;

    const mouseSlideX =
      (Math.sin(timeSec * 2.3) * 0.028 + Math.sin(timeSec * 5.7) * 0.009) * workWeight;
    const mouseSlideZ =
      (Math.cos(timeSec * 1.85) * 0.02 + Math.sin(timeSec * 4.3) * 0.007) * workWeight;
    const mouseClickPulse = Math.max(0, Math.sin(timeSec * 9.5) - 0.72) * 0.025 * workWeight;

    mouseGroup.position.set(
      MOUSE_BASE_X + mouseSlideX,
      PAD_TOP_Y,
      MOUSE_BASE_Z + mouseSlideZ
    );

    const leftKeyTap =
      (Math.abs(Math.sin(timeSec * 15.5)) * 0.085 + Math.sin(timeSec * 23.0) * 0.03) * workWeight;
    const leftKeyTraverse = Math.sin(timeSec * 3.8) * 0.07 * workWeight;

    kbKeysMat.emissiveIntensity = 0.22 + leftKeyTap * 1.9;

    leftArmPivot.position.set(-16 * chrVox, 73 * chrVox, 0);
    leftArmPivot.rotation.x = -leftKeyTap * workWeight - 1.3 * armWaveBlend;
    leftArmPivot.rotation.y = leftKeyTraverse * workWeight;
    leftArmPivot.rotation.z = 0.12 * armWaveBlend;

    rightArmPivot.position.set(
      16 * chrVox + mouseSlideX,
      73 * chrVox - mouseClickPulse,
      mouseSlideZ
    );
    rightArmPivot.rotation.x = -mouseClickPulse * 1.5 * workWeight + 1.28 * armWaveBlend;
    rightArmPivot.rotation.y = (-mouseSlideX * 1.6) * workWeight;
    rightArmPivot.rotation.z = (-0.42 + Math.sin(timeSec * 8.5) * 0.22) * armWaveBlend;

    if (armWaveBlend > 0.02) {
      headPivot.rotation.x = 0.2 * armWaveBlend;
      headPivot.rotation.y = 0;
      headPivot.rotation.z = Math.sin(timeSec * 5.0) * 0.05 * armWaveBlend;
    } else {
      headPivot.rotation.x = Math.sin(timeSec * 2.4) * 0.025;
      headPivot.rotation.y = -mouseSlideX * 1.3;
      headPivot.rotation.z = 0;
    }

    for (const [id, group] of interactiveRoots.entries()) {
      const restY = baseRestY.get(id) ?? 0;
      const isHov = hovered === id;
      const targetY =
        isHov && id !== 'window' && id !== 'digital-twin' ? restY + 0.026 : restY;
      group.position.y += (targetY - group.position.y) * Math.min(1, dtSec * 14);
    }

    if (hovered && characterPhase !== 'greeting-front') {
      getAnchorWorldPosition(hovered, tmpAnchor);
      rpgCursorMesh.visible = true;
      rpgCursorMesh.position.set(
        tmpAnchor.x,
        tmpAnchor.y + 0.025 + Math.floor(((Math.sin(timeSec * 6.5) + 1) * 0.5) * 4) * 0.009,
        tmpAnchor.z
      );
      rpgCursorMesh.rotation.y = timeSec * 3.0;
    } else {
      rpgCursorMesh.visible = false;
    }
  };

  const dispose = () => {
    scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.isMesh) {
        mesh.geometry?.dispose();
        if (Array.isArray(mesh.material)) {
          mesh.material.forEach((m) => m.dispose());
        } else {
          mesh.material?.dispose();
        }
      }
    });
    disposableTexs.forEach((t) => t.dispose());
  };

  return {
    scene,
    interactiveRoots,
    pickables,
    getAnchorWorldPosition,
    setTimeMode,
    triggerWorkLaunchAction,
    updateFrame,
    dispose,
  };
}
