import * as THREE from 'three';
import type { CharacterPhase } from '../core/characterState';
import type { WorkId } from '../data/deskWorks';
import type { SceneTargetId } from '../pixel/hitTest';
import { ROOM_PALETTES, type RoomTimeMode } from '../pixel/palette';
import {
  createCampusMapPixelTexture,
  createDeskSurfacePixelTexture,
  createIsleBlancGalleryAnimator,
  createNightSkyPixelTexture,
  createPickleballScreenAnimator,
  createRemodPixelScreenTexture,
  createWoodFloorPixelTexture,
} from './textures';
import { VoxelGrid } from './voxelEngine';

export interface HandClearanceDebugRefs {
  deskTopY: number;
  padTopY: number;
  kbTopY: number;
  mouseTopY: number;
  mouseButtonTopY: number;
  deskSlab: THREE.Object3D;
  chairBackrest: THREE.Object3D;
  chairArmrests: THREE.Object3D[];
  torso: THREE.Object3D;
  leftUpperArm: THREE.Object3D;
  leftForearm: THREE.Object3D;
  leftPalm: THREE.Object3D;
  leftFingers: THREE.Object3D[];
  rightUpperArm: THREE.Object3D;
  rightForearm: THREE.Object3D;
  rightPalm: THREE.Object3D;
  rightFingers: THREE.Object3D[];
  rightThumb: THREE.Object3D;
}

export interface DioramaSceneHandle {
  scene: THREE.Scene;
  interactiveRoots: Map<SceneTargetId, THREE.Object3D>;
  pickables: THREE.Object3D[];
  handDebug: HandClearanceDebugRefs;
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

function makeMat(
  color: number,
  opts: {
    roughness?: number;
    metalness?: number;
    emissive?: number;
    emissiveIntensity?: number;
    map?: THREE.Texture;
  } = {}
): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.8,
    metalness: opts.metalness ?? 0.05,
    map: opts.map ?? null,
    emissive: new THREE.Color(opts.emissive ?? 0x000000),
    emissiveIntensity: opts.emissiveIntensity ?? 0,
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1,
  });
}

function addBox(
  parent: THREE.Object3D,
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
  mat: THREE.Material,
  castShadow = true,
  receiveShadow = true,
  outlineOpacity?: number
): THREE.Mesh {
  const boxGeo = new THREE.BoxGeometry(w, h, d);
  const mesh = new THREE.Mesh(boxGeo, mat);
  mesh.position.set(x, y, z);
  mesh.castShadow = castShadow;
  mesh.receiveShadow = receiveShadow;

  // 默认对实体建筑、家具与硬表面器物赋予锐利像素画深色结构棱线（发光灯条等双 false 装饰条默认不勾黑边）
  const effOutline =
    outlineOpacity !== undefined ? outlineOpacity : castShadow || receiveShadow ? 0.76 : 0;
  if (effOutline > 0.01) {
    const edgesGeo = new THREE.EdgesGeometry(boxGeo, 35);
    const edgesMat = new THREE.LineBasicMaterial({
      color: 0x100a20,
      transparent: effOutline < 0.99,
      opacity: effOutline,
    });
    const lineSegs = new THREE.LineSegments(edgesGeo, edgesMat);
    lineSegs.raycast = () => {};
    mesh.add(lineSegs);
  }

  parent.add(mesh);
  return mesh;
}

/**
 * 构建贴合桌面/地板表面的像素阶梯接触阴影（让每件立体像素器物稳稳扎根，复刻参考图 C 锐利像素落影！）
 */
function addPixelContactShadow(
  parent: THREE.Object3D,
  halfSpanX: number,
  radiusX: number,
  radiusZ: number,
  x: number,
  y: number,
  z: number,
  opacity = 0.42
): THREE.Mesh {
  const vox = 0.01;
  const grid = new VoxelGrid();
  const hs = Math.round(halfSpanX / vox);
  const rx = Math.max(1, Math.round(radiusX / vox));
  const rz = Math.max(1, Math.round(radiusZ / vox));
  for (let iz = -rz; iz <= rz; iz++) {
    for (let ix = -hs - rx; ix <= hs + rx; ix++) {
      const cx = Math.max(-hs, Math.min(hs, ix));
      const nx = (ix - cx) / rx;
      const nz = iz / rz;
      if (nx * nx + nz * nz <= 1.02) {
        grid.set(ix, 0, iz, 0x090514);
      }
    }
  }
  const geo = grid.toBufferGeometry({ voxelSize: vox, origin: { x: 0.5, y: 0, z: 0.5 }, aoStrength: 0 });
  const mat = new THREE.MeshBasicMaterial({
    color: 0x090514,
    transparent: true,
    opacity,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  mesh.scale.y = 0.08;
  mesh.raycast = () => {};
  parent.add(mesh);
  return mesh;
}

const SLEEVE_REF_UP = new THREE.Vector3(0, 0.97, 0.24).normalize();
const TMP_DIR = new THREE.Vector3();
const TMP_MID = new THREE.Vector3();
const TMP_X = new THREE.Vector3();
const TMP_Z = new THREE.Vector3();
const TMP_BASIS = new THREE.Matrix4();

/**
 * 将沿局部 +Y 轴构建的体素袖管刚性对准 start -> end，并锁定袖管上拱方向 (+Z 恒朝上背离桌面，-Z 恒朝下紧凑防穿模)
 */
function orientSleeveSegment(
  obj: THREE.Object3D,
  start: THREE.Vector3,
  end: THREE.Vector3,
  baseLength: number
): void {
  TMP_DIR.subVectors(end, start);
  const len = TMP_DIR.length();
  if (len < 1e-5) return;
  TMP_MID.addVectors(start, end).multiplyScalar(0.5);
  obj.position.copy(TMP_MID);
  TMP_DIR.divideScalar(len);

  TMP_X.crossVectors(TMP_DIR, SLEEVE_REF_UP);
  if (TMP_X.lengthSq() < 1e-6) {
    TMP_X.set(1, 0, 0);
  } else {
    TMP_X.normalize();
  }
  TMP_Z.crossVectors(TMP_X, TMP_DIR).normalize();
  TMP_BASIS.makeBasis(TMP_X, TMP_DIR, TMP_Z);
  obj.quaternion.setFromRotationMatrix(TMP_BASIS);
  obj.scale.set(1, len / Math.max(1e-5, baseLength), 1);
}

/**
 * 构建高度还原目标参考图（配色 C · 暗紫霓虹街机 × 精细像素/体素等轴角落书房）的 3D 互动场景
 * - 紧凑饱满 L 型 90° 等轴角落房间（厚紫罗兰建筑剖面底座完整悬浮，无冗余空地黑区）
 * - 左墙：《孪生数字校园》高细节实心 3D 校园浮雕沙盘 + 双孔插座弯黑线 + 霓虹品红地脚灯带 + 墙顶垂线
 * - 右墙：双层错落像素书架 + 四格赛博摩天楼夜景窗 + 右下插座面板 + 赛博电青地脚灯带
 * - 书桌：极简圆座单机 REMOD 遥控器、白屿收藏馆暖金画框、破界匹克球显示器、65% RGB 机械键盘、小鼠标垫与滑移鼠标、息生双腔底座电子花 + 右腔陶瓷咖啡杯
 * - 主角与电竞椅：精细体素卫衣褶皱袖管 + 5 指实时敲键 + 右手握鼠同步滑移 + 转椅滑退让位正面挥手（手部与椅背全程 0.000mm 零穿模）
 */
export function buildDeskDiorama(
  renderer?: THREE.WebGLRenderer | null
): DioramaSceneHandle {
  if (renderer) {
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
  }

  const scene = new THREE.Scene();

  // L 型等轴角落书房主容器：旋转 -45° 后在默认正面相机下呈现标准 2:1 等轴角落视角
  const roomRoot = new THREE.Group();
  roomRoot.rotation.y = -Math.PI / 4;
  scene.add(roomRoot);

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
  // 1. 暗紫霓虹街机电影级空间灯光系统
  // ============================================================================
  const hemiLight = new THREE.HemisphereLight(0xa78bfa, 0x24183d, 0.98);
  hemiLight.position.set(0, 6, 0);
  scene.add(hemiLight);

  const dirLight = new THREE.DirectionalLight(0xf6edff, 1.12);
  dirLight.position.set(2.4, 5.6, 4.6);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.set(2048, 2048);
  dirLight.shadow.camera.near = 1.0;
  dirLight.shadow.camera.far = 15.0;
  dirLight.shadow.camera.left = -2.6;
  dirLight.shadow.camera.right = 2.6;
  dirLight.shadow.camera.top = 2.6;
  dirLight.shadow.camera.bottom = -1.8;
  dirLight.shadow.bias = -0.00035;
  scene.add(dirLight);

  // 正面柔和补光（确保建筑左右剖面立面、电竞椅背与少年正面转身后肤色温润通透）
  const frontFillLight = new THREE.DirectionalLight(0xe9d8ff, 0.54);
  frontFillLight.position.set(-1.6, 2.5, 5.2);
  scene.add(frontFillLight);

  // 左墙霓虹品红地脚环境光组（收紧照射半径，保持地板像素暗缝清晰锐利不发雾）
  const leftNeonLightA = new THREE.PointLight(0xf43f5e, 1.42, 1.95, 1.65);
  leftNeonLightA.position.set(-0.92, 0.18, 0.52);
  roomRoot.add(leftNeonLightA);

  const leftNeonLightB = new THREE.PointLight(0xf43f5e, 0.92, 1.75, 1.7);
  leftNeonLightB.position.set(-0.92, 0.18, -0.25);
  roomRoot.add(leftNeonLightB);

  // 左墙《孪生数字校园》3D 沙盘柔和远距环境微光（拉远距离并克制强度，彻底根除沙盘局部过曝白团！）
  const campusNeonLight = new THREE.PointLight(0xec4899, 0.2, 1.8, 1.8);
  campusNeonLight.position.set(-0.56, 1.13, -0.02);
  roomRoot.add(campusNeonLight);

  // 右墙赛博电青地脚环境光（聚焦于书桌右侧外露灯带区，避免穿透桌底干扰主角轮廓）
  const rightNeonLight = new THREE.PointLight(0x22d3ee, 1.45, 1.75, 1.65);
  rightNeonLight.position.set(0.84, 0.18, -0.92);
  roomRoot.add(rightNeonLight);

  // 显示器温暖琥珀白屏幕面光（柔和照亮少年右脸颊、耳朵、双手与机械键盘，复刻参考图 C 温馨桌面光感！）
  const monitorGlowLight = new THREE.PointLight(0xffe8cc, 1.15, 1.6, 1.6);
  monitorGlowLight.position.set(-0.04, 1.04, -0.54);
  roomRoot.add(monitorGlowLight);

  // 息生冰川蓝电子花柔光（克制强度，确保像素花瓣边缘与深色花心刀锋般清晰不糊！）
  const flowerGlowLight = new THREE.PointLight(0x38bdf8, 0.25, 0.95, 1.65);
  flowerGlowLight.position.set(0.48, 1.1, -0.44);
  roomRoot.add(flowerGlowLight);

  // ============================================================================
  // 2. 紧凑饱满 L 型 90° 等轴角落书房建筑壳体（1:1 复刻参考图 C 房间长宽高黄金比例，消除前景空旷地板！）
  // ============================================================================
  const L = 1.08; // 室内地面半宽 (2.16m × 2.16m 紧凑精致等轴角落，与参考图 C 前景留白比例严丝合缝)
  const WALL_T = 0.14;
  const WALL_H = 1.8;
  const FLOOR_H = 0.23;

  const floorTex = createWoodFloorPixelTexture();
  floorTex.wrapS = THREE.RepeatWrapping;
  floorTex.wrapT = THREE.RepeatWrapping;
  floorTex.repeat.set(2, 2);
  disposableTexs.push(floorTex);

  const floorTopMat = makeMat(0xffffff, { map: floorTex, roughness: 0.82, metalness: 0.04 });
  // 左右剖面立面采用明暗分明的双色紫罗兰建筑剖面材质，彻底脱离纯黑背景！
  const slabLeftCutMat = makeMat(0x372959, {
    roughness: 0.82,
    emissive: 0x160f29,
    emissiveIntensity: 0.35,
  });
  const slabRightCutMat = makeMat(0x291e45, {
    roughness: 0.84,
    emissive: 0x100b20,
    emissiveIntensity: 0.32,
  });
  const slabDeepMat = makeMat(0x18112b, { roughness: 0.9 });
  const trimCapMat = makeMat(0x5e4a87, { roughness: 0.68 });
  const trimHighlightMat = makeMat(0x7c64ad, { roughness: 0.62 });
  const trimCyanEdgeMat = makeMat(0x4b89b8, {
    roughness: 0.56,
    emissive: 0x0e7490,
    emissiveIntensity: 0.25,
  });
  const trimPinkEdgeMat = makeMat(0x9e4b7c, {
    roughness: 0.56,
    emissive: 0x9f1239,
    emissiveIntensity: 0.25,
  });
  const wallMat = makeMat(0x362854, { roughness: 0.85 });
  const baseboardMat = makeMat(0x1f1633, { roughness: 0.82 });

  // 2A. 厚紫罗兰建筑剖面底座与暗紫错缝木地板 (y = -0.23 .. 0)
  const slabW = L * 2 + WALL_T + 0.03;
  const slabCenter = (-WALL_T + 0.03) * 0.5;
  addBox(
    roomRoot,
    slabW,
    FLOOR_H - 0.03,
    slabW,
    slabCenter,
    -FLOOR_H * 0.5 - 0.015,
    slabCenter,
    [
      slabRightCutMat,
      slabLeftCutMat,
      slabLeftCutMat,
      slabDeepMat,
      slabLeftCutMat,
      slabRightCutMat,
    ] as unknown as THREE.Material,
    false,
    true
  );
  addBox(
    roomRoot,
    slabW + 0.012,
    0.032,
    slabW + 0.012,
    slabCenter,
    -FLOOR_H + 0.016,
    slabCenter,
    slabDeepMat,
    false,
    false
  );
  // 前方两条敞开剖面高光压边唇口与前角棱线（复刻参考图 C 底座清晰双层紫边）
  addBox(
    roomRoot,
    slabW + 0.016,
    0.032,
    0.042,
    slabCenter,
    -0.016,
    L + 0.014,
    trimCapMat,
    false,
    true
  );
  addBox(
    roomRoot,
    0.042,
    0.032,
    slabW + 0.016,
    L + 0.014,
    -0.016,
    slabCenter,
    trimCapMat,
    false,
    true
  );
  addBox(
    roomRoot,
    0.026,
    FLOOR_H,
    0.026,
    L + 0.023,
    -FLOOR_H * 0.5,
    L + 0.023,
    trimHighlightMat,
    false,
    false
  );
  // 室内木纹地板主面 (y = 0)
  addBox(roomRoot, L * 2, 0.02, L * 2, 0, -0.01, 0, floorTopMat, false, true, 0);

  // 两墙交汇阴角清晰像素暗线（1:1 复刻参考图 C 房间内转角利落深色竖棱线！）
  addBox(
    roomRoot,
    0.016,
    WALL_H,
    0.016,
    -L + 0.008,
    WALL_H * 0.5,
    -L + 0.008,
    makeMat(0x130c24, { roughness: 0.92 }),
    false,
    false,
    0
  );

  // 2B. 左墙 (Wall A)
  const wallSpan = slabW;
  addBox(
    roomRoot,
    WALL_T,
    WALL_H,
    wallSpan,
    -L - WALL_T * 0.5,
    WALL_H * 0.5,
    slabCenter,
    wallMat
  );
  // 左墙顶压顶梁 + 霓虹品红反光棱线 + 前竖直剖面立柱
  addBox(
    roomRoot,
    WALL_T + 0.022,
    0.042,
    wallSpan + 0.02,
    -L - WALL_T * 0.5,
    WALL_H + 0.021,
    slabCenter,
    trimCapMat,
    false,
    false
  );
  addBox(
    roomRoot,
    0.02,
    0.018,
    wallSpan + 0.024,
    -L - WALL_T - 0.004,
    WALL_H + 0.036,
    slabCenter,
    trimPinkEdgeMat,
    false,
    false
  );
  addBox(
    roomRoot,
    WALL_T + 0.022,
    WALL_H + FLOOR_H,
    0.036,
    -L - WALL_T * 0.5,
    (WALL_H - FLOOR_H) * 0.5,
    L + 0.016,
    slabLeftCutMat,
    false,
    false
  );
  addBox(
    roomRoot,
    0.022,
    WALL_H + FLOOR_H,
    0.016,
    -L + 0.002,
    (WALL_H - FLOOR_H) * 0.5,
    L + 0.029,
    trimPinkEdgeMat,
    false,
    false
  );

  // 2C. 右后墙 (Wall B) — 预留四格夜窗洞口
  // 窗户洞口范围: x ∈ [+0.02, +0.90] (宽 0.88m), y ∈ [0.75, 1.61] (高 0.86m)
  const WIN_X0 = 0.02;
  const WIN_X1 = 0.9;
  const WIN_Y0 = 0.75;
  const WIN_Y1 = 1.61;
  const wallBZ = -L - WALL_T * 0.5;

  addBox(
    roomRoot,
    WIN_X0 - -L,
    WALL_H,
    WALL_T,
    (-L + WIN_X0) * 0.5,
    WALL_H * 0.5,
    wallBZ,
    wallMat
  );
  addBox(
    roomRoot,
    L + 0.03 - WIN_X1,
    WALL_H,
    WALL_T,
    (WIN_X1 + L + 0.03) * 0.5,
    WALL_H * 0.5,
    wallBZ,
    wallMat
  );
  addBox(
    roomRoot,
    WIN_X1 - WIN_X0,
    WIN_Y0,
    WALL_T,
    (WIN_X0 + WIN_X1) * 0.5,
    WIN_Y0 * 0.5,
    wallBZ,
    wallMat
  );
  addBox(
    roomRoot,
    WIN_X1 - WIN_X0,
    WALL_H - WIN_Y1,
    WALL_T,
    (WIN_X0 + WIN_X1) * 0.5,
    (WIN_Y1 + WALL_H) * 0.5,
    wallBZ,
    wallMat
  );

  // 右后墙顶部压顶梁 + 赛博电青反光棱线 + 右侧竖直剖面立柱
  addBox(
    roomRoot,
    wallSpan + 0.02,
    0.042,
    WALL_T + 0.022,
    slabCenter,
    WALL_H + 0.021,
    wallBZ,
    trimCapMat,
    false,
    false
  );
  addBox(
    roomRoot,
    wallSpan + 0.024,
    0.018,
    0.02,
    slabCenter,
    WALL_H + 0.036,
    -L - WALL_T - 0.004,
    trimCyanEdgeMat,
    false,
    false
  );
  addBox(
    roomRoot,
    0.036,
    WALL_H + FLOOR_H,
    WALL_T + 0.022,
    L + 0.016,
    (WALL_H - FLOOR_H) * 0.5,
    wallBZ,
    slabRightCutMat,
    false,
    false
  );
  addBox(
    roomRoot,
    0.016,
    WALL_H + FLOOR_H,
    0.022,
    L + 0.029,
    (WALL_H - FLOOR_H) * 0.5,
    -L + 0.002,
    trimCyanEdgeMat,
    false,
    false
  );

  // 2D. 室内双墙踢脚线 + 霓虹品红（左墙）与赛博电青（右墙桌右外露段）HDR 发光地脚灯带
  // 关键修正：右墙电青灯带严格按参考图 C 仅在书桌右侧段 (x ∈ [+0.38, +1.03]) 高亮露出，桌底深处保持幽暗阴影，杜绝从桌沿下方透出刺眼青光条干扰手臂轮廓！
  addBox(roomRoot, 0.024, 0.062, L * 2 - 0.02, -L + 0.012, 0.031, 0, baseboardMat, false, true);
  addBox(roomRoot, L * 2 - 0.02, 0.062, 0.024, 0, 0.031, -L + 0.012, baseboardMat, false, true);

  const leftLedMat = makeMat(0xffd6e2, {
    emissive: 0xf43f5e,
    emissiveIntensity: 2.25,
    roughness: 0.3,
  });
  addBox(roomRoot, 0.016, 0.022, L * 2 - 0.12, -L + 0.024, 0.027, 0.02, leftLedMat, false, false);

  const rightLedMat = makeMat(0xd6fbff, {
    emissive: 0x22d3ee,
    emissiveIntensity: 2.25,
    roughness: 0.3,
  });
  addBox(roomRoot, 0.66, 0.022, 0.016, 0.7, 0.027, -L + 0.024, rightLedMat, false, false);

  // 2E. 参考图 C 标志性像素细节：左下墙电源插座与弯曲电源黑线、右下双孔插座面板、墙顶搭垂赛博穿线管
  const socketPlateMat = makeMat(0x9b92b8, { roughness: 0.68 });
  const socketHoleMat = makeMat(0x140e24, { roughness: 0.9 });
  const cableBlackMat = makeMat(0x130e21, { roughness: 0.85 });

  // 左下双联墙面插座 (-L, y = 0.21, z = +0.52)
  addBox(roomRoot, 0.022, 0.11, 0.19, -L + 0.011, 0.21, 0.52, socketPlateMat, true, true);
  addBox(roomRoot, 0.028, 0.068, 0.068, -L + 0.014, 0.21, 0.47, makeMat(0xb2a8cf), false, false);
  addBox(roomRoot, 0.03, 0.045, 0.045, -L + 0.015, 0.21, 0.47, socketHoleMat, false, false);
  // 左孔插入的黑色电源插头
  addBox(roomRoot, 0.056, 0.062, 0.058, -L + 0.03, 0.21, 0.57, cableBlackMat);

  // 精细体素阶梯电源软线（沿品红墙角木地板蜿蜒曲折穿入书桌抽屉柜左下角，1:1 复刻参考图 C 左下弯曲线缆！）
  const cordVox = 0.014;
  const floorCordGrid = new VoxelGrid();
  const cordPts: readonly [number, number, number][] = [
    [-74, 14, 41],
    [-73, 8, 41],
    [-72, 3, 40],
    [-69, 1, 36],
    [-63, 1, 30],
    [-67, 1, 21],
    [-62, 1, 12],
    [-66, 1, 1],
    [-64, 1, -11],
    [-61, 1, -26],
  ];
  for (let i = 0; i < cordPts.length - 1; i++) {
    const a = cordPts[i];
    const b = cordPts[i + 1];
    floorCordGrid.line3D(a[0], a[1], a[2], b[0], b[1], b[2], 0.65, 0x120d20);
  }
  roomRoot.add(
    floorCordGrid.toMesh({
      voxelSize: cordVox,
      edgeGridOpacity: 0,
      aoStrength: 0.5,
    })
  );

  // 右下墙面双孔白色小插座（位于书桌右腿右侧，赛博电青灯带正上方，1:1 复刻参考图 C！）
  addBox(roomRoot, 0.12, 0.11, 0.022, 0.91, 0.23, -L + 0.011, socketPlateMat);
  addBox(roomRoot, 0.015, 0.038, 0.028, 0.886, 0.23, -L + 0.014, socketHoleMat, false, false);
  addBox(roomRoot, 0.015, 0.038, 0.028, 0.934, 0.23, -L + 0.014, socketHoleMat, false, false);

  // 墙顶翻越搭垂的赛博双路穿线软管与贴墙像素小线卡（精准接入左墙《孪生数字校园》沙盘右侧接线端与右墙夜窗！）
  const topCablesGrid = new VoxelGrid();
  const cbVox = 0.0125;
  // 左墙内壁 (-L = -1.08m => x_vox ≈ -86) 翻越顶梁 (y_vox ≈ 144) 并悬垂接入沙盘右侧边框 (z_vox ≈ -46, y_vox ≈ 88)
  for (const [idx, cz] of [
    [0, -64],
    [1, -59],
  ] as const) {
    topCablesGrid.box(-98, 143, cz, -85, 145, cz, 0x120d22);
    topCablesGrid.box(-86, 118, cz, -85, 144, cz, 0x120d22);
    topCablesGrid.taperedCurve3D(
      -85,
      118,
      cz,
      -85,
      92 - idx * 3,
      cz + 6,
      -84,
      89 - idx * 3,
      -45,
      0.55,
      0.55,
      0x120d22
    );
  }
  // 沙盘右侧边缘接线小端盒
  topCablesGrid.box(-86, 85, -47, -83, 91, -44, 0x3b2d63);
  // 墙角悬链横跨软线（连接左墙顶线卡至右墙书架左上角，1:1 复刻参考图 C 墙角弧形搭线！）
  topCablesGrid.taperedCurve3D(-85, 124, -66, -78, 108, -78, -66, 116, -85, 0.55, 0.55, 0x120d22);
  topCablesGrid.box(-86, 128, -66, -85, 130, -57, 0x6c5799);

  // 右墙顶部翻越双线（位于书架与四格夜窗之间，贴墙弧形接入窗框左上侧）
  for (const [idx, cx] of [
    [0, -17],
    [1, -12],
  ] as const) {
    topCablesGrid.box(cx, 143, -98, cx, 145, -85, 0x120d22);
    topCablesGrid.box(cx, 124, -86, cx, 144, -85, 0x120d22);
    topCablesGrid.taperedCurve3D(
      cx,
      124,
      -85,
      cx + 3,
      104 - idx * 3,
      -85,
      2,
      102 - idx * 3,
      -85,
      0.55,
      0.55,
      0x120d22
    );
  }
  topCablesGrid.box(-19, 130, -86, -10, 132, -85, 0x6c5799);
  roomRoot.add(
    topCablesGrid.toMesh({
      voxelSize: cbVox,
      edgeGridOpacity: 0,
      castShadow: false,
    })
  );

  // ============================================================================
  // 3. 右墙细节：角落双层错落像素书架 + 四格赛博摩天楼夜景窗 (`window`)
  // ============================================================================
  const shelfGroup = new THREE.Group();
  shelfGroup.position.set(-0.6, 1.46, -L + 0.075);
  roomRoot.add(shelfGroup);

  const shelfMat = makeMat(0x4c3b75, { roughness: 0.74 });
  // 上层书架 + 5 本多彩像素书 + 方块摆件
  addBox(shelfGroup, 0.46, 0.032, 0.14, 0, 0, 0, shelfMat);
  const bookSpecs: readonly [number, number, number, number][] = [
    [-0.17, 0.034, 0.15, 0xd15c6e],
    [-0.132, 0.035, 0.175, 0x4d88b8],
    [-0.094, 0.031, 0.14, 0xdeb062],
    [-0.058, 0.035, 0.16, 0x7a5fa3],
    [-0.02, 0.032, 0.135, 0x52ad96],
  ];
  for (const [bx, bw, bh, bcol] of bookSpecs) {
    addBox(shelfGroup, bw, bh, 0.105, bx, 0.016 + bh * 0.5, -0.004, makeMat(bcol));
    addBox(shelfGroup, bw * 0.74, 0.012, 0.092, bx, 0.016 + bh - 0.01, 0.002, makeMat(0xf0e7db));
  }
  addBox(shelfGroup, 0.078, 0.078, 0.078, 0.12, 0.054, 0, makeMat(0x5e4d8a));
  addBox(shelfGroup, 0.042, 0.042, 0.082, 0.12, 0.058, 0, makeMat(0xe59677));

  // 下层错位书架 + 像素小绿植与复古迷你电子屏
  addBox(shelfGroup, 0.4, 0.032, 0.14, 0.16, -0.28, 0, shelfMat);
  addBox(shelfGroup, 0.068, 0.062, 0.068, 0.055, -0.232, 0, makeMat(0x786396));
  addBox(shelfGroup, 0.052, 0.042, 0.052, 0.055, -0.184, 0, makeMat(0x4ade80));
  addBox(shelfGroup, 0.11, 0.078, 0.072, 0.23, -0.225, 0, makeMat(0x8e83b0));
  addBox(
    shelfGroup,
    0.068,
    0.034,
    0.076,
    0.23,
    -0.223,
    0.002,
    makeMat(0x161229, { emissive: 0x38bdf8, emissiveIntensity: 0.7 })
  );

  // 右墙四格赛博夜窗 (`window`)
  const windowRoot = new THREE.Group();
  windowRoot.position.set((WIN_X0 + WIN_X1) * 0.5, (WIN_Y0 + WIN_Y1) * 0.5, -L);
  roomRoot.add(windowRoot);

  const winW = WIN_X1 - WIN_X0; // 0.88m
  const winH = WIN_Y1 - WIN_Y0; // 0.86m
  const winFrameMat = makeMat(0x55447d, { roughness: 0.7 });
  const winTrimMat = makeMat(0x735fa1, { roughness: 0.64 });

  // 立体外凸窗套四框 + 窗台板 + 清晰十字四格窗棂
  addBox(windowRoot, winW + 0.096, 0.052, 0.12, 0, winH * 0.5 + 0.02, -0.025, winFrameMat);
  addBox(windowRoot, winW + 0.13, 0.048, 0.16, 0, -winH * 0.5 - 0.02, -0.01, winTrimMat);
  addBox(windowRoot, 0.052, winH + 0.04, 0.12, -winW * 0.5 - 0.02, 0, -0.025, winFrameMat);
  addBox(windowRoot, 0.052, winH + 0.04, 0.12, winW * 0.5 + 0.02, 0, -0.025, winFrameMat);
  addBox(windowRoot, 0.034, winH, 0.048, 0, 0, -0.018, winTrimMat);
  addBox(windowRoot, winW, 0.034, 0.048, 0, 0, -0.018, winTrimMat);

  // 窗外渐变紫雾星空背板 + 紧凑贴近窗棂的 3D 赛博摩天大楼群（多视角无深井遮挡，1:1 复刻参考图 C 窗景！）
  const nightSkyTex = createNightSkyPixelTexture();
  disposableTexs.push(nightSkyTex);
  const skyBackdrop = new THREE.Mesh(
    new THREE.PlaneGeometry(winW + 0.04, winH + 0.04),
    new THREE.MeshBasicMaterial({ map: nightSkyTex })
  );
  skyBackdrop.position.set(0, 0, -0.082);
  windowRoot.add(skyBackdrop);

  const cityVox = 0.0096;
  const cityTowersGrid = new VoxelGrid();
  const cityGlowGrid = new VoxelGrid();
  const towers: readonly [number, number, number, number, number, number, boolean][] = [
    [-42, -28, 18, 0x162044, 0x38bdf8, 0, true],
    [-27, -14, 3, 0x211942, 0xf472b6, 1, false],
    [-13, -1, -7, 0x171f3f, 0x38bdf8, 2, false],
    [0, 13, 10, 0x201c47, 0xc084fc, 1, false],
    [14, 28, 23, 0x15254d, 0x22d3ee, 0, true],
    [29, 42, 6, 0x231b45, 0xf472b6, 2, false],
  ];
  for (const [x0, x1, topY, bHex, rimHex, styleMode, hasSpire] of towers) {
    cityTowersGrid.box(x0, -43, 0, x1, topY, 2, (x, y) => {
      if (x === x0) return 0x314a82;
      if (x === x1) return 0x422d6b;
      if (y >= topY - 1) return 0x334478;
      return bHex;
    });
    cityGlowGrid.box(x0 + 1, topY, 2, x1 - 1, topY, 2, rimHex);

    if (hasSpire) {
      const mx = Math.round((x0 + x1) * 0.5);
      cityTowersGrid.box(mx - 3, topY + 1, 1, mx + 3, topY + 4, 2, 0x263868);
      cityTowersGrid.box(mx, topY + 5, 1, mx, topY + 11, 1, 0x3e558f);
      cityGlowGrid.set(mx, topY + 12, 2, 0xf43f5e);
      cityGlowGrid.box(mx - 2, topY + 4, 2, mx + 2, topY + 4, 2, 0x38bdf8);
    }

    for (let wy = topY - 3; wy >= -40; wy -= 3) {
      const floorHash = ((x0 + 50) * 7 + (wy + 50) * 13) % 8;
      if (floorHash >= 6) continue;
      if (styleMode === 0) {
        const bandCol = floorHash <= 1 ? 0x7dd3fc : 0x22d3ee;
        cityGlowGrid.box(x0 + 2, wy, 3, x0 + 5, wy, 3, bandCol);
        cityGlowGrid.box(x1 - 5, wy, 3, x1 - 2, wy, 3, floorHash % 2 === 0 ? 0x38bdf8 : 0x0ea5e9);
      } else if (styleMode === 1) {
        for (let wx = x0 + 2; wx <= x1 - 3; wx += 3) {
          if ((wx + wy) % 2 === 0) {
            cityGlowGrid.box(wx, wy, 3, wx + 1, wy, 3, floorHash <= 1 ? 0xfef08a : 0xf472b6);
          }
        }
      } else {
        for (let wx = x0 + 2; wx <= x1 - 3; wx += 4) {
          cityGlowGrid.box(wx, wy, 3, wx + 2, wy, 3, floorHash <= 2 ? 0xfbbf24 : 0x38bdf8);
        }
      }
    }
  }
  const cityMesh = cityTowersGrid.toMesh({
    voxelSize: cityVox,
    edgeGridOpacity: 0,
    castShadow: false,
  });
  cityMesh.position.set(0, 0, -0.058);
  windowRoot.add(cityMesh);

  const cityGlowMesh = new THREE.Mesh(
    cityGlowGrid.toBufferGeometry({ voxelSize: cityVox, aoStrength: 0 }),
    new THREE.MeshBasicMaterial({ vertexColors: true })
  );
  cityGlowMesh.position.set(0, 0, -0.058);
  windowRoot.add(cityGlowMesh);

  registerInteractive('window', windowRoot, new THREE.Vector3(0, 0.48, 0.1));

  // ============================================================================
  // 4. 作品 ④：《孪生数字校园》(`digital-twin`) — 左墙多尺度错落微缩立体模块沙盘与纤细霓虹电路轨！
  // ============================================================================
  const campusGroup = new THREE.Group();
  campusGroup.position.set(-L + 0.015, 1.13, -0.02);
  campusGroup.rotation.y = Math.PI / 2;
  roomRoot.add(campusGroup);

  const mapW = 1.06;
  const mapH = 0.72;
  const mapFrameMat = makeMat(0x261c45, { roughness: 0.72 });
  const mapInnerRimMat = makeMat(0x4a3b78, { roughness: 0.64 });

  // 深邃立体斜面沙盘外框（带锐利像素深色结构棱线）
  addBox(campusGroup, mapW + 0.068, mapH + 0.068, 0.034, 0, 0, 0.017, mapFrameMat);
  addBox(campusGroup, mapW + 0.026, 0.02, 0.054, 0, mapH * 0.5 + 0.021, 0.027, mapInnerRimMat);
  addBox(campusGroup, mapW + 0.026, 0.02, 0.054, 0, -mapH * 0.5 - 0.021, 0.027, mapInnerRimMat);
  addBox(campusGroup, 0.02, mapH + 0.026, 0.054, -mapW * 0.5 - 0.021, 0, 0.027, mapInnerRimMat);
  addBox(campusGroup, 0.02, mapH + 0.026, 0.054, mapW * 0.5 + 0.021, 0, 0.027, mapInnerRimMat);

  // 像素发光电路底板
  const campusTex = createCampusMapPixelTexture();
  disposableTexs.push(campusTex);
  const campusBoard = new THREE.Mesh(
    new THREE.PlaneGeometry(mapW, mapH),
    new THREE.MeshBasicMaterial({ map: campusTex })
  );
  campusBoard.position.set(0, 0, 0.036);
  campusGroup.add(campusBoard);

  // 多尺度疏朗微缩立体校园与芯片模组群（严格对标参考图 C：留出 ~48% 深紫测绘底板呼吸空间，模组小巧精致、薄厚克制 h=3..6、错落有致，彻底消除拥挤大厚块！）
  const mapVox = 0.0058;
  const campusReliefGrid = new VoxelGrid();
  const campusAccentGlowGrid = new VoxelGrid();

  const C_SLATE: readonly [number, number, number] = [0xdbe4f0, 0x8596b2, 0x363f57];
  const C_VIOLET: readonly [number, number, number] = [0xb4c0fc, 0x6b74ad, 0x32365c];
  const C_CYAN: readonly [number, number, number] = [0x8be0ff, 0x3b91ba, 0x1d4761];
  const C_AMBER: readonly [number, number, number] = [0xfbe09c, 0xcb9649, 0x5e4220];
  const C_CORAL: readonly [number, number, number] = [0xfca5b7, 0xc05872, 0x592537];
  const C_TEAL: readonly [number, number, number] = [0x7ef0c4, 0x38a17b, 0x1b4f3f];

  const addCampusBlock = (
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    h: number,
    pal: readonly [number, number, number],
    glowHex?: number
  ) => {
    const [topHex, sideHex, shadowHex] = pal;
    campusReliefGrid.box(x0, y0, 0, x1, y1, h, (x, y, z) => {
      if (z === h) return topHex;
      if (y === y1 || x === x0) return sideHex;
      return shadowHex;
    });
    if (glowHex !== undefined && h >= 4 && x1 - x0 >= 5) {
      campusAccentGlowGrid.box(x0 + 1, y0, h - 1, x1 - 1, y0, h - 1, glowHex);
    }
  };

  // 微缩双子湖生态水景凹盘 + 跨湖微桥
  campusReliefGrid.box(-49, -15, 0, -34, -4, 1, (x, y) =>
    x === -49 || x === -34 || y === -15 || y === -4 ? 0x38bdf8 : 0x075985
  );
  campusReliefGrid.box(-43, -10, 1, -40, -8, 2, 0xcbd5e1);

  // 小巧精致的 91 号阶梯圆形图书馆地标 (半径仅 5 体素 = 2.9cm)
  for (let py = -17; py <= -7; py++) {
    for (let px = 5; px <= 15; px++) {
      const d2 = (px - 10) * (px - 10) + (py + 12) * (py + 12);
      if (d2 <= 22) {
        const bh = d2 <= 5 ? 5 : d2 <= 13 ? 4 : 2;
        campusReliefGrid.box(px, py, 0, px, py, bh, (_x, _y, z) =>
          z === bh ? (d2 <= 5 ? 0x7dd3fc : 0xe2e8f0) : 0x52607a
        );
      }
    }
  }

  // ① 左上组团：小巧 L 型实验楼 + 精致微塔 + 离散微芯片舱（四周预留宽敞深紫底盘间距！）
  addCampusBlock(-81, 41, -70, 50, 4, C_SLATE, 0x38bdf8);
  addCampusBlock(-75, 33, -70, 41, 3, C_SLATE);
  addCampusBlock(-63, 43, -57, 51, 6, C_CORAL, 0xfda4af);
  addCampusBlock(-63, 31, -57, 37, 3, C_VIOLET);
  addCampusBlock(-49, 39, -40, 50, 5, C_AMBER, 0xfef08a);
  addCampusBlock(-49, 31, -44, 37, 3, C_AMBER);
  addCampusBlock(-36, 45, -31, 50, 3, C_CYAN);
  addCampusBlock(-36, 35, -31, 40, 3, C_SLATE);

  // ② 中上科研组团：疏密错落微缩院落与双微塔
  addCampusBlock(-21, 40, -9, 50, 5, C_SLATE, 0x7dd3fc);
  addCampusBlock(-18, 43, -12, 48, 6, C_CYAN);
  addCampusBlock(-21, 30, -15, 35, 3, C_VIOLET);
  addCampusBlock(-11, 30, -5, 35, 3, C_TEAL);
  addCampusBlock(4, 41, 12, 50, 4, C_VIOLET);
  addCampusBlock(16, 38, 23, 50, 6, C_AMBER, 0xfef08a);
  addCampusBlock(4, 30, 11, 36, 4, C_CORAL);
  addCampusBlock(15, 30, 22, 34, 3, C_SLATE);

  // ③ 右上创新组团：小巧条形楼与微模组点阵
  addCampusBlock(34, 40, 46, 50, 5, C_CYAN, 0x67e8f9);
  addCampusBlock(41, 31, 46, 40, 3, C_CYAN);
  addCampusBlock(52, 43, 59, 50, 4, C_SLATE);
  addCampusBlock(52, 30, 59, 39, 5, C_AMBER, 0xfde047);
  addCampusBlock(65, 40, 73, 50, 6, C_SLATE, 0x38bdf8);
  addCampusBlock(77, 44, 82, 50, 3, C_VIOLET);
  addCampusBlock(77, 36, 82, 41, 4, C_TEAL);
  addCampusBlock(65, 30, 75, 35, 3, C_SLATE);

  // ④ 左中与湖畔组团：精致文体馆 + 2x2 迷你微舱阵列
  addCampusBlock(-81, 8, -70, 19, 4, C_CYAN, 0x7dd3fc);
  addCampusBlock(-65, 11, -57, 19, 3, C_SLATE);
  addCampusBlock(-48, 8, -36, 18, 5, C_VIOLET, 0xf472b6);
  addCampusBlock(-81, -15, -74, -2, 5, C_SLATE);
  addCampusBlock(-69, -5, -64, 0, 3, C_CORAL);
  addCampusBlock(-61, -5, -56, 0, 2, C_SLATE);
  addCampusBlock(-69, -15, -64, -9, 4, C_AMBER);
  addCampusBlock(-61, -15, -56, -9, 3, C_CYAN);

  // ⑤ 核心中枢院落：暖金微缩主楼 + 连廊小模块
  addCampusBlock(-21, 8, -9, 19, 5, C_AMBER, 0xfef08a);
  addCampusBlock(-15, 11, -9, 17, 7, C_SLATE);
  addCampusBlock(-3, 9, 6, 19, 4, C_SLATE);
  addCampusBlock(11, 8, 23, 19, 5, C_CYAN, 0x67e8f9);
  addCampusBlock(-21, -15, -14, -2, 4, C_VIOLET);
  addCampusBlock(-10, -15, -1, -7, 3, C_SLATE);
  addCampusBlock(19, -15, 24, -2, 4, C_TEAL);

  // ⑥ 右中工科组团：T 型微实训楼 + 双微舱
  addCampusBlock(34, 8, 48, 18, 5, C_AMBER, 0xfde047);
  addCampusBlock(39, -1, 45, 8, 4, C_AMBER);
  addCampusBlock(34, -15, 46, -8, 3, C_TEAL);
  addCampusBlock(60, 8, 69, 19, 5, C_SLATE, 0x38bdf8);
  addCampusBlock(74, 10, 82, 19, 4, C_VIOLET);
  addCampusBlock(60, -15, 70, -1, 5, C_CYAN, 0x7dd3fc);
  addCampusBlock(75, -5, 82, 2, 3, C_CORAL);
  addCampusBlock(75, -15, 82, -9, 4, C_SLATE);

  // ⑦ 底部南区组团：轻盈小巧的收边模块带
  addCampusBlock(-81, -49, -68, -38, 4, C_SLATE);
  addCampusBlock(-81, -33, -74, -27, 3, C_CYAN);
  addCampusBlock(-63, -49, -55, -30, 5, C_CORAL, 0xfda4af);
  addCampusBlock(-48, -49, -35, -38, 4, C_AMBER, 0xfef08a);
  addCampusBlock(-45, -33, -36, -27, 3, C_SLATE);

  addCampusBlock(-21, -49, -8, -37, 4, C_CYAN, 0x67e8f9);
  addCampusBlock(-20, -33, -12, -27, 3, C_SLATE);
  addCampusBlock(4, -49, 20, -38, 5, C_SLATE, 0x7dd3fc);
  addCampusBlock(7, -33, 18, -27, 3, C_VIOLET);

  addCampusBlock(34, -49, 48, -38, 4, C_AMBER, 0xfde047);
  addCampusBlock(36, -33, 46, -27, 3, C_TEAL);
  addCampusBlock(60, -49, 70, -36, 4, C_VIOLET);
  addCampusBlock(75, -49, 82, -41, 3, C_CYAN);
  addCampusBlock(75, -37, 82, -28, 4, C_SLATE);

  const campusReliefMesh = campusReliefGrid.toMesh({
    voxelSize: mapVox,
    edgeGridOpacity: 0.02,
    outlineColor: 0x0d091f,
    outlineOpacity: 0.44,
    roughness: 0.72,
  });
  campusReliefMesh.position.set(0, 0, 0.037);
  campusGroup.add(campusReliefMesh);

  const campusAccentGlowMesh = new THREE.Mesh(
    campusAccentGlowGrid.toBufferGeometry({ voxelSize: mapVox, aoStrength: 0 }),
    new THREE.MeshBasicMaterial({ vertexColors: true })
  );
  campusAccentGlowMesh.position.set(0, 0, 0.0375);
  campusGroup.add(campusAccentGlowMesh);

  // 四角纤巧锐利的霓虹像素护角框（品红 + 电青对角呼应，清亮锐利绝不糊团！）
  const cyanBracketMat = makeMat(0xcffafe, {
    emissive: 0x22d3ee,
    emissiveIntensity: 1.35,
  });
  const pinkBracketMat = makeMat(0xffe4e6, {
    emissive: 0xf43f5e,
    emissiveIntensity: 1.35,
  });
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bMat = sx * sy > 0 ? cyanBracketMat : pinkBracketMat;
      const cx = sx * (mapW * 0.5 + 0.024);
      const cy = sy * (mapH * 0.5 + 0.024);
      addBox(campusGroup, 0.125, 0.016, 0.022, cx - sx * 0.054, cy, 0.054, bMat, false, false, 0);
      addBox(campusGroup, 0.016, 0.108, 0.022, cx, cy - sy * 0.046, 0.054, bMat, false, false, 0);
    }
  }

  // 街巷间纤细锐利的 7mm 像素霓虹电路光轨与发光焊盘节点（精确沿街巷穿行：x = -0.162, -0.006, +0.168, +0.330；y = +0.141, +0.018, -0.132）
  const pinkTrackMat = makeMat(0xffe4e6, { emissive: 0xf43f5e, emissiveIntensity: 1.25 });
  const cyanTrackMat = makeMat(0xd6fbff, { emissive: 0x22d3ee, emissiveIntensity: 1.25 });
  // 左半区与中上部霓虹品红阶梯光轨
  addBox(campusGroup, 0.34, 0.0072, 0.013, -0.33, -0.132, 0.043, pinkTrackMat, false, false, 0);
  addBox(campusGroup, 0.0072, 0.28, 0.013, -0.162, 0.008, 0.043, pinkTrackMat, false, false, 0);
  addBox(campusGroup, 0.336, 0.0072, 0.013, 0.003, 0.141, 0.043, pinkTrackMat, false, false, 0);
  addBox(campusGroup, 0.0072, 0.165, 0.013, -0.006, 0.22, 0.043, pinkTrackMat, false, false, 0);
  addBox(campusGroup, 0.21, 0.0072, 0.013, -0.268, 0.141, 0.043, pinkTrackMat, false, false, 0);
  // 右半区与中下部赛博电青阶梯光轨
  addBox(campusGroup, 0.336, 0.0072, 0.013, 0.003, 0.018, 0.043, cyanTrackMat, false, false, 0);
  addBox(campusGroup, 0.0072, 0.45, 0.013, 0.168, 0.025, 0.043, cyanTrackMat, false, false, 0);
  addBox(campusGroup, 0.28, 0.0072, 0.013, 0.308, 0.141, 0.043, cyanTrackMat, false, false, 0);
  addBox(campusGroup, 0.34, 0.0072, 0.013, 0.335, -0.132, 0.043, cyanTrackMat, false, false, 0);
  addBox(campusGroup, 0.0072, 0.28, 0.013, 0.33, 0.008, 0.043, cyanTrackMat, false, false, 0);
  // 发光电路转角像素节点焊盘
  for (const [nx, ny, nMat] of [
    [-0.162, -0.132, pinkTrackMat],
    [-0.162, 0.141, pinkTrackMat],
    [-0.006, 0.141, pinkTrackMat],
    [0.168, 0.141, cyanTrackMat],
    [0.168, 0.018, cyanTrackMat],
    [0.168, -0.132, cyanTrackMat],
    [0.33, -0.132, cyanTrackMat],
  ] as const) {
    addBox(campusGroup, 0.017, 0.017, 0.015, nx, ny, 0.044, nMat, false, false, 0);
  }

  registerInteractive('digital-twin', campusGroup, new THREE.Vector3(0, 0.42, 0.12));

  // ============================================================================
  // 5. 暗紫胡桃书桌 + 65% RGB 机械键盘 + 紧凑小鼠标垫 + 滑移鼠标
  // ============================================================================
  const DESK_TOP_Y = 0.73;
  const DESK_THICK = 0.05;
  // 书桌沿右后墙 (z = -1.08) 紧凑摆放，右侧留出 0.31m 展现电青地脚灯带与右下白插座（1:1 复刻参考图 C！）
  // x ∈ [-1.03, +0.77] (宽 1.80m, 中心 x = -0.13), z ∈ [-1.04, -0.28] (深 0.76m, 中心 z = -0.66)
  const DESK_X0 = -1.03;
  const DESK_X1 = 0.77;
  const DESK_Z0 = -1.04;
  const DESK_Z1 = -0.28;
  const DESK_CX = (DESK_X0 + DESK_X1) * 0.5; // -0.13
  const DESK_CZ = (DESK_Z0 + DESK_Z1) * 0.5; // -0.66
  const DESK_W = DESK_X1 - DESK_X0; // 1.80
  const DESK_D = DESK_Z1 - DESK_Z0; // 0.76

  const deskTex = createDeskSurfacePixelTexture();
  disposableTexs.push(deskTex);
  const deskTopMat = makeMat(0xffffff, { map: deskTex, roughness: 0.72, metalness: 0.05 });
  const deskEdgeMat = makeMat(0x3a2c59, { roughness: 0.78 });
  const deskCabinetMat = makeMat(0x281d40, { roughness: 0.84 });
  const deskDrawerMat = makeMat(0x352754, { roughness: 0.76 });
  const deskLegMat = makeMat(0x2f234a, { roughness: 0.74, metalness: 0.14 });
  const deskLegTrimMat = makeMat(0x4e3c78, { roughness: 0.68 });

  // 桌面板（顶面细腻倒角像素纹理 + 侧边深紫封边）
  const deskSlabMesh = addBox(
    roomRoot,
    DESK_W,
    DESK_THICK,
    DESK_D,
    DESK_CX,
    DESK_TOP_Y - DESK_THICK * 0.5,
    DESK_CZ,
    [deskEdgeMat, deskEdgeMat, deskTopMat, deskEdgeMat, deskEdgeMat, deskEdgeMat] as unknown as THREE.Material
  );

  // 书桌后下方深紫理线挡板（塑造参考图 C 桌底深邃暗部层次，衬托主角双腿与红白球鞋清晰剪影）
  addBox(roomRoot, 1.24, 0.34, 0.022, 0.04, 0.51, -1.01, deskCabinetMat);

  // 左侧双层宽抽屉柜 (x ∈ [-0.99, -0.58], z ∈ [-0.99, -0.32], y ∈ [0, 0.68])
  addBox(
    roomRoot,
    0.41,
    DESK_TOP_Y - DESK_THICK,
    0.67,
    -0.785,
    (DESK_TOP_Y - DESK_THICK) * 0.5,
    -0.655,
    deskCabinetMat
  );
  // 抽屉深邃黑紫内凹缝衬底 + 双层抽屉面板与立体把手
  addBox(roomRoot, 0.376, 0.54, 0.012, -0.785, 0.34, -0.318, makeMat(0x110b22), false, false, 0);
  for (const dy of [0.2, 0.48]) {
    addBox(roomRoot, 0.354, 0.23, 0.024, -0.785, dy, -0.312, deskDrawerMat);
    addBox(roomRoot, 0.115, 0.022, 0.03, -0.785, dy + 0.02, -0.298, makeMat(0x745ea3));
  }

  // 右侧利落双方形桌腿与高光棱边（复刻参考图 C 右侧双桌腿！）
  for (const lz of [-0.35, -0.97]) {
    addBox(
      roomRoot,
      0.066,
      DESK_TOP_Y - DESK_THICK,
      0.066,
      0.685,
      (DESK_TOP_Y - DESK_THICK) * 0.5,
      lz,
      deskLegMat
    );
    addBox(
      roomRoot,
      0.015,
      DESK_TOP_Y - DESK_THICK,
      0.015,
      0.714,
      (DESK_TOP_Y - DESK_THICK) * 0.5,
      lz + 0.029,
      deskLegTrimMat,
      false,
      false,
      0
    );
    addPixelContactShadow(roomRoot, 0, 0.064, 0.064, 0.685, 0.001, lz, 0.45);
  }
  addBox(roomRoot, 0.046, 0.044, 0.6, 0.685, 0.655, -0.66, deskCabinetMat);

  // 5B. 65% RGB 机械键盘 (x = -0.15, z = -0.475, 键帽顶高 KB_TOP_Y = 0.757m)
  const KB_CX = -0.15;
  const KB_CZ = -0.475;
  const KB_TOP_Y = DESK_TOP_Y + 0.027; // 0.757m

  addPixelContactShadow(roomRoot, 0.12, 0.065, 0.085, KB_CX, DESK_TOP_Y + 0.0007, KB_CZ, 0.42);

  const kbGroup = new THREE.Group();
  kbGroup.position.set(KB_CX, DESK_TOP_Y, KB_CZ);
  roomRoot.add(kbGroup);

  addBox(kbGroup, 0.346, 0.017, 0.138, 0, 0.0085, 0, makeMat(0x1b142b, { roughness: 0.68 }));
  addBox(kbGroup, 0.354, 0.008, 0.146, 0, 0.004, 0, makeMat(0x32264f, { roughness: 0.72 }));

  const kbVox = 0.0059;
  const kbKeysGrid = new VoxelGrid();
  const rowKeyColors = [0x38bdf8, 0x3f3466, 0x4b3d75, 0xa855f7, 0x34d399];
  const underGlowColors = [0x22d3ee, 0xf43f5e, 0xa855f7, 0x34d399];
  for (let row = 0; row < 5; row++) {
    const kz = -9 + row * 4;
    for (let col = 0; col < 14; col++) {
      const kx = -27 + col * 4;
      if (row === 4 && col >= 4 && col <= 9) {
        if (col === 4) {
          kbKeysGrid.box(kx, 0, kz, kx + 22, 1, kz + 2, (_x, y) =>
            y === 0 ? 0x22d3ee : 0x45386e
          );
        }
        continue;
      }
      const isEsc = row === 0 && col === 0;
      const isEnter = row === 2 && col === 13;
      const isOrange = row === 3 && col === 12;
      const topHex = isEsc
        ? 0xf43f5e
        : isEnter
        ? 0x22d3ee
        : isOrange
        ? 0xfb923c
        : (col + row) % 4 === 0
        ? 0x524282
        : rowKeyColors[row];
      const glowHex = underGlowColors[(row + col) % underGlowColors.length];
      kbKeysGrid.box(kx, 0, kz, kx + 2, 1, kz + 2, (_x, y) => (y === 0 ? glowHex : topHex));
    }
  }
  const kbKeysMesh = kbKeysGrid.toMesh({
    voxelSize: kbVox,
    edgeGridOpacity: 0,
    emissive: 0x6d28d9,
    emissiveIntensity: 0.36,
    castShadow: false,
  });
  kbKeysMesh.position.set(0, 0.016, 0);
  const kbKeysMat = kbKeysMesh.material as THREE.MeshStandardMaterial;
  kbGroup.add(kbKeysMesh);

  // 5C. 紧凑小尺寸鼠标垫 (`PAD_TOP_Y = 0.735m`, 0.225m × 0.195m，紧凑贴合键盘右侧！)
  const PAD_CX = 0.175;
  const PAD_CZ = -0.465;
  const PAD_H = 0.005;
  const PAD_TOP_Y = DESK_TOP_Y + PAD_H; // 0.735m

  addBox(
    roomRoot,
    0.226,
    PAD_H,
    0.196,
    PAD_CX,
    DESK_TOP_Y + PAD_H * 0.5,
    PAD_CZ,
    makeMat(0x4a3770, { roughness: 0.85 })
  );
  addBox(
    roomRoot,
    0.212,
    PAD_H + 0.0006,
    0.182,
    PAD_CX,
    DESK_TOP_Y + PAD_H * 0.5,
    PAD_CZ,
    makeMat(0x161026, { roughness: 0.9 }),
    false,
    true,
    0
  );
  addBox(
    roomRoot,
    0.016,
    0.001,
    0.012,
    PAD_CX + 0.076,
    PAD_TOP_Y + 0.0005,
    PAD_CZ + 0.066,
    makeMat(0xf43f5e, { emissive: 0xf43f5e, emissiveIntensity: 0.7 }),
    false,
    false,
    0
  );

  // 桌面蜿蜒鼠标黑线（从鼠标垫后缘弯曲连向显示器底座后方，1:1 复刻参考图 C！）
  const deskCableGrid = new VoxelGrid();
  const dcVox = 0.008;
  deskCableGrid.taperedCurve3D(22, 0, -69, 31, 0, -85, 3, 0, -104, 0.55, 0.55, 0x120c21);
  deskCableGrid.line3D(-19, 0, -68, -11, 0, -102, 0.55, 0x120c21);
  const deskCableMesh = deskCableGrid.toMesh({
    voxelSize: dcVox,
    edgeGridOpacity: 0,
    castShadow: false,
  });
  deskCableMesh.position.set(0, DESK_TOP_Y + 0.002, 0);
  roomRoot.add(deskCableMesh);

  // 5D. 人体工学像素游戏鼠标 (`MOUSE_TOP_Y = 0.762m`, 前按键面 `0.755m`)
  const MOUSE_BASE_X = 0.175;
  const MOUSE_BASE_Z = -0.465;
  const MOUSE_TOP_Y = PAD_TOP_Y + 0.027; // 0.762m
  const MOUSE_BTN_TOP_Y = PAD_TOP_Y + 0.02; // 0.755m

  const mouseGroup = new THREE.Group();
  mouseGroup.position.set(MOUSE_BASE_X, PAD_TOP_Y, MOUSE_BASE_Z);
  roomRoot.add(mouseGroup);

  const mouseShellMat = makeMat(0x2a2145, { roughness: 0.55 });
  const mouseBaseMat = makeMat(0x130e21, { roughness: 0.8 });
  addBox(mouseGroup, 0.056, 0.01, 0.094, 0, 0.005, 0, mouseBaseMat);
  addBox(mouseGroup, 0.054, 0.017, 0.054, 0, 0.0185, 0.013, mouseShellMat);
  addBox(mouseGroup, 0.024, 0.01, 0.036, -0.0135, 0.015, -0.028, mouseShellMat);
  addBox(mouseGroup, 0.024, 0.01, 0.036, 0.0135, 0.015, -0.028, mouseShellMat);
  addBox(
    mouseGroup,
    0.007,
    0.008,
    0.018,
    0,
    0.0185,
    -0.027,
    makeMat(0x38bdf8, { emissive: 0x22d3ee, emissiveIntensity: 1.25 }),
    false,
    false
  );

  // ============================================================================
  // 6. 桌面四大立体像素作品（紧凑陈列，严格复刻参考图 C 布局与高对比像素细节！）
  // ============================================================================

  // ---------- 作品 ①：《破界匹克球 · PADDLE SHIFT 3D》（桌面中央超窄框宽屏显示器） ----------
  const pickleballGroup = new THREE.Group();
  pickleballGroup.position.set(-0.05, DESK_TOP_Y, -0.84);
  roomRoot.add(pickleballGroup);
  addPixelContactShadow(roomRoot, 0.08, 0.075, 0.095, -0.05, DESK_TOP_Y + 0.0007, -0.82, 0.46);

  const monBezelMat = makeMat(0x211936, { roughness: 0.64 });
  const monStandMat = makeMat(0x342852, { roughness: 0.68, metalness: 0.14 });
  const monTrimMat = makeMat(0x5b4887, { roughness: 0.62 });

  addBox(pickleballGroup, 0.25, 0.016, 0.155, 0, 0.008, 0.02, monStandMat);
  addBox(pickleballGroup, 0.23, 0.006, 0.135, 0, 0.018, 0.02, monTrimMat);
  addBox(pickleballGroup, 0.07, 0.185, 0.04, 0, 0.102, -0.02, monStandMat);

  const scrW = 0.85;
  const scrH = 0.5;
  const scrCY = 0.38;
  addBox(pickleballGroup, scrW, scrH, 0.04, 0, scrCY, 0.01, monBezelMat);
  addBox(pickleballGroup, scrW + 0.006, 0.012, 0.044, 0, scrCY + scrH * 0.5, 0.01, monTrimMat);
  addBox(pickleballGroup, 0.012, scrH + 0.006, 0.044, -scrW * 0.5, scrCY, 0.01, monTrimMat);
  addBox(
    pickleballGroup,
    0.014,
    0.007,
    0.006,
    scrW * 0.5 - 0.055,
    scrCY - scrH * 0.5 + 0.015,
    0.032,
    makeMat(0x4ade80, { emissive: 0x4ade80, emissiveIntensity: 1.1 }),
    false,
    false
  );

  const pickleScreenAnim = createPickleballScreenAnimator();
  disposableTexs.push(pickleScreenAnim.texture);
  const screenPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(scrW - 0.046, scrH - 0.05),
    new THREE.MeshBasicMaterial({ map: pickleScreenAnim.texture })
  );
  screenPlane.position.set(0, scrCY + 0.003, 0.0315);
  pickleballGroup.add(screenPlane);

  registerInteractive('pickleball', pickleballGroup, new THREE.Vector3(0, 0.69, 0.04));

  // ---------- 作品 ②：《REMOD V5.0 · 模块化智能遥控器》（纯正像素阶梯圆底座无杂乱竖黑线 + 实心深炭黑主控圆盘与 3×2 双列黑键！） ----------
  const remodGroup = new THREE.Group();
  remodGroup.position.set(-0.79, DESK_TOP_Y, -0.47);
  remodGroup.rotation.y = 0.76;
  roomRoot.add(remodGroup);
  addPixelContactShadow(roomRoot, 0, 0.072, 0.072, -0.79, DESK_TOP_Y + 0.0007, -0.47, 0.46);

  const remVox = 0.0064;
  // 1. 圆润纯白充电底座（去除曲面阶梯黑线框，用像素明暗色阶塑造干净利落的冷瓷白圆底座！）
  const remBaseOnlyGrid = new VoxelGrid();
  remBaseOnlyGrid.cylinderY(0, 0, 0, 4, 8.2, 8.2, (x, y, z) => {
    const r2 = x * x + z * z;
    if (y === 0 && r2 >= 54) return 0x4c5878; // 底部像素暗边锚定桌面
    if (z >= 7 && y === 2 && Math.abs(x) <= 1) return 0x38bdf8;
    if (y === 4 && r2 <= 35) return 0x1e263d; // 高对比深色底座插槽暗影环
    if (y === 4) return r2 >= 56 ? 0xd5dfef : 0xf4f7fc;
    return z < -1 || x > 3 ? 0x9aa9c4 : y <= 1 ? 0xbdcae0 : 0xedf2fa;
  });
  remodGroup.add(
    remBaseOnlyGrid.toMesh({
      voxelSize: remVox,
      edgeGridOpacity: 0,
      roughness: 0.74,
    })
  );

  // 2. 三面明暗分明的立式机身（正面受光瓷白、右侧冷灰蓝暗面，1:1 复刻参考图 C 遥控器立体体块！）
  const remBodyGrid = new VoxelGrid();
  remBodyGrid.box(-5, 4, -2, 5, 24, 2, (x, _y, z) => {
    if (Math.abs(x) === 5 && Math.abs(z) === 2) return null;
    if (z === 2) return Math.abs(x) === 4 ? 0xd2dced : 0xf4f7fc;
    if (x >= 4 || z <= -2) return 0x8d9dba;
    return 0xc2cfe3;
  });
  remBodyGrid.box(5, 13, -1, 5, 18, 1, 0x4b7a6c);
  remodGroup.add(
    remBodyGrid.toMesh({
      voxelSize: remVox,
      edgeGridOpacity: 0,
      outlineColor: 0x17132e,
      outlineOpacity: 0.34,
      roughness: 0.74,
    })
  );

  // 顶部圆润磁吸顶盖模块
  const remodTopModulePivot = new THREE.Group();
  remodGroup.add(remodTopModulePivot);
  const remTopGrid = new VoxelGrid();
  remTopGrid.box(-5, 25, -2, 5, 29, 2, (x, y, z) => {
    if (Math.abs(x) === 5 && Math.abs(z) === 2) return null;
    if (y === 29 && (Math.abs(x) === 5 || Math.abs(z) === 2)) return null;
    if (y === 29) return 0xf8fafc;
    if (x >= 4 || z <= -2) return 0x8d9dba;
    return z === 2 ? 0xf4f7fc : 0xc2cfe3;
  });
  remodTopModulePivot.add(
    remTopGrid.toMesh({
      voxelSize: remVox,
      edgeGridOpacity: 0,
      outlineColor: 0x17132e,
      outlineOpacity: 0.34,
      roughness: 0.74,
    })
  );

  // 正面高对比像素面板贴图 + 真 3D 实心深炭黑主控大圆盘与 3×2 实体深色像素按键颗粒
  const remodScreenTex = createRemodPixelScreenTexture();
  disposableTexs.push(remodScreenTex);
  const remodFace = new THREE.Mesh(
    new THREE.PlaneGeometry(8.6 * remVox, 22.0 * remVox),
    new THREE.MeshBasicMaterial({ map: remodScreenTex })
  );
  remodFace.position.set(0, 16.5 * remVox, 2.54 * remVox);
  remodGroup.add(remodFace);

  const remBtnVox = 0.0032;
  const remBtnsGrid = new VoxelGrid();
  for (let dy = -5; dy <= 5; dy++) {
    for (let dx = -5; dx <= 5; dx++) {
      const r2 = dx * dx + dy * dy;
      if (r2 <= 22) {
        remBtnsGrid.set(dx, 44 + dy, 0, r2 === 2 ? 0x3b4968 : 0x0f1426);
      }
    }
  }
  for (const [ri, by] of [
    [0, 32],
    [1, 25],
    [2, 18],
  ] as const) {
    remBtnsGrid.box(-5, by, 0, -2, by + 3, 0, ri === 0 ? 0x9f1239 : 0x111629);
    remBtnsGrid.box(2, by, 0, 5, by + 3, 0, 0x111629);
  }
  const remBtnsMesh = new THREE.Mesh(
    remBtnsGrid.toBufferGeometry({ voxelSize: remBtnVox, origin: { x: 0.5, y: 0, z: 0 }, aoStrength: 0.35 }),
    new THREE.MeshBasicMaterial({ vertexColors: true })
  );
  remBtnsMesh.position.set(0, 0, 2.56 * remVox);
  remodGroup.add(remBtnsMesh);

  registerInteractive('smart-remote', remodGroup, new THREE.Vector3(0, 0.23, 0));

  // ---------- 作品 ⑤：《白屿收藏馆 · ISLE BLANC》（桌左后暖金木艺画框） ----------
  const isleGroup = new THREE.Group();
  isleGroup.position.set(-0.61, DESK_TOP_Y, -0.83);
  isleGroup.rotation.y = 0.44;
  roomRoot.add(isleGroup);
  addPixelContactShadow(roomRoot, 0.06, 0.065, 0.055, -0.61, DESK_TOP_Y + 0.0007, -0.83, 0.44);

  const framePivot = new THREE.Group();
  framePivot.rotation.x = -0.14;
  isleGroup.add(framePivot);

  const frameOuterMat = makeMat(0xb8843b, { roughness: 0.6, metalness: 0.16 });
  const frameInnerMat = makeMat(0xdba958, { roughness: 0.54, metalness: 0.18 });
  const frameBackMat = makeMat(0x2b1e28, { roughness: 0.85 });

  const fW = 0.225;
  const fH = 0.265;
  addBox(framePivot, fW, fH, 0.022, 0, fH * 0.5, 0, frameOuterMat);
  addBox(framePivot, fW - 0.026, fH - 0.026, 0.026, 0, fH * 0.5, 0.002, frameInnerMat);
  const standLeg = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.18, 0.018), frameBackMat);
  standLeg.position.set(0, 0.09, -0.046);
  standLeg.rotation.x = 0.36;
  framePivot.add(standLeg);

  const isleAnim = createIsleBlancGalleryAnimator();
  disposableTexs.push(isleAnim.texture);
  const isleCanvasPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(fW - 0.05, fH - 0.054),
    new THREE.MeshBasicMaterial({ map: isleAnim.texture })
  );
  isleCanvasPlane.position.set(0, fH * 0.5, 0.016);
  framePivot.add(isleCanvasPlane);

  registerInteractive('ai-prompts', isleGroup, new THREE.Vector3(0, 0.33, 0));

  // ---------- 作品 ③：《E-FLOWER 息生 · 俯岚》+ 右腔茶托暖白陶瓷咖啡杯（纯净像素色阶无杂乱黑线笼！） ----------
  const flowerGroup = new THREE.Group();
  flowerGroup.position.set(0.515, DESK_TOP_Y, -0.495);
  roomRoot.add(flowerGroup);
  addPixelContactShadow(roomRoot, 0.095, 0.09, 0.09, 0.515, DESK_TOP_Y + 0.0007, -0.495, 0.48);

  const flwVox = 0.0058;
  const trayGrid = new VoxelGrid();
  // 1. 圆润黑陶双腔椭圆底座（采用像素底沿暗边与上沿高光紫圈，去除圆柱竖向黑线网！）
  trayGrid.stadiumY(0, 0, 16, 13, 0, 5, (x, y, z) => {
    const cx = Math.max(-16, Math.min(16, x));
    const r2 = (x - cx) * (x - cx) + z * z;
    if ((y === 0 || y === 5) && r2 > 144) return null;
    if (y === 0 && r2 >= 115) return 0x090612;
    if (y === 5 && r2 >= 112) return 0x5d4e87;
    return y <= 1 ? 0x130e21 : 0x28203d;
  });
  trayGrid.cylinderY(-14, 0, 4, 5, 10.2, 10.2, () => null);
  trayGrid.cylinderY(14, 0, 4, 5, 10.2, 10.2, () => null);

  // 左腔深色苔石泥土 + 右腔古铜暖棕茶席垫
  trayGrid.cylinderY(-14, 0, 4, 4, 9.2, 9.2, (x, _y, z) =>
    ((x + z) & 1) === 0 ? 0x243036 : 0x162024
  );
  trayGrid.cylinderY(14, 0, 4, 4, 9.6, 9.6, (x, _y, z) => {
    const r2 = (x - 14) * (x - 14) + z * z;
    return r2 >= 68 ? 0x5c371e : 0x9c683e;
  });

  // 2. 温润暖白陶瓷咖啡杯（去除黑色铁笼竖条纹！上提浓醇深褐咖啡液面至 y=19，等轴全景一眼清晰可见深色咖啡面！）
  trayGrid.cylinderY(14, 0, 5, 20, 7.6, 7.6, (x, y, z) => {
    if (y === 5) return 0x8f8073;
    if (y === 20) return 0xfcf8f2;
    const dx = x - 14;
    if (dx + z < -3) return 0xf7f1e8;
    if (dx - z > 4) return 0xc2b4a6;
    return 0xe6dcd1;
  });
  trayGrid.cylinderY(14, 0, 19, 20, 6.2, 6.2, () => null);
  trayGrid.cylinderY(14, 0, 19, 19, 6.1, 6.1, (x, _y, z) => {
    const d2 = (x - 14) * (x - 14) + z * z;
    return d2 >= 26 ? 0x593119 : d2 <= 4 ? 0x45220f : 0x240f05;
  });
  // 右侧立体像素杯把
  trayGrid.box(21, 16, 1, 25, 18, 3, 0xf0e7dc);
  trayGrid.box(24, 10, 1, 26, 17, 3, 0xd4c6b8);
  trayGrid.box(21, 9, 1, 25, 11, 3, 0xbdae9f);

  flowerGroup.add(
    trayGrid.toMesh({
      voxelSize: flwVox,
      edgeGridOpacity: 0.015,
      roughness: 0.74,
      metalness: 0.04,
    })
  );

  // 左腔外圈清晰锐利的赛博电青细导光环
  const ringGrid = new VoxelGrid();
  ringGrid.cylinderY(-14, 0, 5, 5, 10.4, 10.4, (x, _y, z) => {
    const r2 = (x + 14) * (x + 14) + z * z;
    return r2 >= 80 && r2 <= 106 ? 0x7dd3fc : null;
  });
  flowerGroup.add(
    ringGrid.toMesh({
      voxelSize: flwVox,
      edgeGridOpacity: 0,
      emissive: 0x22d3ee,
      emissiveIntensity: 1.32,
      castShadow: false,
    })
  );

  // 咖啡杯口柔和微蒸汽粒子
  const steamCubes: THREE.Mesh[] = [];
  const steamGeo = new THREE.BoxGeometry(0.007, 0.007, 0.007);
  const steamMat = new THREE.MeshBasicMaterial({
    color: 0xeae0d5,
    transparent: true,
    opacity: 0.32,
  });
  for (let i = 0; i < 3; i++) {
    const sc = new THREE.Mesh(steamGeo, steamMat);
    sc.position.set(14 * flwVox + (i - 1) * 0.0085, 22 * flwVox + i * 0.018, 0);
    flowerGroup.add(sc);
    steamCubes.push(sc);
  }

  // 3. 左腔喜马拉雅冰川蓝像素绿绒蒿（去除杂乱黑色线框网格！采用对称笛卡尔像素碗状花冠：深邃靛黑圆花心 + 亮冰白内光环 + 八裂天青花瓣 + 深宝蓝像素描边！）
  const flowerSwayPivot = new THREE.Group();
  flowerSwayPivot.position.set(-14 * flwVox, 5 * flwVox, 0);
  flowerGroup.add(flowerSwayPivot);

  const stemGrid = new VoxelGrid();
  stemGrid.box(-1, 0, -1, 1, 31, 1, (x, y) =>
    y > 21 ? 0x4ade80 : x === 1 ? 0x15803d : 0x22c55e
  );
  // 左侧舒展像素叶片（亮绿叶面 + 翠绿中层 + 深墨绿像素底沿）
  stemGrid.box(-6, 11, -1, -2, 13, 1, (_x, y) => (y === 11 ? 0x14532d : 0x16a34a));
  stemGrid.box(-12, 13, -2, -5, 16, 2, (_x, y) =>
    y === 16 ? 0x86efac : y === 13 ? 0x14532d : 0x22c55e
  );
  stemGrid.box(-15, 15, -1, -11, 17, 1, (_x, y) => (y === 17 ? 0xbbf7d0 : 0x4ade80));
  // 右侧舒展像素叶片
  stemGrid.box(2, 13, -1, 6, 15, 1, (_x, y) => (y === 13 ? 0x14532d : 0x16a34a));
  stemGrid.box(5, 15, -2, 12, 18, 2, (_x, y) =>
    y === 18 ? 0x86efac : y === 15 ? 0x14532d : 0x22c55e
  );
  stemGrid.box(11, 17, -1, 15, 19, 1, (_x, y) => (y === 19 ? 0xbbf7d0 : 0x4ade80));
  flowerSwayPivot.add(
    stemGrid.toMesh({
      voxelSize: flwVox,
      edgeGridOpacity: 0.015,
      roughness: 0.74,
    })
  );

  const blossomPivot = new THREE.Group();
  blossomPivot.position.set(0, 32 * flwVox, 0);
  blossomPivot.rotation.order = 'YXZ';
  blossomPivot.rotation.y = Math.PI * 0.25;
  blossomPivot.rotation.x = 0.56;
  flowerSwayPivot.add(blossomPivot);

  const petalsGrid = new VoxelGrid();
  // 直接在对称整数网格 [-13..13]^2 上精密雕刻八瓣分明、零锯齿孔洞的像素碗状花冠！
  for (let vz = -13; vz <= 13; vz++) {
    for (let vx = -13; vx <= 13; vx++) {
      const r = Math.hypot(vx, vz);
      if (r < 4.0) continue; // 中央留给深邃暗夜靛黑圆花心
      const theta = Math.atan2(vz, vx);
      // 8 片清晰对称圆润像素花瓣裂口曲线 (maxR ∈ [10.3, 12.8])
      const lobe = 0.5 + 0.5 * Math.cos(theta * 8);
      const maxR = 10.3 + lobe * 2.4;
      if (r > maxR) continue;

      const normR = (r - 4.0) / Math.max(1, maxR - 4.0);
      const cupY = Math.round(normR * normR * 3.4);
      const distToEdge = maxR - r;

      let col: number;
      if (distToEdge <= 1.05) {
        col = 0x075985; // 最外圈 1 体素深宝蓝像素描边，清晰界定每片花瓣轮廓！
      } else if (r <= 6.3) {
        col = 0xe0f7ff; // 紧贴深色花心外围的晶莹亮冰白高光内环（1:1 复刻参考图 C 花朵发光内圈！）
      } else if (r <= 8.4) {
        col = 0x7dd3fc; // 清亮冰川浅青过渡层
      } else {
        col = lobe > 0.55 ? 0x29b6f6 : 0x0284c7; // 饱满天青蓝花瓣主体与瓣间立体折痕暗调
      }
      petalsGrid.box(vx, cupY, vz, vx, cupY + 1, vz, col);
    }
  }
  blossomPivot.add(
    petalsGrid.toMesh({
      voxelSize: flwVox,
      edgeGridOpacity: 0.015,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.22,
      roughness: 0.6,
      castShadow: false,
    })
  );

  // 高对比深邃暗夜靛黑圆花心（纯净深色圆核，与外圈亮冰白花环形成强烈像素对比！）
  const stamenGrid = new VoxelGrid();
  stamenGrid.cylinderY(0, 0, 0, 2, 4.3, 4.3, (x, y, z) => {
    const r2 = x * x + z * z;
    if (y === 2 && x === 0 && z === 0) return 0x38bdf8; // 仅保留单颗 1px 微蕊星点，绝不破坏深色圆心
    if (y === 2 && r2 >= 12) return 0x172554;
    return 0x060a18;
  });
  const stamenMesh = stamenGrid.toMesh({
    voxelSize: flwVox,
    edgeGridOpacity: 0,
    emissive: 0x0284c7,
    emissiveIntensity: 0.08,
    castShadow: false,
  });
  const stamenMat = stamenMesh.material as THREE.MeshStandardMaterial;
  blossomPivot.add(stamenMesh);

  registerInteractive('electronic-flower', flowerGroup, new THREE.Vector3(-0.03, 0.34, 0));

  // ============================================================================
  // 7. 精细体素红卫衣日漫刺发少年 + 桶形电竞转椅 + 1:1 人体比例自然垂肘饱满袖管（全状态 0.000mm 零穿模）！
  // ============================================================================
  const creatorRoot = new THREE.Group();
  // 紧凑贴合桌沿自然入座（书桌前沿 DESK_Z1 = -0.28；肩肘腕呈 1:1 自然垂落 ~106° 弯肘人体工学比例！）
  creatorRoot.position.set(-0.04, 0, -0.085);
  roomRoot.add(creatorRoot);

  const chairDarkMat = makeMat(0x2e244a, { roughness: 0.76 });
  const chairMidMat = makeMat(0x413466, { roughness: 0.72 });
  const chairTrimMat = makeMat(0x6c57a3, { roughness: 0.64 });
  const chairMetalMat = makeMat(0x1b142e, { roughness: 0.62, metalness: 0.25 });

  // 7A. 五星滑轮底座
  const chairBaseGroup = new THREE.Group();
  creatorRoot.add(chairBaseGroup);
  addPixelContactShadow(chairBaseGroup, 0, 0.25, 0.25, 0, 0.0012, 0, 0.52);

  const gasCylinder = new THREE.Mesh(
    new THREE.CylinderGeometry(0.03, 0.036, 0.33, 8),
    chairMetalMat
  );
  gasCylinder.position.set(0, 0.225, 0);
  chairBaseGroup.add(gasCylinder);

  for (let i = 0; i < 5; i++) {
    const ang = (i / 5) * Math.PI * 2 + 0.32;
    const legPivot = new THREE.Group();
    legPivot.rotation.y = ang;
    chairBaseGroup.add(legPivot);

    const legBarGeo = new THREE.BoxGeometry(0.042, 0.032, 0.23);
    const legBar = new THREE.Mesh(legBarGeo, chairMidMat);
    legBar.position.set(0, 0.072, 0.105);
    legBar.rotation.x = 0.13;
    legBar.castShadow = true;
    const legEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(legBarGeo, 35),
      new THREE.LineBasicMaterial({ color: 0x100a20, transparent: true, opacity: 0.78 })
    );
    legEdges.raycast = () => {};
    legBar.add(legEdges);
    legPivot.add(legBar);

    addBox(legPivot, 0.024, 0.008, 0.19, 0, 0.09, 0.105, chairTrimMat, false, false);
    addBox(legPivot, 0.046, 0.046, 0.046, 0, 0.024, 0.205, chairMetalMat);
  }

  // 7B. 可向敞开房间侧顺滑旋转并自动后滑避让桌沿的电竞桶椅 + 少年躯干 (`chairSwivelPivot`)
  const chairSwivelPivot = new THREE.Group();
  creatorRoot.add(chairSwivelPivot);

  // 电竞椅坐垫与包裹侧翼 (y = 0.41 .. 0.48m)
  addBox(chairSwivelPivot, 0.37, 0.058, 0.35, 0, 0.44, 0.01, chairDarkMat);
  addBox(chairSwivelPivot, 0.048, 0.082, 0.34, -0.185, 0.46, 0.01, chairMidMat);
  addBox(chairSwivelPivot, 0.048, 0.082, 0.34, 0.185, 0.46, 0.01, chairMidMat);

  // T 字形扶手（顶高 y = 0.662m < 书桌底面 0.680m，双重物理防撞保证！）
  const chairArmrests: THREE.Object3D[] = [];
  for (const sx of [-0.208, 0.208]) {
    const armUnit = new THREE.Group();
    addBox(armUnit, 0.03, 0.2, 0.042, sx, 0.55, 0.02, chairMetalMat);
    addBox(armUnit, 0.056, 0.026, 0.17, sx, 0.649, 0.0, chairTrimMat);
    chairSwivelPivot.add(armUnit);
    chairArmrests.push(armUnit);
  }

  // 标志性双镂空桶形电竞椅背（严格复刻参考图 C 椅背高度比例：顶高止于肩胛/红帽兜中段 y ≈ 0.89m，绝不吞没红连帽与少年头部！）
  const backrestPivot = new THREE.Group();
  backrestPivot.position.set(0, 0.45, 0.168);
  backrestPivot.rotation.x = -0.05;
  chairSwivelPivot.add(backrestPivot);

  addBox(backrestPivot, 0.33, 0.25, 0.052, 0, 0.125, 0, chairDarkMat);
  // 双竖直赛车安全带镂空孔层 (y_rel: 0.25 .. 0.33)
  addBox(backrestPivot, 0.092, 0.08, 0.052, -0.119, 0.29, 0, chairDarkMat);
  addBox(backrestPivot, 0.062, 0.08, 0.052, 0, 0.29, 0, chairDarkMat);
  addBox(backrestPivot, 0.092, 0.08, 0.052, 0.119, 0.29, 0, chairDarkMat);
  // 收窄梯形顶枕与高光紫棱边 (y_rel: 0.33 .. 0.44 => 世界顶高 0.89m)
  addBox(backrestPivot, 0.27, 0.072, 0.052, 0, 0.366, 0, chairDarkMat);
  addBox(backrestPivot, 0.2, 0.036, 0.048, 0, 0.42, 0, chairMidMat);
  addBox(backrestPivot, 0.19, 0.012, 0.05, 0, 0.442, 0, chairTrimMat, false, false);
  // 两侧包裹斜护翼
  addBox(backrestPivot, 0.044, 0.35, 0.068, -0.17, 0.19, -0.015, chairMidMat);
  addBox(backrestPivot, 0.044, 0.35, 0.068, 0.17, 0.19, -0.015, chairMidMat);
  addBox(backrestPivot, 0.016, 0.35, 0.072, -0.19, 0.19, -0.015, chairTrimMat);
  addBox(backrestPivot, 0.016, 0.35, 0.072, 0.19, 0.19, -0.015, chairTrimMat);

  // 7C. 少年双腿（深靛牛仔裤）与红白拼色板鞋
  const jeansMat = makeMat(0x1f2d47, { roughness: 0.84 });
  const jeansCuffMat = makeMat(0x32466b, { roughness: 0.8 });
  const shoeRedMat = makeMat(0xc42b3b, { roughness: 0.76 });
  const shoeWhiteMat = makeMat(0xedf2f7, { roughness: 0.74 });

  for (const lx of [-0.085, 0.085]) {
    addBox(chairSwivelPivot, 0.102, 0.092, 0.26, lx, 0.505, -0.085, jeansMat);
    addBox(chairSwivelPivot, 0.094, 0.33, 0.098, lx, 0.285, -0.19, jeansMat);
    addBox(chairSwivelPivot, 0.1, 0.03, 0.104, lx, 0.122, -0.19, jeansCuffMat);
    addBox(chairSwivelPivot, 0.104, 0.026, 0.18, lx, 0.053, -0.222, shoeWhiteMat);
    addBox(chairSwivelPivot, 0.098, 0.05, 0.138, lx, 0.09, -0.208, shoeRedMat);
    addBox(chairSwivelPivot, 0.094, 0.032, 0.048, lx, 0.08, -0.286, shoeWhiteMat);
  }

  // 7D. 精细体素绯红连帽卫衣躯干 + 饱满垂坠连帽（去除细碎线框铁丝网，用四阶像素明暗色带塑造干净饱满卫衣体块，且与椅背预留 3cm 净空零穿模！）
  const torsoGroup = new THREE.Group();
  torsoGroup.position.set(0, 0.462, -0.026);
  torsoGroup.rotation.x = -0.04;
  chairSwivelPivot.add(torsoGroup);

  const torsoVox = 0.0116;
  const torsoGrid = new VoxelGrid();
  // 圆角收腰挺拔少年卫衣躯干 (y: 0..39 => 0.45m, 肩顶 y ≈ 0.915m)
  torsoGrid.box(-12, 0, -7, 12, 38, 6, (x, y, z) => {
    const ax = Math.abs(x);
    if (ax === 12 && (z <= -6 || z >= 5)) return null;
    if (ax >= 11 && (z === -7 || z === 6)) return null;
    if (y >= 35 && ax >= 11) return null;
    if (y >= 37 && (ax >= 10 || z <= -6 || z >= 5)) return null;
    if (y <= 3) return (x + y) % 2 === 0 ? 0x8c1726 : 0xa81f31;
    // 正面 (-Z 侧) 领口内搭白 T 恤、抽绳与袋鼠兜
    if (z === -7) {
      if (y >= 30 && ax <= Math.max(1, Math.floor((y - 29) * 0.72))) {
        return y === 30 ? 0xcfd6e2 : 0xf4f7fb;
      }
      if ((ax === 3 && y >= 22 && y <= 31) || (ax === 4 && y === 32)) {
        return 0xf5ebe0;
      }
      if (y >= 5 && y <= 15 && ax <= 7) {
        return y === 15 || ax === 7 ? 0xa31d2e : 0xc92a3d;
      }
    }
    if (y >= 32) return 0xf25567; // 肩背受光珊瑚红高光带
    if (ax >= 10 || (z === 6 && (y === 11 || y === 21) && ax <= 8)) return 0xa81e30; // 侧腰与背褶暗部
    return 0xdc3548;
  });

  // 背后精雕立体垂坠连帽（完整悬浮露在椅背顶枕上方与前方 z <= 11，100% 零穿入椅背，1:1 复刻参考图 C 背后蓬松红帽兜！）
  torsoGrid.box(-10, 27, 5, 10, 40, 11, (x, y, z) => {
    const ax = Math.abs(x);
    if (z >= 10 && (ax >= 8 || y <= 29 || y >= 39)) return null;
    if (z === 11 && (ax >= 6 || y <= 31 || y >= 37)) return null;
    if (ax === 10 && (z >= 9 || y <= 29)) return null;
    if (y === 40 && (ax >= 8 || z >= 9)) return null;
    if (y >= 37 && z >= 6 && z <= 9 && ax <= 6) return 0x8f1828; // 帽窝深红阴影
    if (y >= 36) return 0xf55d6e; // 帽沿明亮受光高光边
    if (y <= 30) return 0xa61d2f; // 帽底立体折影
    return 0xe23b4e;
  });

  torsoGroup.add(
    torsoGrid.toMesh({
      voxelSize: torsoVox,
      origin: { x: 0, y: 0, z: 0 },
      edgeGridOpacity: 0.018,
      roughness: 0.78,
    })
  );

  // 7E. 挺拔少年体素颈部 + 标志性白色圆领内搭领圈 + 层次分明日漫楔形炭黑刺发 (`headPivot`, y = 0.922m)
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.922, -0.036);
  chairSwivelPivot.add(headPivot);

  const skinMat = makeMat(0xf7cba8, {
    roughness: 0.72,
    emissive: 0x3d1c12,
    emissiveIntensity: 0.18,
  });
  const fingerSkinMat = makeMat(0xf0be99, {
    roughness: 0.74,
    emissive: 0x381910,
    emissiveIntensity: 0.16,
  });

  const headVox = 0.0074;
  const faceSculptGrid = new VoxelGrid();
  // 1. 圆润体素脖颈 + 环绕颈根的清爽冷白内搭圆领边（告别生硬黑框方盒脖子，1:1 复刻参考图 C 红帽兜上方的白领口细节！）
  faceSculptGrid.cylinderY(0, 0, -3, -1, 7.2, 6.8, (_x, y, z) =>
    y === -3 || z >= 4 ? 0xcbd5e1 : 0xf4f7fc
  );
  faceSculptGrid.cylinderY(0, -0.5, 0, 4, 5.4, 5.2, (_x, y) =>
    y <= 1 ? 0xdfa882 : 0xedb995
  );

  // 2. 圆润温暖少年面庞（仅雕刻裸露前脸、下颌与耳周，发帽内部不填肤色体素）
  faceSculptGrid.box(-12, 4, -12, 12, 24, 6, (x, y, z) => {
    const ax = Math.abs(x);
    const az = Math.abs(z);
    if (z >= 2 && y >= 11) return null;
    if (z >= -3 && y >= 16) return null;
    if (y >= 22 && z >= -9) return null;
    if (y <= 6 && ax >= 11) return null;
    if (y <= 4 && (ax >= 9 || az >= 10)) return null;
    if (ax + az >= 21) return null;
    return y <= 5 || ax >= 11 ? 0xe8b590 : 0xfad3b4;
  });

  // 精致小巧少年耳朵（等轴右后视角清晰可见）
  for (const ex of [-13, 13]) {
    faceSculptGrid.box(ex, 11, -2, ex, 15, 0, 0xf6c7a3);
    faceSculptGrid.set(ex, 13, -1, 0xdca27c);
  }

  // 正面 (-Z 侧, z = -12) 清爽日漫少年五官
  faceSculptGrid.stampAsciiZ(
    -10,
    6,
    -12,
    -12,
    [
      '..BBBB.........BBBB..',
      '.....................',
      '..EWE...........EWE..',
      '..EEE...........EEE..',
      '..III...........III..',
      '..........N..........',
      '.CC...............CC.',
      '......M.......M......',
      '.......MMMMMMM.......',
    ],
    {
      B: 0x1c1926,
      E: 0x12101c,
      I: 0x362845,
      W: 0xffffff,
      N: 0xe3aa86,
      C: 0xf7b29e,
      M: 0xb54842,
    }
  );

  headPivot.add(
    faceSculptGrid.toMesh({
      voxelSize: headVox,
      edgeGridOpacity: 0.01,
      roughness: 0.76,
      emissive: 0x452014,
      emissiveIntensity: 0.22,
    })
  );

  // 独立纯粹鸦羽炭黑日漫层叠楔形刺发网格 (`hairSculptGrid`)
  // 关键升级：去除偏蓝发顶大色块！采用纯正中性鸦羽炭黑主体 + 纤细冷银灰顶棱高光，并控制头冠比例浑圆利落，1:1 复刻参考图 C 日漫少年刺发剪影！
  const hairSculptGrid = new VoxelGrid();
  const HAIR_DEEP = 0x0b0b10;
  const HAIR_DARK = 0x16161f;
  const HAIR_MID = 0x242530;
  const HAIR_HIGHLIGHT = 0x3a3d4d;

  // 1. 紧凑圆润的炭黑发帽基底（严丝合缝包覆耳上与后脑）
  hairSculptGrid.ellipsoid(0, 20.0, 1.2, 13.8, 9.6, 14.0, (x, y, z) => {
    const ax = Math.abs(x);
    if (z <= -6 && y <= 19 && ax <= 12) return null;
    if (y <= 15 && z <= 1 && ax <= 13) return null;
    if (ax >= 13 && y <= 16 && z <= 2) return null;
    if (y <= 7 && z <= 6) return null;
    if (z <= -12 && y <= 21) return null;
    if (y >= 27) return HAIR_MID;
    return y <= 11 ? HAIR_DEEP : HAIR_DARK;
  });

  // 耳前清爽尖鬓角与耳上包覆层
  for (const sx of [-12, 12]) {
    hairSculptGrid.box(sx, 15, -7, sx, 20, 3, HAIR_DARK);
    hairSculptGrid.box(sx, 12, -5, sx, 14, -3, HAIR_DARK);
  }
  for (const sx2 of [-13, 13]) {
    hairSculptGrid.box(sx2, 16, -3, sx2, 21, 4, HAIR_DARK);
  }

  // 2. 前额饱满连贯的 M 型斜分三角形碎刘海
  hairSculptGrid.box(-11, 20, -13, 11, 24, -10, (x, y) => {
    if (Math.abs(x) === 11 && y >= 23) return null;
    return y >= 23 ? HAIR_MID : HAIR_DARK;
  });
  const fringeTriangles: readonly [number, number, number][] = [
    [-10, 14, 2.8],
    [-6, 13, 3.0],
    [-2, 13, 2.8],
    [2, 15, 2.6],
    [6, 13, 3.0],
    [10, 14, 2.8],
  ];
  for (const [cx, tipY, halfBase] of fringeTriangles) {
    for (let y = tipY; y <= 20; y++) {
      const t = (y - tipY) / Math.max(1, 20 - tipY);
      const span = Math.floor(t * halfBase);
      for (let dx = -span; dx <= span; dx++) {
        const vx = cx + dx;
        if (Math.abs(vx) <= 11) {
          hairSculptGrid.box(vx, y, -13, vx, y, -12, y >= 19 ? HAIR_MID : HAIR_DARK);
        }
      }
    }
  }

  // 3. 24 簇宽根锐尖、浑圆均衡的日漫少年层叠刺发簇
  const animeSpikes: readonly [
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number
  ][] = [
    // 头顶均衡外翘主刺峰（高度紧凑克制 y <= 33，浑圆不拔高）
    [-3, 24, 0, -6.5, 29.5, -0.5, -10.5, 32.5, -1, 4.2],
    [2, 25, 1, 5.5, 30.5, 1, 9.5, 33.5, 0.5, 4.3],
    [0, 25, 4, 0.5, 30.5, 7, 1, 33, 10, 4.1],
    [-1, 25, -3, -2, 29.5, -6.5, -3, 31.5, -9.5, 3.8],
    [6, 23.5, -3, 10.5, 28, -4.5, 15, 30, -5.5, 3.8],
    [-6, 23.5, -3, -10.5, 28, -4.5, -15, 30, -5.5, 3.8],

    // 右侧四层阶梯外翘利落尖刺
    [8.5, 22.5, 0, 14.5, 26.5, 0, 19, 28, -0.5, 4.0],
    [9.5, 19.5, 2.5, 15, 21.5, 3.5, 19, 22.5, 4.5, 3.8],
    [9.5, 16, 4.5, 14.5, 17, 6.5, 18, 17.5, 8.5, 3.4],
    [8.5, 12.5, 6, 12.5, 12.5, 8.5, 15.5, 12, 10.5, 2.9],

    // 左侧对称四层外翘尖刺
    [-8.5, 22.5, 0.5, -14.5, 26.5, 1, -19, 28, 1, 4.0],
    [-9.5, 19.5, 2.5, -15, 21.5, 4, -19, 22.5, 5, 3.8],
    [-9.5, 16, 4.5, -14.5, 17, 7, -18, 17.5, 9, 3.4],
    [-8.5, 12.5, 6, -12.5, 12.5, 8.5, -15.5, 12, 10.5, 2.9],

    // 后脑饱满叠瓦放射飞刺簇
    [-5, 22.5, 6, -8.5, 27, 11.5, -11.5, 29, 15.5, 4.2],
    [5, 22.5, 6, 8.5, 27, 11.5, 11.5, 29, 15.5, 4.2],
    [0, 22.5, 7, 0, 27, 13, 0, 29, 17, 4.2],
    [-6, 18, 8.5, -9.5, 19.5, 14, -12.5, 20, 18, 3.8],
    [6, 18, 8.5, 9.5, 19.5, 14, 12.5, 20, 18, 3.8],
    [0, 18, 9.5, 0, 19.5, 15, 0, 20, 18.5, 3.9],

    // 后颈利落收尾碎尖刺
    [-6, 12, 9.5, -8, 10, 13.5, -9.5, 8.5, 16, 3.0],
    [-2, 11.5, 10.5, -2.5, 9, 14.5, -3, 7.5, 17, 3.0],
    [2, 11.5, 10.5, 2.5, 9, 14.5, 3, 7.5, 17, 3.0],
    [6, 12, 9.5, 8, 10, 13.5, 9.5, 8.5, 16, 3.0],
  ];

  for (const [x0, y0, z0, cx, cy, cz, x1, y1, z1, rStart] of animeSpikes) {
    hairSculptGrid.taperedCurve3D(
      x0,
      y0,
      z0,
      cx,
      cy,
      cz,
      x1,
      y1,
      z1,
      rStart,
      0.34,
      (_vx, vy, vz) => {
        if (vy >= 28 && vz <= 8) return HAIR_HIGHLIGHT;
        if (vy >= 23 && vz <= 11) return HAIR_MID;
        if (vy <= 12) return HAIR_DEEP;
        return HAIR_DARK;
      }
    );
  }

  headPivot.add(
    hairSculptGrid.toMesh({
      voxelSize: headVox,
      edgeGridOpacity: 0.012,
      aoStrength: 1.15,
      roughness: 0.86,
    })
  );

  // ============================================================================
  // 7F. 1:1 真实人体比例自然垂落弯肘 (~106°) 饱满卫衣双臂 + 敲键左手 + 握鼠右手（零线框杂纹 & 全状态 0.000mm 零穿模）
  // ============================================================================
  const UPPER_ARM_BASE_LEN = 0.192;
  const FOREARM_BASE_LEN = 0.195;

  const buildVoxelUpperSleeve = (): THREE.Group => {
    const g = new THREE.Group();
    const grid = new VoxelGrid();
    const vox = UPPER_ARM_BASE_LEN / 22; // ~0.0087m 细腻像素袖管
    for (let y = -11; y <= 10; y++) {
      const t = (y + 11) / 21;
      const bulge = Math.sin(t * Math.PI) * 0.35;
      const rx = 4.4 - t * 0.55 + bulge;
      const rz = 4.3 - t * 0.5 + bulge;
      for (let z = -5; z <= 5; z++) {
        for (let x = -5; x <= 5; x++) {
          if ((x / rx) * (x / rx) + (z / rz) * (z / rz) <= 1.03) {
            const isFold = y === 3 || y === 7;
            const col =
              z <= -3
                ? 0x871625
                : isFold
                ? 0xad1f31
                : z >= 2
                ? 0xf4586a
                : z <= -2
                ? 0xb02032
                : 0xdc3548;
            grid.set(x, y, z, col);
          }
        }
      }
    }
    const mesh = grid.toMesh({
      voxelSize: vox,
      origin: { x: 0.5, y: 0, z: 0.5 },
      edgeGridOpacity: 0.016,
      roughness: 0.78,
    });
    g.add(mesh);
    return g;
  };

  const buildVoxelForearmSleeve = (): THREE.Group => {
    const g = new THREE.Group();
    const grid = new VoxelGrid();
    const vox = FOREARM_BASE_LEN / 24; // ~0.008125m 细腻像素小臂袖管
    // 关键几何修正：肘端 (t = 0) 严格保持以 z = 0 为圆心的对称截面，使工作态与转身竖向挥手态肘部均 100% 同心无缝衔接无错位；中前段向 +Z 饱满上拱蓬松，底缘严格限制在 >= -1.7 体素防穿模！
    for (let y = -12; y <= 11; y++) {
      const t = (y + 12) / 23;
      const isCuff = y >= 9;
      const blendAsym = Math.min(1, t * 2.2);
      const archLift = Math.sin(t * Math.PI) * 0.75;
      const halfW = isCuff ? 2.7 : 3.9 - t * 0.65 + archLift * 0.25;
      const topZ = isCuff
        ? 2.4
        : 3.5 * (1 - blendAsym) + (4.5 - t * 1.1 + archLift * 0.5) * blendAsym;
      const botZ = isCuff ? -1.45 : -1.7 + t * 0.2;

      for (let z = -2; z <= 5; z++) {
        if (z < botZ || z > topZ) continue;
        const zCenter = (topZ + botZ) * 0.5;
        const zHalf = Math.max(0.85, (topZ - botZ) * 0.5);
        const nz = (z - zCenter) / zHalf;
        for (let x = -5; x <= 5; x++) {
          const nx = x / halfW;
          if (nx * nx + nz * nz <= 1.04) {
            let col = 0xdc3548;
            if (isCuff) {
              col = (x + y) % 2 === 0 ? 0x8c1726 : 0xad2133;
            } else if (z <= -1 && nz < -0.55) {
              col = 0x871625; // 底缘像素深暗边，赋予清晰轮廓且零杂乱黑线网
            } else if (y === -6 || y === 0 || y === 6) {
              col = z >= 2 ? 0xc42739 : 0xa31c2d;
            } else if (z >= 3) {
              col = 0xf4586a; // 袖背明亮受光珊瑚红高光带（1:1 复刻参考图 C 前臂高光！）
            } else if (z <= 0) {
              col = 0xb32032;
            }
            grid.set(x, y, z, col);
          }
        }
      }
    }
    const mesh = grid.toMesh({
      voxelSize: vox,
      origin: { x: 0.5, y: 0, z: 0.5 },
      edgeGridOpacity: 0.016,
      roughness: 0.78,
    });
    g.add(mesh);
    return g;
  };

  const buildVoxelJointCap = (
    radiusXMeters: number,
    radiusYMeters: number,
    hex: number
  ): THREE.Mesh => {
    const grid = new VoxelGrid();
    grid.ellipsoid(0, 0, 0, 3.2, 2.5, 3.0, (_x, y, z) =>
      y <= -2 || z <= -2 ? 0x991b2b : y >= 1 || z >= 2 ? 0xf25567 : hex
    );
    const mesh = grid.toMesh({
      voxelSize: (radiusXMeters * 2) / 6.6,
      origin: { x: 0.5, y: 0.5, z: 0.5 },
      edgeGridOpacity: 0.015,
      roughness: 0.78,
    });
    mesh.scale.y = radiusYMeters / Math.max(0.005, radiusXMeters);
    return mesh;
  };

  const leftShoulderJoint = buildVoxelJointCap(0.038, 0.032, 0xe84356);
  const leftElbowJoint = buildVoxelJointCap(0.037, 0.03, 0xdc3548);
  const leftUpperArm = buildVoxelUpperSleeve();
  const leftForearm = buildVoxelForearmSleeve();
  chairSwivelPivot.add(leftShoulderJoint, leftElbowJoint, leftUpperArm, leftForearm);

  const rightShoulderJoint = buildVoxelJointCap(0.038, 0.032, 0xe84356);
  const rightElbowJoint = buildVoxelJointCap(0.037, 0.03, 0xdc3548);
  const rightUpperArm = buildVoxelUpperSleeve();
  const rightForearm = buildVoxelForearmSleeve();
  chairSwivelPivot.add(rightShoulderJoint, rightElbowJoint, rightUpperArm, rightForearm);

  // 左手组（手掌紧接罗纹袖口，5 根独立像素手指在 RGB 键帽正上方高频敲击！）
  const leftHandGroup = new THREE.Group();
  chairSwivelPivot.add(leftHandGroup);

  const leftPalmMesh = addBox(leftHandGroup, 0.056, 0.016, 0.042, 0, -0.008, -0.024, skinMat, true, true, 0.28);

  const leftFingers: THREE.Object3D[] = [];
  const leftFingerOffsetsX = [-0.02, -0.0067, 0.0067, 0.02];
  const leftFingerLengths = [0.032, 0.038, 0.041, 0.037];
  for (let i = 0; i < 4; i++) {
    const fGroup = new THREE.Group();
    fGroup.position.set(leftFingerOffsetsX[i], -0.011, -0.044);
    const fl = leftFingerLengths[i];
    addBox(fGroup, 0.0105, 0.011, fl * 0.62, 0, -0.004, -fl * 0.3, skinMat, true, true, 0.24);
    addBox(fGroup, 0.01, 0.011, fl * 0.45, 0, -0.015, -fl * 0.72, fingerSkinMat, true, true, 0.24);
    leftHandGroup.add(fGroup);
    leftFingers.push(fGroup);
  }
  const leftThumbGroup = new THREE.Group();
  leftThumbGroup.position.set(0.031, -0.012, -0.026);
  addBox(leftThumbGroup, 0.011, 0.011, 0.028, 0.005, -0.011, -0.012, fingerSkinMat, true, true, 0.24);
  leftHandGroup.add(leftThumbGroup);
  leftFingers.push(leftThumbGroup);

  // 右手组（完整 5 指像素手型：常态拱覆鼠标滑移点击，转身时完整伸出红袖口朝观众张开五指挥手！）
  const rightHandGroup = new THREE.Group();
  chairSwivelPivot.add(rightHandGroup);

  const rightHandInner = new THREE.Group();
  rightHandGroup.add(rightHandInner);

  const rightPalmMesh = addBox(rightHandInner, 0.054, 0.016, 0.044, 0, -0.014, -0.026, skinMat, true, true, 0.28);

  const rightFingers: THREE.Object3D[] = [];
  const rightFingerSpecs: readonly [number, number][] = [
    [-0.018, 0.033],
    [-0.006, 0.036],
    [0.007, 0.034],
    [0.019, 0.029],
  ];
  for (const [fx, fl] of rightFingerSpecs) {
    const rfGroup = new THREE.Group();
    rfGroup.position.set(fx, -0.015, -0.048);
    addBox(rfGroup, 0.0102, 0.011, fl, 0, -0.0095, -fl * 0.48, fingerSkinMat, true, true, 0.24);
    rightHandInner.add(rfGroup);
    rightFingers.push(rfGroup);
  }

  const rightThumbMesh = addBox(
    rightHandInner,
    0.011,
    0.011,
    0.03,
    -0.032,
    -0.021,
    -0.028,
    fingerSkinMat,
    true,
    true,
    0.24
  );

  registerInteractive('creator', creatorRoot, new THREE.Vector3(0, 1.21, 0));

  // ============================================================================
  // 8. 悬浮霓虹像素选中游标 (`▼`)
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
    voxelSize: 0.0115,
    edgeGridOpacity: 0,
    emissive: 0x38bdf8,
    emissiveIntensity: 1.2,
    castShadow: false,
  });
  rpgCursorMesh.visible = false;
  scene.add(rpgCursorMesh);

  // ============================================================================
  // 9. 暗黑霓虹氛围切换、专属触发微动作与 60fps 骨骼更新主循环
  // ============================================================================
  const setTimeMode = (mode: RoomTimeMode) => {
    const pal = ROOM_PALETTES[mode];
    wallMat.color.setHex(pal.wallHex);
    hemiLight.color.setHex(pal.hemiSkyHex);
    hemiLight.groundColor.setHex(pal.hemiGroundHex);
    dirLight.color.setHex(pal.keyLightHex);

    // 同步建筑剖面底座、压顶高光边与左右霓虹反光棱边，确保三种霓虹主题（暗紫/绯红流金/深空电青）色彩浑然一体！
    slabLeftCutMat.color.setHex(pal.wallHex).offsetHSL(0, 0, 0.02);
    slabRightCutMat.color.setHex(pal.wallHex).offsetHSL(0, 0, -0.04);
    trimCapMat.color.setHex(pal.wallHex).offsetHSL(0, 0.04, 0.14);
    trimHighlightMat.color.setHex(pal.wallHex).offsetHSL(0, 0.06, 0.24);
    trimPinkEdgeMat.color.setHex(pal.leftLedHex).lerp(new THREE.Color(pal.wallHex), 0.42);
    trimPinkEdgeMat.emissive.setHex(pal.leftLedHex);
    trimCyanEdgeMat.color.setHex(pal.rightLedHex).lerp(new THREE.Color(pal.wallHex), 0.42);
    trimCyanEdgeMat.emissive.setHex(pal.rightLedHex);

    leftNeonLightA.color.setHex(pal.leftLedHex);
    leftNeonLightB.color.setHex(pal.leftLedHex);
    leftLedMat.color.setHex(pal.leftLedHex).lerp(new THREE.Color(0xffffff), 0.72);
    leftLedMat.emissive.setHex(pal.leftLedHex);

    rightNeonLight.color.setHex(pal.rightLedHex);
    rightLedMat.color.setHex(pal.rightLedHex).lerp(new THREE.Color(0xffffff), 0.72);
    rightLedMat.emissive.setHex(pal.rightLedHex);
  };

  setTimeMode('morning');

  let currentCharYaw = 0;
  let armWaveBlend = 0;
  let remodClickBounce = 0;
  let flowerLaunchBurst = 0;

  const tmpAnchor = new THREE.Vector3();
  const sL = new THREE.Vector3();
  const eL = new THREE.Vector3();
  const wL = new THREE.Vector3();
  const sR = new THREE.Vector3();
  const eR = new THREE.Vector3();
  const wR = new THREE.Vector3();

  const eLWork = new THREE.Vector3();
  const wLWork = new THREE.Vector3();
  const eLGreet = new THREE.Vector3(-0.188, 0.782, -0.025);
  const wLGreet = new THREE.Vector3(-0.142, 0.774, -0.185);

  const eRWork = new THREE.Vector3();
  const wRWork = new THREE.Vector3();
  const eRGreet = new THREE.Vector3(0.242, 0.822, -0.058);
  const wRGreet = new THREE.Vector3();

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

    // 咖啡杯微蒸汽上升动画
    for (let i = 0; i < steamCubes.length; i++) {
      const phase = (timeSec * 0.5 + i * 0.33) % 1;
      steamCubes[i].position.y = 21.5 * flwVox + Math.floor(phase * 8) * 0.008;
      steamCubes[i].scale.setScalar(1 - phase * 0.45);
    }

    // 息生冰川蓝电子花轻柔呼吸摇曳
    flowerSwayPivot.rotation.z = Math.sin(timeSec * 1.4) * 0.032;
    flowerSwayPivot.rotation.x = Math.cos(timeSec * 1.1) * 0.02;
    if (flowerLaunchBurst > 0.01) {
      flowerLaunchBurst = Math.max(0, flowerLaunchBurst - dtSec * 1.4);
    }
    stamenMat.emissiveIntensity = 0.08 + Math.sin(timeSec * 2.8) * 0.04 + flowerLaunchBurst * 0.72;

    // REMOD 磁吸头咔哒微弹
    if (remodClickBounce > 0.005) {
      remodClickBounce = Math.max(0, remodClickBounce - dtSec * 2.4);
      remodTopModulePivot.position.y = -Math.sin(remodClickBounce * Math.PI) * 0.014;
    } else {
      remodTopModulePivot.position.y = 0;
    }

    // 主角状态切换：常态【敲键盘 + 滑鼠标】 <-> 点击【滑轮椅顺滑后退 20.5cm 并 -135° 转身正对观众挥手！】
    // 物理防穿模关键：滑轮转椅后移 20.5cm 后，旋转中心距书桌前缘 (-0.28m) 达 40.0cm > 椅背最大旋转半径 24.5cm，全程 100% 零碰撞！
    const facingViewer =
      characterPhase === 'turning-to-front' || characterPhase === 'greeting-front';
    const targetYaw = facingViewer ? -Math.PI * 0.75 : 0;
    const damp = 1 - Math.exp(-10 * dtSec);
    currentCharYaw += (targetYaw - currentCharYaw) * damp;

    const targetWave = facingViewer ? 1 : 0;
    armWaveBlend += (targetWave - armWaveBlend) * damp;
    const workWeight = 1 - armWaveBlend;

    const chairSlideX = -armWaveBlend * 0.04;
    const chairSlideZ = armWaveBlend * 0.205;
    chairBaseGroup.position.set(chairSlideX, 0, chairSlideZ);
    chairSwivelPivot.position.set(chairSlideX, 0, chairSlideZ);
    chairSwivelPivot.rotation.y = currentCharYaw;

    // 速升型抬腕安全弧线：转身起步瞬间即快速抬离键帽与鼠标拱顶，即便半途连续双击切换方向亦 0.000mm 零擦碰！
    const liftArc = Math.sin(Math.pow(Math.max(0, Math.min(1, armWaveBlend)), 0.72) * Math.PI) * 0.082;

    // 1. 右手驱动鼠标在紧凑小鼠标垫范围内持续平滑游走与点击
    const mouseSlideX =
      (Math.sin(timeSec * 2.2) * 0.022 + Math.sin(timeSec * 5.3) * 0.006) * workWeight;
    const mouseSlideZ =
      (Math.cos(timeSec * 1.75) * 0.016 + Math.sin(timeSec * 4.1) * 0.005) * workWeight;
    const mouseClick01 = Math.max(0, Math.sin(timeSec * 8.5) - 0.65) / 0.35;

    mouseGroup.position.set(
      MOUSE_BASE_X + mouseSlideX,
      PAD_TOP_Y,
      MOUSE_BASE_Z + mouseSlideZ
    );

    // 2. 左臂 1:1 真实比例：从挺拔左肩 (y=0.916) 自然下垂 13.3cm 至弯肘 (y=0.783, z=-0.132)，小臂呈 ~106° 饱满折弯向内搭上机械键盘
    const leftTraverseX =
      (Math.sin(timeSec * 2.9) * 0.022 + Math.cos(timeSec * 6.4) * 0.007) * workWeight;
    const wristMicroBounce = Math.abs(Math.sin(timeSec * 14.0)) * 0.0028 * workWeight;

    sL.set(-0.128, 0.888, -0.016);
    eLWork.set(-0.202 + leftTraverseX * 0.22, 0.783, -0.146);
    wLWork.set(-0.115 + leftTraverseX, 0.798 + wristMicroBounce, -0.315);

    eL.lerpVectors(eLWork, eLGreet, armWaveBlend);
    wL.lerpVectors(wLWork, wLGreet, armWaveBlend);
    wL.y += liftArc;

    leftShoulderJoint.position.copy(sL);
    leftElbowJoint.position.copy(eL);
    orientSleeveSegment(leftUpperArm, sL, eL, UPPER_ARM_BASE_LEN);
    orientSleeveSegment(leftForearm, eL, wL, FOREARM_BASE_LEN);

    leftHandGroup.position.copy(wL);
    leftHandGroup.rotation.set(0, (-0.18 + leftTraverseX * -0.42) * workWeight, 0);

    const fingerFreqs = [13.5, 16.2, 18.8, 15.1, 11.4];
    const fingerPhases = [0.0, 1.3, 2.7, 4.1, 5.2];
    let keyEnergy = 0;
    for (let i = 0; i < leftFingers.length; i++) {
      const pulse = Math.max(0, Math.sin(timeSec * fingerFreqs[i] + fingerPhases[i]));
      const tapDown = pulse * 0.0048 * workWeight;
      keyEnergy = Math.max(keyEnergy, pulse * workWeight);
      const baseY = i === 4 ? -0.013 : -0.012;
      leftFingers[i].position.y = baseY - tapDown;
    }
    kbKeysMat.emissiveIntensity = 0.32 + keyEnergy * 0.36;

    // 3. 右臂 1:1 真实比例：从右肩 (y=0.914) 自然下垂 14.0cm 至低手肘 (y=0.774, z=-0.138)，呈现参考图 C 标志性的 ~107° 浑圆卫衣弯肘，小臂再向前微抬搭上游戏鼠标！
    sR.set(0.128, 0.884, -0.018);
    eRWork.set(0.206 + mouseSlideX * 0.34, 0.774, -0.138);
    wRWork.set(0.215 + mouseSlideX, 0.79, -0.32 + mouseSlideZ);
    const waveSwing = Math.sin(timeSec * 8.5);
    wRGreet.set(0.302 + waveSwing * 0.046, 1.008, -0.118);

    eR.lerpVectors(eRWork, eRGreet, armWaveBlend);
    wR.lerpVectors(wRWork, wRGreet, armWaveBlend);
    wR.y += liftArc;

    rightShoulderJoint.position.copy(sR);
    rightElbowJoint.position.copy(eR);
    orientSleeveSegment(rightUpperArm, sR, eR, UPPER_ARM_BASE_LEN);
    orientSleeveSegment(rightForearm, eR, wR, FOREARM_BASE_LEN);

    rightHandGroup.position.copy(wR);
    rightHandGroup.rotation.order = 'XYZ';
    rightHandGroup.rotation.set(
      -armWaveBlend * 1.48,
      armWaveBlend * 0.16,
      -armWaveBlend * (0.24 + waveSwing * 0.24)
    );
    rightHandInner.position.set(0, armWaveBlend * 0.012, -armWaveBlend * 0.018);

    const greetStraighten = armWaveBlend * 0.0085;
    rightFingers[0].position.y = -0.015 + greetStraighten - mouseClick01 * 0.0022 * workWeight;
    rightFingers[1].position.y =
      -0.015 + greetStraighten - Math.max(0, Math.sin(timeSec * 5.2) - 0.82) * 0.008 * workWeight;
    rightFingers[2].position.y = -0.015 + greetStraighten;
    rightFingers[3].position.y = -0.015 + greetStraighten;

    // 4. 头部生动微动态
    if (armWaveBlend > 0.02) {
      headPivot.rotation.x = 0.08 * armWaveBlend;
      headPivot.rotation.y = 0;
      headPivot.rotation.z = Math.sin(timeSec * 4.6) * 0.04 * armWaveBlend;
    } else {
      headPivot.rotation.x = Math.sin(timeSec * 2.2) * 0.02;
      headPivot.rotation.y = -mouseSlideX * 1.05 - leftTraverseX * 0.55;
      headPivot.rotation.z = 0;
    }

    // 5. 悬停桌面 3D 物件微浮起反馈与街机游标动画
    for (const [id, group] of interactiveRoots.entries()) {
      const restY = baseRestY.get(id) ?? 0;
      const isHov = hovered === id;
      const targetY =
        isHov && id !== 'window' && id !== 'digital-twin' && id !== 'creator'
          ? restY + 0.022
          : restY;
      group.position.y += (targetY - group.position.y) * Math.min(1, dtSec * 14);
    }

    if (hovered && characterPhase !== 'greeting-front') {
      getAnchorWorldPosition(hovered, tmpAnchor);
      rpgCursorMesh.visible = true;
      rpgCursorMesh.position.set(
        tmpAnchor.x,
        tmpAnchor.y + 0.028 + Math.floor(((Math.sin(timeSec * 6.5) + 1) * 0.5) * 4) * 0.0085,
        tmpAnchor.z
      );
      rpgCursorMesh.rotation.y = timeSec * 3.0;
    } else {
      rpgCursorMesh.visible = false;
    }
  };

  // 初始化首帧姿态
  updateFrame(0, 0.016, null, 'idle-back');

  const dispose = () => {
    scene.traverse((obj) => {
      const renderable = obj as THREE.Mesh | THREE.LineSegments;
      if ((renderable as THREE.Mesh).isMesh || (renderable as THREE.LineSegments).isLineSegments) {
        renderable.geometry?.dispose();
        if (Array.isArray(renderable.material)) {
          renderable.material.forEach((m) => m.dispose());
        } else {
          renderable.material?.dispose();
        }
      }
    });
    disposableTexs.forEach((t) => t.dispose());
  };

  return {
    scene,
    interactiveRoots,
    pickables,
    handDebug: {
      deskTopY: DESK_TOP_Y,
      padTopY: PAD_TOP_Y,
      kbTopY: KB_TOP_Y,
      mouseTopY: MOUSE_TOP_Y,
      mouseButtonTopY: MOUSE_BTN_TOP_Y,
      deskSlab: deskSlabMesh,
      chairBackrest: backrestPivot,
      chairArmrests,
      torso: torsoGroup,
      leftUpperArm,
      leftForearm,
      leftPalm: leftPalmMesh,
      leftFingers,
      rightUpperArm,
      rightForearm,
      rightPalm: rightPalmMesh,
      rightFingers,
      rightThumb: rightThumbMesh,
    },
    getAnchorWorldPosition,
    setTimeMode,
    triggerWorkLaunchAction,
    updateFrame,
    dispose,
  };
}
