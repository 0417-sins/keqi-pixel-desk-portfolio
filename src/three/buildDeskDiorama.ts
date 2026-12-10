import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { CharacterPhase } from '../core/characterState';
import type { SceneTargetId } from '../pixel/hitTest';
import type { RoomTimeMode } from '../pixel/palette';
import {
  createIsleBlancDynamicCanvas,
  createMeconopsisPetalTexture,
  createPickleballDynamicScreen,
  createRemodPanelTexture,
  createTucCampusMapTexture,
  createWarmOakTexture,
} from './textures';

export interface DioramaSceneHandle {
  scene: THREE.Scene;
  interactiveRoots: Map<SceneTargetId, THREE.Object3D>;
  pickables: THREE.Object3D[];
  getAnchorWorldPosition: (id: SceneTargetId, out?: THREE.Vector3) => THREE.Vector3;
  setTimeMode: (mode: RoomTimeMode) => void;
  updateFrame: (
    timeSec: number,
    dtSec: number,
    hovered: SceneTargetId | null,
    characterPhase: CharacterPhase
  ) => void;
  dispose: () => void;
}

function createRoundedRectShape(w: number, h: number, r: number): THREE.Shape {
  const shape = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;
  const cr = Math.min(r, hw, hh);
  shape.moveTo(-hw + cr, -hh);
  shape.lineTo(hw - cr, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + cr);
  shape.lineTo(hw, hh - cr);
  shape.quadraticCurveTo(hw, hh, hw - cr, hh);
  shape.lineTo(-hw + cr, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - cr);
  shape.lineTo(-hw, -hh + cr);
  shape.quadraticCurveTo(-hw, -hh, -hw + cr, -hh);
  return shape;
}

function createRoundedBoxGeometry(
  w: number,
  h: number,
  d: number,
  radius = 0.04,
  bevel = 0.015
): THREE.ExtrudeGeometry {
  const shape = createRoundedRectShape(w - bevel * 2, h - bevel * 2, Math.max(0.005, radius));
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.005, d - bevel * 2),
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 3,
    curveSegments: 12,
  });
  geo.center();
  return geo;
}

function enableShadowsRecursively(root: THREE.Object3D, cast = true, receive = true): void {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.castShadow = cast;
      obj.receiveShadow = receive;
    }
  });
}

function tagInteractiveGroup(
  group: THREE.Object3D,
  targetId: SceneTargetId,
  pickables: THREE.Object3D[]
): void {
  group.userData.targetId = targetId;
  group.traverse((child) => {
    child.userData.targetId = targetId;
    if (child instanceof THREE.Mesh) {
      pickables.push(child);
    }
  });
}

/**
 * 构建完整 3D 开放式微缩创作者书桌景箱（Diorama）：
 * - 半开放正面+底座建筑结构，支持正面四周自由旋转观察
 * - 5 大作品严格按照最终版造型与材质 1:1 微缩三维建模
 * - 书桌前 3D 主角支持点击 180° 丝滑旋转座椅并举手挥动打招呼
 */
export function buildDeskDiorama(renderer: THREE.WebGLRenderer): DioramaSceneHandle {
  const scene = new THREE.Scene();

  // 工作室级柔和全局反射贴图，赋予金属、陶瓷、水面和屏幕真实立体光泽
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.65;

  const interactiveRoots = new Map<SceneTargetId, THREE.Object3D>();
  const pickables: THREE.Object3D[] = [];
  const anchorOffsets = new Map<SceneTargetId, THREE.Vector3>();

  // 共享贴图
  const oakTex = createWarmOakTexture();
  const petalTex = createMeconopsisPetalTexture();
  const remodTex = createRemodPanelTexture();
  const tucMapTex = createTucCampusMapTexture();
  const pickleballScreen = createPickleballDynamicScreen();
  const isleBlancScreen = createIsleBlancDynamicCanvas();

  // ==================== 1. 灯光系统（支持清晨 / 黄昏 / 星空夜灯三态无缝切换） ====================
  const hemiLight = new THREE.HemisphereLight('#FFFFFF', '#BCE0D4', 0.95);
  hemiLight.position.set(0, 6, 2);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight('#FFFDF6', 2.05);
  keyLight.position.set(3.8, 5.6, 4.2);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 16;
  keyLight.shadow.camera.left = -4.2;
  keyLight.shadow.camera.right = 4.2;
  keyLight.shadow.camera.top = 4.2;
  keyLight.shadow.camera.bottom = -2.2;
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.normalBias = 0.018;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight('#CDE8FF', 0.65);
  fillLight.position.set(-4.2, 3.2, 3.0);
  scene.add(fillLight);

  // 右侧台灯暖光（黄昏/夜晚开启）
  const deskLampLight = new THREE.PointLight('#FFB75E', 0, 3.8, 1.6);
  deskLampLight.position.set(1.66, 1.48, -0.08);
  scene.add(deskLampLight);

  // 息生绿绒蒿 2400K 花蕊呼吸微光
  const flowerCoreLight = new THREE.PointLight('#FFD180', 0.35, 1.6, 1.8);
  flowerCoreLight.position.set(1.0, 1.38, 0.22);
  scene.add(flowerCoreLight);

  // ==================== 2. 开放式微缩建筑地台与半高背板（无需封闭房间，正面四周可转） ====================
  const architectureGroup = new THREE.Group();
  scene.add(architectureGroup);

  const plinthMat = new THREE.MeshStandardMaterial({
    color: '#D7EDE5',
    roughness: 0.78,
    metalness: 0.04,
  });
  const plinthGeo = createRoundedBoxGeometry(5.6, 3.4, 0.18, 0.28, 0.03);
  plinthGeo.rotateX(Math.PI / 2);
  const plinthMesh = new THREE.Mesh(plinthGeo, plinthMat);
  plinthMesh.position.set(0, -0.09, 0.32);
  plinthMesh.receiveShadow = true;
  architectureGroup.add(plinthMesh);

  // 地台温润橡木包边底座圈
  const plinthTrimGeo = createRoundedBoxGeometry(5.72, 3.52, 0.08, 0.3, 0.02);
  plinthTrimGeo.rotateX(Math.PI / 2);
  const oakMat = new THREE.MeshStandardMaterial({
    map: oakTex,
    roughness: 0.52,
    metalness: 0.05,
  });
  const oakDarkMat = new THREE.MeshStandardMaterial({
    map: oakTex,
    color: '#C78F5A',
    roughness: 0.56,
    metalness: 0.05,
  });
  const plinthTrim = new THREE.Mesh(plinthTrimGeo, oakDarkMat);
  plinthTrim.position.set(0, -0.17, 0.32);
  architectureGroup.add(plinthTrim);

  // 半开放圆角立体背墙（无左右封闭墙、无顶盖，轻盈通透）
  const wallMat = new THREE.MeshStandardMaterial({
    color: '#ECF7F2',
    roughness: 0.85,
    metalness: 0.02,
  });
  const backWallGeo = createRoundedBoxGeometry(5.36, 3.02, 0.16, 0.16, 0.025);
  const backWall = new THREE.Mesh(backWallGeo, wallMat);
  backWall.position.set(0, 1.5, -0.96);
  backWall.castShadow = true;
  backWall.receiveShadow = true;
  architectureGroup.add(backWall);

  // 背墙下半部温润护墙板与腰线
  const wainscotMat = new THREE.MeshStandardMaterial({
    color: '#F5ECDD',
    roughness: 0.72,
    metalness: 0.03,
  });
  const wainscot = new THREE.Mesh(
    createRoundedBoxGeometry(5.38, 1.02, 0.18, 0.08, 0.015),
    wainscotMat
  );
  wainscot.position.set(0, 0.51, -0.955);
  wainscot.receiveShadow = true;
  architectureGroup.add(wainscot);

  const wallTopRail = new THREE.Mesh(
    createRoundedBoxGeometry(5.42, 0.07, 0.21, 0.03, 0.01),
    oakMat
  );
  wallTopRail.position.set(0, 3.01, -0.96);
  wallTopRail.castShadow = true;
  architectureGroup.add(wallTopRail);

  // 背墙中央上方漂浮装饰木搁板（彩色迷你书籍 + 仙人掌陶盆 + 设计小奖杯）
  const shelfGroup = new THREE.Group();
  shelfGroup.position.set(0, 2.48, -0.82);
  const shelfPlank = new THREE.Mesh(
    createRoundedBoxGeometry(1.36, 0.055, 0.24, 0.02, 0.008),
    oakMat
  );
  shelfPlank.castShadow = true;
  shelfPlank.receiveShadow = true;
  shelfGroup.add(shelfPlank);

  const bookSpecs = [
    { x: -0.46, h: 0.24, w: 0.065, col: '#FF6B4A' },
    { x: -0.39, h: 0.21, w: 0.058, col: '#38BDF8' },
    { x: -0.32, h: 0.25, w: 0.064, col: '#FBBF24' },
    { x: -0.24, h: 0.19, w: 0.055, col: '#34D399' },
  ];
  for (const b of bookSpecs) {
    const bm = new THREE.Mesh(
      createRoundedBoxGeometry(b.w, b.h, 0.16, 0.01, 0.005),
      new THREE.MeshStandardMaterial({ color: b.col, roughness: 0.55 })
    );
    bm.position.set(b.x, 0.028 + b.h / 2, 0);
    bm.castShadow = true;
    shelfGroup.add(bm);
  }
  // 迷你仙人掌小盆栽
  const cactusPot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.07, 0.055, 0.11, 20),
    new THREE.MeshStandardMaterial({ color: '#E07A5F', roughness: 0.65 })
  );
  cactusPot.position.set(0.06, 0.085, 0);
  cactusPot.castShadow = true;
  shelfGroup.add(cactusPot);
  const cactusBody = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.048, 0.1, 8, 16),
    new THREE.MeshStandardMaterial({ color: '#34B38A', roughness: 0.6 })
  );
  cactusBody.position.set(0.06, 0.19, 0);
  cactusBody.castShadow = true;
  shelfGroup.add(cactusBody);

  // 迷你金色设计奖杯
  const trophyMat = new THREE.MeshStandardMaterial({
    color: '#F5B942',
    metalness: 0.78,
    roughness: 0.24,
  });
  const trophyBase = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.04, 20), trophyMat);
  trophyBase.position.set(0.42, 0.05, 0);
  const trophyCup = new THREE.Mesh(new THREE.SphereGeometry(0.062, 20, 16), trophyMat);
  trophyCup.position.set(0.42, 0.14, 0);
  shelfGroup.add(trophyBase, trophyCup);
  architectureGroup.add(shelfGroup);

  // ==================== 3. 正面厚实原木大书桌 + 键鼠 + 台灯 + 冒热气马克杯 ====================
  const deskGroup = new THREE.Group();
  scene.add(deskGroup);

  // 书桌大台面（y = 0.95 顶面，x = -2.18..+2.18, z = -0.82..+0.68）
  const deskTopGeo = createRoundedBoxGeometry(4.36, 1.5, 0.085, 0.09, 0.02);
  deskTopGeo.rotateX(Math.PI / 2);
  const deskTop = new THREE.Mesh(deskTopGeo, oakMat);
  deskTop.position.set(0, 0.915, -0.07);
  deskTop.castShadow = true;
  deskTop.receiveShadow = true;
  deskGroup.add(deskTop);

  // 左右对称双抽屉木柜（中间留出宽敞 2.5m 腿部空间）
  for (const sideX of [-1.68, 1.68]) {
    const pedestal = new THREE.Mesh(
      createRoundedBoxGeometry(0.8, 0.88, 1.32, 0.05, 0.015),
      oakDarkMat
    );
    pedestal.position.set(sideX, 0.44, -0.08);
    pedestal.castShadow = true;
    pedestal.receiveShadow = true;
    deskGroup.add(pedestal);

    for (const dy of [0.26, 0.64]) {
      const drawerFace = new THREE.Mesh(
        createRoundedBoxGeometry(0.7, 0.31, 0.04, 0.03, 0.008),
        oakMat
      );
      drawerFace.position.set(sideX, dy, 0.585);
      drawerFace.castShadow = true;
      deskGroup.add(drawerFace);

      const handle = new THREE.Mesh(
        createRoundedBoxGeometry(0.2, 0.03, 0.035, 0.012, 0.004),
        new THREE.MeshStandardMaterial({ color: '#FFFBF2', roughness: 0.35 })
      );
      handle.position.set(sideX, dy, 0.61);
      deskGroup.add(handle);
    }
  }

  // 清新薄荷皮革桌垫
  const matGeo = createRoundedBoxGeometry(1.66, 0.66, 0.014, 0.06, 0.004);
  matGeo.rotateX(Math.PI / 2);
  const deskMat = new THREE.Mesh(
    matGeo,
    new THREE.MeshStandardMaterial({ color: '#7AD3C1', roughness: 0.68 })
  );
  deskMat.position.set(0, 0.962, 0.23);
  deskMat.receiveShadow = true;
  deskGroup.add(deskMat);

  // 3D 无线矮轴机械键盘（带活力珊瑚橙空格与 Esc 键帽）
  const kbGroup = new THREE.Group();
  kbGroup.position.set(-0.08, 0.978, 0.31);
  const kbCaseGeo = createRoundedBoxGeometry(0.82, 0.28, 0.028, 0.03, 0.006);
  kbCaseGeo.rotateX(Math.PI / 2);
  const kbCase = new THREE.Mesh(
    kbCaseGeo,
    new THREE.MeshStandardMaterial({ color: '#F8F6F0', roughness: 0.38 })
  );
  kbCase.castShadow = true;
  kbGroup.add(kbCase);

  const keyWhiteMat = new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.35 });
  const keyAccentMat = new THREE.MeshStandardMaterial({ color: '#FF6B4A', roughness: 0.35 });
  const keyMintMat = new THREE.MeshStandardMaterial({ color: '#53D2BE', roughness: 0.35 });
  const keyGeo = new THREE.BoxGeometry(0.048, 0.014, 0.044);
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 13; col++) {
      if (row === 3 && col >= 4 && col <= 8) continue; // 留给长空格键
      const mat =
        row === 0 && col === 0
          ? keyAccentMat
          : row === 2 && col === 12
          ? keyMintMat
          : keyWhiteMat;
      const k = new THREE.Mesh(keyGeo, mat);
      k.position.set(-0.34 + col * 0.056, 0.016, -0.085 + row * 0.056);
      kbGroup.add(k);
    }
  }
  const spaceKey = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.015, 0.044), keyAccentMat);
  spaceKey.position.set(-0.005, 0.016, -0.085 + 3 * 0.056);
  kbGroup.add(spaceKey);
  deskGroup.add(kbGroup);

  // 3D 无线人体工学鼠标
  const mouseBody = new THREE.Mesh(
    new THREE.SphereGeometry(0.068, 20, 16),
    new THREE.MeshStandardMaterial({ color: '#F9F7F2', roughness: 0.32 })
  );
  mouseBody.scale.set(0.95, 0.48, 1.45);
  mouseBody.position.set(0.54, 0.985, 0.32);
  mouseBody.castShadow = true;
  deskGroup.add(mouseBody);

  // 右侧复古工作室台灯 + 冒热气马克杯
  const lampGroup = new THREE.Group();
  lampGroup.position.set(1.78, 0.96, -0.26);
  const brassMat = new THREE.MeshStandardMaterial({
    color: '#D9A752',
    metalness: 0.82,
    roughness: 0.25,
  });
  const lampShadeMat = new THREE.MeshStandardMaterial({
    color: '#FF7854',
    roughness: 0.42,
    metalness: 0.1,
  });
  const lampBulbMat = new THREE.MeshStandardMaterial({
    color: '#FFF6CC',
    emissive: '#FFB347',
    emissiveIntensity: 0.25,
  });
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.04, 28), brassMat);
  lampBase.position.y = 0.02;
  const lampStem = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.56, 16), brassMat);
  lampStem.position.set(0.03, 0.29, 0);
  lampStem.rotation.z = 0.12;
  const lampShade = new THREE.Mesh(
    new THREE.ConeGeometry(0.17, 0.2, 28, 1, true),
    lampShadeMat
  );
  lampShade.position.set(-0.06, 0.55, 0.06);
  lampShade.rotation.z = 0.38;
  lampShade.rotation.x = 0.18;
  const lampBulb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 16), lampBulbMat);
  lampBulb.position.set(-0.07, 0.5, 0.06);
  lampGroup.add(lampBase, lampStem, lampShade, lampBulb);
  enableShadowsRecursively(lampGroup, true, true);
  deskGroup.add(lampGroup);

  // 薄荷色咖啡杯与 3 颗缓缓升起的立体蒸汽团
  const mugGroup = new THREE.Group();
  mugGroup.position.set(1.68, 0.96, 0.34);
  const mugMat = new THREE.MeshStandardMaterial({ color: '#6BD4C4', roughness: 0.32 });
  const mugBody = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.068, 0.16, 24), mugMat);
  mugBody.position.y = 0.08;
  const mugCoffee = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.068, 0.01, 20),
    new THREE.MeshStandardMaterial({ color: '#6F4528', roughness: 0.25 })
  );
  mugCoffee.position.y = 0.156;
  const mugHandle = new THREE.Mesh(new THREE.TorusGeometry(0.044, 0.012, 12, 20), mugMat);
  mugHandle.position.set(0.08, 0.085, 0);
  mugGroup.add(mugBody, mugCoffee, mugHandle);
  enableShadowsRecursively(mugGroup);
  deskGroup.add(mugGroup);

  const steamPuffs: THREE.Mesh[] = [];
  const steamMat = new THREE.MeshStandardMaterial({
    color: '#FFFFFF',
    transparent: true,
    opacity: 0.42,
    roughness: 1,
  });
  for (let i = 0; i < 3; i++) {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.022 + i * 0.005, 12, 12), steamMat);
    puff.position.set(1.68, 1.18 + i * 0.07, 0.34);
    scene.add(puff);
    steamPuffs.push(puff);
  }

  // ==================== 4. 彩蛋交互物件：右侧 3D 景观木窗 (`window`) ====================
  const windowRoot = new THREE.Group();
  windowRoot.position.set(1.62, 2.02, -0.86);
  scene.add(windowRoot);

  const winSkyMat = new THREE.MeshBasicMaterial({ color: '#7DD3FC' });
  const winSkyBackdrop = new THREE.Mesh(new THREE.PlaneGeometry(1.24, 0.94), winSkyMat);
  winSkyBackdrop.position.z = -0.025;
  windowRoot.add(winSkyBackdrop);

  // 窗内立体太阳/月亮球体与严格裁剪在窗框内的草坡（绝不溢出窗框左右边沿）
  const celestialMat = new THREE.MeshBasicMaterial({ color: '#FFF3A1' });
  const celestialOrb = new THREE.Mesh(new THREE.SphereGeometry(0.088, 20, 20), celestialMat);
  celestialOrb.position.set(0.35, 0.24, -0.005);
  windowRoot.add(celestialOrb);

  const hillShape = new THREE.Shape();
  hillShape.moveTo(-0.61, -0.47);
  hillShape.lineTo(-0.61, -0.22);
  hillShape.quadraticCurveTo(-0.32, -0.08, -0.02, -0.22);
  hillShape.quadraticCurveTo(0.3, -0.34, 0.61, -0.17);
  hillShape.lineTo(0.61, -0.47);
  hillShape.closePath();

  const winHillMat = new THREE.MeshStandardMaterial({ color: '#5AC496', roughness: 0.85 });
  const hillsMesh = new THREE.Mesh(
    new THREE.ExtrudeGeometry(hillShape, { depth: 0.018, bevelEnabled: false, curveSegments: 20 }),
    winHillMat
  );
  hillsMesh.position.z = -0.012;
  windowRoot.add(hillsMesh);

  const cloudGroup1 = new THREE.Group();
  const cloudGroup2 = new THREE.Group();
  const cloudMat = new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.9 });
  for (const [cx, cy, r] of [
    [-0.06, 0, 0.048],
    [0, 0.018, 0.064],
    [0.065, 0, 0.046],
  ]) {
    const p1 = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 14), cloudMat);
    p1.scale.z = 0.32;
    p1.position.set(cx, cy, 0.008);
    cloudGroup1.add(p1);
    const p2 = p1.clone();
    cloudGroup2.add(p2);
  }
  cloudGroup1.position.set(-0.22, 0.22, 0);
  cloudGroup2.position.set(0.16, 0.06, 0);
  windowRoot.add(cloudGroup1, cloudGroup2);

  // 3D 白色木质十字窗框与厚窗台
  const winFrameMat = new THREE.MeshStandardMaterial({ color: '#FFFDF8', roughness: 0.48 });
  const fTop = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.07, 0.09), winFrameMat);
  fTop.position.y = 0.51;
  const fBot = new THREE.Mesh(new THREE.BoxGeometry(1.46, 0.08, 0.14), oakMat);
  fBot.position.set(0, -0.51, 0.02);
  const fLeft = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.06, 0.09), winFrameMat);
  fLeft.position.x = -0.655;
  const fRight = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.06, 0.09), winFrameMat);
  fRight.position.x = 0.655;
  const fMidV = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.96, 0.06), winFrameMat);
  const fMidH = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.045, 0.06), winFrameMat);
  windowRoot.add(fTop, fBot, fLeft, fRight, fMidV, fMidH);
  enableShadowsRecursively(windowRoot, true, true);

  tagInteractiveGroup(windowRoot, 'window', pickables);
  interactiveRoots.set('window', windowRoot);
  anchorOffsets.set('window', new THREE.Vector3(0, 0.56, 0.1));

  // ==================== 5. 五大真实作品 3D 定制立体模型 ====================

  // ---------- 作品 A：`pickleball` — 书桌正中 3D 精工显示器（《破界匹克球 · PADDLE SHIFT 3D》） ----------
  const pickleballRoot = new THREE.Group();
  pickleballRoot.position.set(0, 0.96, -0.34);
  scene.add(pickleballRoot);

  const silverAlumMat = new THREE.MeshStandardMaterial({
    color: '#E6ECF2',
    metalness: 0.62,
    roughness: 0.26,
  });
  const monitorShellMat = new THREE.MeshStandardMaterial({
    color: '#F8F9FB',
    roughness: 0.34,
    metalness: 0.08,
  });

  // 底座与曲颈铝合金支架
  const standBaseGeo = createRoundedBoxGeometry(0.56, 0.32, 0.025, 0.05, 0.008);
  standBaseGeo.rotateX(Math.PI / 2);
  const standBase = new THREE.Mesh(standBaseGeo, silverAlumMat);
  standBase.position.set(0, 0.013, 0.02);
  const standNeck = new THREE.Mesh(
    createRoundedBoxGeometry(0.13, 0.42, 0.045, 0.02, 0.008),
    silverAlumMat
  );
  standNeck.position.set(0, 0.22, -0.05);
  standNeck.rotation.x = -0.14;

  // 超窄边圆角显示器机身（底边位于 y = 0.24，即世界坐标 y = 1.20，远高于主角头顶视线）
  const monBody = new THREE.Mesh(
    createRoundedBoxGeometry(1.66, 0.98, 0.065, 0.065, 0.016),
    monitorShellMat
  );
  monBody.position.set(0, 0.72, 0);

  const monInnerBezel = new THREE.Mesh(
    new THREE.PlaneGeometry(1.56, 0.88),
    new THREE.MeshBasicMaterial({ color: '#0F172A' })
  );
  monInnerBezel.position.set(0, 0.725, 0.034);

  const monScreenMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 0.835),
    new THREE.MeshStandardMaterial({
      map: pickleballScreen.texture,
      emissiveMap: pickleballScreen.texture,
      emissive: new THREE.Color('#FFFFFF'),
      emissiveIntensity: 0.42,
      roughness: 0.16,
      metalness: 0.05,
    })
  );
  monScreenMesh.position.set(0, 0.725, 0.036);

  // 显示器底座旁摆放的微缩 3D 翠刃科技匹克球拍与荧光青柠多孔球！
  const miniPaddleGroup = new THREE.Group();
  miniPaddleGroup.position.set(0.46, 0.024, 0.12);
  miniPaddleGroup.rotation.y = -0.42;
  const paddleFaceGeo = createRoundedBoxGeometry(0.17, 0.22, 0.018, 0.055, 0.005);
  paddleFaceGeo.rotateX(Math.PI / 2);
  const paddleFace = new THREE.Mesh(
    paddleFaceGeo,
    new THREE.MeshStandardMaterial({ color: '#00C864', metalness: 0.25, roughness: 0.3 })
  );
  const paddleRim = new THREE.Mesh(
    createRoundedBoxGeometry(0.185, 0.235, 0.012, 0.06, 0.004),
    new THREE.MeshStandardMaterial({ color: '#FFB000', metalness: 0.65, roughness: 0.25 })
  );
  paddleRim.rotation.x = Math.PI / 2;
  const paddleGrip = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.02, 0.11, 14),
    new THREE.MeshStandardMaterial({ color: '#1E293B', roughness: 0.7 })
  );
  paddleGrip.rotation.x = Math.PI / 2;
  paddleGrip.position.z = 0.15;
  const miniBall = new THREE.Mesh(
    new THREE.SphereGeometry(0.036, 20, 20),
    new THREE.MeshStandardMaterial({
      color: '#D9FF3E',
      emissive: '#A3E635',
      emissiveIntensity: 0.25,
      roughness: 0.32,
    })
  );
  miniBall.position.set(0.13, 0.02, 0.03);
  miniPaddleGroup.add(paddleFace, paddleRim, paddleGrip, miniBall);

  pickleballRoot.add(standBase, standNeck, monBody, monInnerBezel, monScreenMesh, miniPaddleGroup);
  enableShadowsRecursively(pickleballRoot, true, true);
  monScreenMesh.castShadow = false;

  tagInteractiveGroup(pickleballRoot, 'pickleball', pickables);
  interactiveRoots.set('pickleball', pickleballRoot);
  anchorOffsets.set('pickleball', new THREE.Vector3(0, 1.24, 0.06));

  // ---------- 作品 B：`smart-remote` — 书桌左前 3D 立式 `REMOD V5.0` 模块化遥控器与 NFC 底座 ----------
  const remodRoot = new THREE.Group();
  remodRoot.position.set(-0.92, 0.96, 0.28);
  remodRoot.rotation.y = 0.18;
  scene.add(remodRoot);

  const remodWhiteMat = new THREE.MeshPhysicalMaterial({
    color: '#F7F9FB',
    roughness: 0.36,
    metalness: 0.02,
    clearcoat: 0.25,
    clearcoatRoughness: 0.4,
  });

  // 圆润 U 口纯白 NFC 充电场景底座
  const dockBody = new THREE.Mesh(
    createRoundedBoxGeometry(0.28, 0.18, 0.24, 0.06, 0.018),
    remodWhiteMat
  );
  dockBody.position.set(0, 0.09, 0);

  // 底座正前方标志性冰蓝竖条呼吸指示灯
  const dockLed = new THREE.Mesh(
    createRoundedBoxGeometry(0.016, 0.055, 0.012, 0.006, 0.002),
    new THREE.MeshStandardMaterial({
      color: '#38BDF8',
      emissive: '#38BDF8',
      emissiveIntensity: 1.2,
    })
  );
  dockLed.position.set(0, 0.065, 0.122);

  // 竖直插立的 REMOD V5.0 主机身（微后仰 10° 符合真机人体工学底座倾角）
  const remoteRig = new THREE.Group();
  remoteRig.position.set(0, 0.08, -0.01);
  remoteRig.rotation.x = -0.17;

  const remoteChassis = new THREE.Mesh(
    createRoundedBoxGeometry(0.22, 0.54, 0.062, 0.036, 0.012),
    remodWhiteMat
  );
  remoteChassis.position.set(0, 0.25, 0);

  // 正面高精模块与隐藏显示带面板
  const remoteFace = new THREE.Mesh(
    new THREE.PlaneGeometry(0.195, 0.49),
    new THREE.MeshStandardMaterial({ map: remodTex, roughness: 0.35 })
  );
  remoteFace.position.set(0, 0.25, 0.032);

  // 真实 3D 凸起的滑块圆钮与侧边旋转纵纹旋钮（还原 V08 立体几何！）
  const sliderKnob3D = new THREE.Mesh(
    new THREE.CylinderGeometry(0.016, 0.016, 0.018, 20),
    remodWhiteMat
  );
  sliderKnob3D.rotation.x = Math.PI / 2;
  sliderKnob3D.position.set(0.01, 0.422, 0.04);

  const rotaryDial3D = new THREE.Mesh(
    new THREE.CylinderGeometry(0.026, 0.026, 0.022, 24),
    new THREE.MeshStandardMaterial({ color: '#EEF5F1', roughness: 0.3 })
  );
  rotaryDial3D.rotation.x = Math.PI / 2;
  rotaryDial3D.position.set(0.038, 0.33, 0.042);

  // 右侧三档机械拆装滑钮
  const sideSwitch3D = new THREE.Mesh(
    new THREE.CylinderGeometry(0.009, 0.009, 0.014, 16),
    silverAlumMat
  );
  sideSwitch3D.rotation.z = Math.PI / 2;
  sideSwitch3D.position.set(0.112, 0.34, 0);

  remoteRig.add(remoteChassis, remoteFace, sliderKnob3D, rotaryDial3D, sideSwitch3D);

  // 底座右侧并排陈列的两枚可替换磁吸遥控头（淡樱花粉款 & 深空黑屏款，致敬总装全览图！）
  const spareStand = new THREE.Mesh(
    createRoundedBoxGeometry(0.22, 0.08, 0.15, 0.02, 0.008),
    remodWhiteMat
  );
  spareStand.position.set(0.27, 0.04, -0.02);

  const pinkHead = new THREE.Mesh(
    createRoundedBoxGeometry(0.15, 0.16, 0.042, 0.025, 0.008),
    new THREE.MeshStandardMaterial({ color: '#F3CED8', roughness: 0.38 })
  );
  pinkHead.position.set(0.22, 0.15, 0.01);
  pinkHead.rotation.y = -0.35;

  const darkHead = new THREE.Mesh(
    createRoundedBoxGeometry(0.15, 0.16, 0.042, 0.025, 0.008),
    new THREE.MeshStandardMaterial({ color: '#272E3B', roughness: 0.25 })
  );
  darkHead.position.set(0.32, 0.15, -0.04);
  darkHead.rotation.y = -0.35;

  remodRoot.add(dockBody, dockLed, remoteRig, spareStand, pinkHead, darkHead);
  enableShadowsRecursively(remodRoot, true, true);

  tagInteractiveGroup(remodRoot, 'smart-remote', pickables);
  interactiveRoots.set('smart-remote', remodRoot);
  anchorOffsets.set('smart-remote', new THREE.Vector3(0.05, 0.66, 0));

  // ---------- 作品 C：`electronic-flower` — 书桌右前 3D《E-FLOWER 息生 · 俯岚》绿绒蒿与双腔黑陶底座 ----------
  const flowerRoot = new THREE.Group();
  flowerRoot.position.set(1.06, 0.96, 0.18);
  flowerRoot.rotation.y = -0.26;
  scene.add(flowerRoot);

  // 1) 哑光黑陶跑道椭圆形双腔底座
  const blackCeramicMat = new THREE.MeshStandardMaterial({
    color: '#1F232A',
    roughness: 0.74,
    metalness: 0.08,
  });
  const baseTrayGeo = createRoundedBoxGeometry(0.76, 0.36, 0.075, 0.175, 0.015);
  baseTrayGeo.rotateX(Math.PI / 2);
  const baseTray = new THREE.Mesh(baseTrayGeo, blackCeramicMat);
  baseTray.position.y = 0.038;
  flowerRoot.add(baseTray);

  // 左腔：暗玄武岩碎石床 + 古铜 Mag-Root 磁吸花座
  const leftWell = new THREE.Mesh(
    new THREE.CylinderGeometry(0.135, 0.135, 0.02, 28),
    new THREE.MeshStandardMaterial({ color: '#13161B', roughness: 0.9 })
  );
  leftWell.position.set(-0.18, 0.072, 0);
  flowerRoot.add(leftWell);

  const gravelMat = new THREE.MeshStandardMaterial({ color: '#323842', roughness: 0.82 });
  for (let i = 0; i < 16; i++) {
    const angle = (i / 16) * Math.PI * 2;
    const rad = 0.045 + (i % 3) * 0.032;
    const stone = new THREE.Mesh(new THREE.DodecahedronGeometry(0.019), gravelMat);
    stone.scale.set(1.2, 0.7, 1.0);
    stone.position.set(-0.18 + Math.cos(angle) * rad, 0.082, Math.sin(angle) * rad);
    stone.rotation.set(i, i * 0.7, 0);
    flowerRoot.add(stone);
  }

  const antiqueBronzeMat = new THREE.MeshStandardMaterial({
    color: '#8C6D46',
    metalness: 0.84,
    roughness: 0.28,
  });
  const magRootCollar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.028, 0.044, 0.055, 20),
    antiqueBronzeMat
  );
  magRootCollar.position.set(-0.18, 0.098, 0);
  flowerRoot.add(magRootCollar);

  // 右腔：拉丝古铜圆形东方茶席落盏垫
  const teaCoasterRim = new THREE.Mesh(
    new THREE.CylinderGeometry(0.132, 0.132, 0.018, 32),
    new THREE.MeshStandardMaterial({ color: '#14171D', roughness: 0.85 })
  );
  teaCoasterRim.position.set(0.19, 0.072, 0);
  const teaCoasterDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.122, 0.122, 0.022, 32),
    antiqueBronzeMat
  );
  teaCoasterDisc.position.set(0.19, 0.076, 0);
  flowerRoot.add(teaCoasterRim, teaCoasterDisc);

  // 2) 翠绿仿生微弯花莛 + 3 片锯齿感鼠尾草绿真叶 + 右侧微垂蓝花苞
  const stemMat = new THREE.MeshStandardMaterial({ color: '#5E8C61', roughness: 0.65 });
  const mainStemCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.18, 0.11, 0),
    new THREE.Vector3(-0.19, 0.27, -0.02),
    new THREE.Vector3(-0.14, 0.42, 0.02),
    new THREE.Vector3(-0.1, 0.49, 0.05),
  ]);
  const mainStem = new THREE.Mesh(
    new THREE.TubeGeometry(mainStemCurve, 20, 0.013, 10, false),
    stemMat
  );
  flowerRoot.add(mainStem);

  // 侧生微垂幽蓝花苞茎
  const budStemCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.16, 0.12, 0.01),
    new THREE.Vector3(-0.04, 0.25, 0.03),
    new THREE.Vector3(0.05, 0.3, 0.04),
    new THREE.Vector3(0.09, 0.24, 0.05),
  ]);
  const budStem = new THREE.Mesh(
    new THREE.TubeGeometry(budStemCurve, 18, 0.009, 8, false),
    stemMat
  );
  const sideBud = new THREE.Mesh(
    new THREE.SphereGeometry(0.038, 16, 16),
    new THREE.MeshStandardMaterial({ map: petalTex, roughness: 0.42 })
  );
  sideBud.scale.set(0.75, 1.35, 0.75);
  sideBud.position.set(0.095, 0.215, 0.05);
  sideBud.rotation.z = -0.45;
  flowerRoot.add(budStem, sideBud);

  // 3 片舒展羽裂感鼠尾草绿叶
  const leafMat = new THREE.MeshStandardMaterial({
    color: '#63966A',
    roughness: 0.58,
    side: THREE.DoubleSide,
  });
  for (const [rotY, tiltZ, len] of [
    [-2.4, 0.52, 0.18],
    [0.7, -0.48, 0.16],
    [2.3, 0.45, 0.15],
  ]) {
    const leafPivot = new THREE.Group();
    leafPivot.position.set(-0.18, 0.13, 0);
    leafPivot.rotation.y = rotY;
    const leafMesh = new THREE.Mesh(new THREE.SphereGeometry(0.05, 14, 10), leafMat);
    leafMesh.scale.set(len / 0.05, 0.14, 0.62);
    leafMesh.position.set(len * 0.72, 0.04, 0);
    leafMesh.rotation.z = tiltZ;
    leafPivot.add(leafMesh);
    flowerRoot.add(leafPivot);
  }

  // 3) 喜马拉雅冰川蓝大花绿绒蒿开放碗状花冠（微俯面向观众 + 5 片向外舒展的丝绸扇形花瓣 + 青瓷果荚 + 18 根暖金群蕊）
  const blossomHead = new THREE.Group();
  blossomHead.position.set(-0.1, 0.49, 0.055);
  blossomHead.rotation.x = 0.88;
  blossomHead.rotation.z = -0.14;
  flowerRoot.add(blossomHead);

  const petalMat = new THREE.MeshPhysicalMaterial({
    map: petalTex,
    roughness: 0.34,
    metalness: 0.02,
    clearcoat: 0.2,
    sheen: 0.65,
    sheenColor: new THREE.Color('#C4E6FF'),
    side: THREE.DoubleSide,
  });

  // 自定义向外舒展微卷的绿绒蒿扇形凹碗花瓣曲面（基部在原点深靛紫，向外上方敞开呈冰川蓝碗状）
  function createOpenPoppyPetalGeometry(): THREE.BufferGeometry {
    const radialSegs = 12;
    const angularSegs = 14;
    const positions: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];

    for (let ir = 0; ir <= radialSegs; ir++) {
      const vr = ir / radialSegs; // 0 = 花心基部, 1 = 花瓣外缘
      const radius = 0.018 + vr * 0.165;
      // 碗状向上微捧曲线 + 花瓣边缘自然舒展微外翻
      const cupY = Math.pow(vr, 1.35) * 0.085 - Math.pow(vr, 3.2) * 0.018;
      // 扇形张角在中部最饱满，基部收窄，顶端圆润
      const halfAngle = (0.28 + Math.sin(vr * Math.PI * 0.82) * 0.52);

      for (let ia = 0; ia <= angularSegs; ia++) {
        const ua = ia / angularSegs;
        const theta = (ua - 0.5) * 2 * halfAngle;
        // 轻微横向内凹弧度 + 外缘丝绸自然微波浪皱褶
        const lateralCup = (1 - Math.pow((ua - 0.5) * 2, 2)) * -0.014 * vr;
        const ruffle = Math.sin(ua * Math.PI * 5) * 0.004 * vr * vr;

        const px = Math.sin(theta) * radius;
        const pz = Math.cos(theta) * radius;
        const py = cupY + lateralCup + ruffle;

        positions.push(px, py, pz);
        uvs.push(ua, 1 - vr); // texture 底部 (v=0 -> 1-vr=1? 注意 canvas y=250 是深靛紫 -> uv.y=0 对应底部深靛紫！)
      }
    }

    // 修正 UV.y 使花心基部 (vr=0) 采样 canvas 底部深靛紫 (uv.y = 0.04)，外缘采样顶部冰川浅蓝 (uv.y = 0.98)
    for (let k = 1; k < uvs.length; k += 2) {
      const vr = 1 - uvs[k];
      uvs[k] = 0.04 + vr * 0.94;
    }

    const stride = angularSegs + 1;
    for (let ir = 0; ir < radialSegs; ir++) {
      for (let ia = 0; ia < angularSegs; ia++) {
        const a = ir * stride + ia;
        const b = a + 1;
        const c = a + stride;
        const d = c + 1;
        indices.push(a, c, b, b, c, d);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  const openPetalGeo = createOpenPoppyPetalGeometry();
  const petalPivots: THREE.Group[] = [];

  for (let i = 0; i < 5; i++) {
    const pPivot = new THREE.Group();
    pPivot.rotation.y = (i / 5) * Math.PI * 2;
    const pMesh = new THREE.Mesh(openPetalGeo, petalMat);
    // 轻微错落层叠避免 Z-fighting，更显真实层叠花瓣感
    pMesh.position.y = (i % 2) * 0.003;
    pPivot.add(pMesh);
    blossomHead.add(pPivot);
    petalPivots.push(pPivot);
  }

  // 中央青瓷绿棱柱果荚
  const pistilCapsule = new THREE.Mesh(
    new THREE.SphereGeometry(0.032, 16, 16),
    new THREE.MeshStandardMaterial({ color: '#B7D7B8', roughness: 0.45 })
  );
  pistilCapsule.scale.set(0.85, 1.35, 0.85);
  pistilCapsule.position.y = 0.035;
  blossomHead.add(pistilCapsule);

  // 环绕果荚的 18 根 2400K 发光暖金花丝与花药
  const stamenFilamentMat = new THREE.MeshStandardMaterial({
    color: '#E5A93C',
    emissive: '#FFAE34',
    emissiveIntensity: 0.55,
    roughness: 0.35,
  });
  const stamenAntherMat = new THREE.MeshStandardMaterial({
    color: '#FFE082',
    emissive: '#FFC145',
    emissiveIntensity: 0.95,
  });
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    const r = 0.042 + (i % 2) * 0.012;
    const fil = new THREE.Mesh(
      new THREE.CylinderGeometry(0.0025, 0.0025, 0.055, 6),
      stamenFilamentMat
    );
    fil.position.set(Math.cos(a) * r, 0.028, Math.sin(a) * r);
    fil.rotation.z = -Math.cos(a) * 0.36;
    fil.rotation.x = Math.sin(a) * 0.36;
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.0065, 8, 8), stamenAntherMat);
    tip.position.set(Math.cos(a) * (r + 0.012), 0.055, Math.sin(a) * (r + 0.012));
    blossomHead.add(fil, tip);
  }

  enableShadowsRecursively(flowerRoot, true, true);
  tagInteractiveGroup(flowerRoot, 'electronic-flower', pickables);
  interactiveRoots.set('electronic-flower', flowerRoot);
  anchorOffsets.set('electronic-flower', new THREE.Vector3(-0.04, 0.68, 0));

  // ---------- 作品 D：`digital-twin` — 墙面左上 3D 立体建筑浮雕沙盘（《网上天商 · 天津商业大学 3D 校园地图》） ----------
  const mapRoot = new THREE.Group();
  mapRoot.position.set(-1.54, 2.02, -0.85);
  scene.add(mapRoot);

  // 温润原木立体沙盘外框
  const mapFrameOuter = new THREE.Mesh(
    createRoundedBoxGeometry(1.66, 1.1, 0.07, 0.04, 0.012),
    oakDarkMat
  );
  const mapBoard = new THREE.Mesh(
    new THREE.PlaneGeometry(1.52, 0.96),
    new THREE.MeshStandardMaterial({ map: tucMapTex, roughness: 0.72 })
  );
  mapBoard.position.z = 0.037;
  mapRoot.add(mapFrameOuter, mapBoard);

  // 真实 3D 镜面树脂水系（西侧北湖、南湖双子湖 + 中北青年湖）
  const lakeWaterMat = new THREE.MeshPhysicalMaterial({
    color: '#2E90EB',
    roughness: 0.08,
    metalness: 0.1,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });
  const northLake = new THREE.Mesh(
    createRoundedBoxGeometry(0.3, 0.25, 0.018, 0.07, 0.004),
    lakeWaterMat
  );
  northLake.position.set(-0.42, 0.09, 0.044);
  const southLake = new THREE.Mesh(
    createRoundedBoxGeometry(0.28, 0.17, 0.018, 0.06, 0.004),
    lakeWaterMat
  );
  southLake.position.set(-0.42, -0.2, 0.044);
  const youthLake = new THREE.Mesh(
    createRoundedBoxGeometry(0.18, 0.16, 0.018, 0.05, 0.004),
    lakeWaterMat
  );
  youthLake.position.set(-0.02, 0.22, 0.044);
  mapRoot.add(northLake, southLake, youthLake);

  // 2 座立体椭圆形绿茵田径运动场
  const trackMat = new THREE.MeshStandardMaterial({ color: '#D97757', roughness: 0.6 });
  const turfMat = new THREE.MeshStandardMaterial({ color: '#34C759', roughness: 0.7 });
  for (const [sx, sy] of [
    [-0.18, 0.24],
    [0.01, -0.14],
  ]) {
    const stadiumRim = new THREE.Mesh(
      createRoundedBoxGeometry(0.11, 0.22, 0.02, 0.05, 0.003),
      trackMat
    );
    stadiumRim.position.set(sx, sy, 0.045);
    const stadiumField = new THREE.Mesh(
      createRoundedBoxGeometry(0.07, 0.15, 0.024, 0.03, 0.002),
      turfMat
    );
    stadiumField.position.set(sx, sy, 0.046);
    mapRoot.add(stadiumRim, stadiumField);
  }

  // 立体微缩凸起浅蓝校园建筑楼群（含 91 号新图书馆核心体块与教学楼矩阵）
  const bldgMainMat = new THREE.MeshStandardMaterial({ color: '#7FB5E6', roughness: 0.42 });
  const bldgLibraryMat = new THREE.MeshStandardMaterial({ color: '#F5F7FA', roughness: 0.35 });
  // 91 号新图书馆地标
  const library91 = new THREE.Mesh(
    createRoundedBoxGeometry(0.17, 0.14, 0.055, 0.015, 0.004),
    bldgLibraryMat
  );
  library91.position.set(-0.16, -0.11, 0.062);
  mapRoot.add(library91);

  const bldgCoords: [number, number, number, number, number][] = [
    [0.16, 0.26, 0.11, 0.07, 0.038],
    [0.32, 0.26, 0.13, 0.07, 0.042],
    [0.48, 0.24, 0.1, 0.08, 0.036],
    [0.18, 0.08, 0.12, 0.08, 0.044],
    [0.35, 0.08, 0.14, 0.07, 0.038],
    [0.52, 0.09, 0.11, 0.07, 0.035],
    [0.2, -0.12, 0.12, 0.09, 0.04],
    [0.38, -0.12, 0.14, 0.08, 0.045],
    [0.53, -0.13, 0.1, 0.08, 0.036],
    [0.22, -0.29, 0.15, 0.07, 0.036],
    [0.42, -0.29, 0.13, 0.07, 0.038],
    [-0.17, -0.28, 0.16, 0.09, 0.042],
  ];
  for (const [bx, by, bw, bh, bd] of bldgCoords) {
    const bMesh = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), bldgMainMat);
    bMesh.position.set(bx, by, 0.038 + bd / 2);
    mapRoot.add(bMesh);
  }

  // 实时脉冲扫描雷达波圈与 3D 红色定位图钉
  const mapRadarRing = new THREE.Mesh(
    new THREE.RingGeometry(0.05, 0.068, 32),
    new THREE.MeshBasicMaterial({
      color: '#2563EB',
      transparent: true,
      opacity: 0.75,
      side: THREE.DoubleSide,
    })
  );
  mapRadarRing.position.set(-0.16, -0.11, 0.095);
  mapRoot.add(mapRadarRing);

  const pinMat = new THREE.MeshStandardMaterial({ color: '#EF4444', roughness: 0.3 });
  for (const [px, py] of [
    [-0.16, -0.11],
    [-0.42, 0.09],
    [0.35, 0.08],
    [0.62, -0.02],
  ]) {
    const pin = new THREE.Mesh(new THREE.SphereGeometry(0.022, 14, 14), pinMat);
    pin.position.set(px, py, 0.092);
    mapRoot.add(pin);
  }

  enableShadowsRecursively(mapRoot, true, true);
  tagInteractiveGroup(mapRoot, 'digital-twin', pickables);
  interactiveRoots.set('digital-twin', mapRoot);
  anchorOffsets.set('digital-twin', new THREE.Vector3(0, 0.6, 0.12));

  // ---------- 作品 E：`ai-prompts` — 书桌左后 3D 鎏金古典艺术画框（《白屿收藏馆 · ISLE BLANC》） ----------
  const frameRoot = new THREE.Group();
  frameRoot.position.set(-1.68, 0.96, -0.28);
  frameRoot.rotation.y = 0.28;
  scene.add(frameRoot);

  const museumGoldMat = new THREE.MeshStandardMaterial({
    color: '#C79B52',
    metalness: 0.78,
    roughness: 0.28,
  });
  const frameTiltRig = new THREE.Group();
  frameTiltRig.position.set(0, 0.29, 0);
  frameTiltRig.rotation.x = -0.15;

  // 双层古典阶梯鎏金画框
  const outerGoldFrame = new THREE.Mesh(
    createRoundedBoxGeometry(0.74, 0.56, 0.052, 0.03, 0.012),
    museumGoldMat
  );
  const innerGoldTrim = new THREE.Mesh(
    createRoundedBoxGeometry(0.65, 0.47, 0.058, 0.018, 0.006),
    new THREE.MeshStandardMaterial({ color: '#EAE2D3', roughness: 0.6 })
  );
  const artPaintingPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(0.6, 0.43),
    new THREE.MeshStandardMaterial({
      map: isleBlancScreen.texture,
      roughness: 0.42,
    })
  );
  artPaintingPlane.position.z = 0.031;

  // 背部支撑支架
  const easelStrut = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.42, 0.025),
    oakDarkMat
  );
  easelStrut.position.set(0, -0.05, -0.1);
  easelStrut.rotation.x = 0.36;

  frameTiltRig.add(outerGoldFrame, innerGoldTrim, artPaintingPlane, easelStrut);
  frameRoot.add(frameTiltRig);
  enableShadowsRecursively(frameRoot, true, true);

  tagInteractiveGroup(frameRoot, 'ai-prompts', pickables);
  interactiveRoots.set('ai-prompts', frameRoot);
  anchorOffsets.set('ai-prompts', new THREE.Vector3(0, 0.62, 0));

  // ==================== 6. 灵魂主角：3D 年轻创作者 + 可 180° 丝滑旋转座椅 (`creator`) ====================
  const creatorRoot = new THREE.Group();
  creatorRoot.position.set(0, 0, 1.05);
  scene.add(creatorRoot);

  const chairMetalMat = new THREE.MeshStandardMaterial({
    color: '#475569',
    metalness: 0.65,
    roughness: 0.32,
  });
  const chairFabricMat = new THREE.MeshStandardMaterial({
    color: '#5B7296',
    roughness: 0.72,
  });

  // 固定在地面上的五星滑轮椅底座与气压杆
  const chairBaseGroup = new THREE.Group();
  const gasCylinder = new THREE.Mesh(
    new THREE.CylinderGeometry(0.036, 0.042, 0.36, 16),
    chairMetalMat
  );
  gasCylinder.position.y = 0.24;
  chairBaseGroup.add(gasCylinder);

  for (let i = 0; i < 5; i++) {
    const legPivot = new THREE.Group();
    legPivot.rotation.y = (i / 5) * Math.PI * 2;
    const legBar = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.032, 0.32), chairMetalMat);
    legBar.position.set(0, 0.065, 0.15);
    legBar.rotation.x = 0.08;
    const caster = new THREE.Mesh(
      new THREE.CylinderGeometry(0.028, 0.028, 0.026, 12),
      new THREE.MeshStandardMaterial({ color: '#1E293B', roughness: 0.6 })
    );
    caster.rotation.z = Math.PI / 2;
    caster.position.set(0, 0.03, 0.29);
    legPivot.add(legBar, caster);
    chairBaseGroup.add(legPivot);
  }
  creatorRoot.add(chairBaseGroup);

  // 可 180° 旋转的上半部转椅 + 3D 主角刚体（默认 rotation.y = Math.PI 背对镜头面向书桌，点击后旋转至 0 面向镜头挥手！）
  const swivelRig = new THREE.Group();
  swivelRig.position.y = 0.44;
  swivelRig.rotation.y = Math.PI;
  creatorRoot.add(swivelRig);

  // 坐垫与低靠背（靠背刻意做成时尚半腰人体工学支撑，使背影能清晰露出主角标志性的红色连帽卫衣兜帽！）
  const seatCushionGeo = createRoundedBoxGeometry(0.48, 0.44, 0.075, 0.08, 0.018);
  seatCushionGeo.rotateX(Math.PI / 2);
  const seatCushion = new THREE.Mesh(seatCushionGeo, chairFabricMat);
  seatCushion.position.y = 0.03;

  const chairBackPost = new THREE.Mesh(
    createRoundedBoxGeometry(0.07, 0.26, 0.04, 0.015, 0.005),
    chairMetalMat
  );
  chairBackPost.position.set(0, 0.14, -0.21);

  const chairLumbarBack = new THREE.Mesh(
    createRoundedBoxGeometry(0.44, 0.24, 0.065, 0.07, 0.015),
    chairFabricMat
  );
  chairLumbarBack.position.set(0, 0.25, -0.22);
  swivelRig.add(seatCushion, chairBackPost, chairLumbarBack);

  // 3D 主角身体（局部 +Z 为人物正脸方向！）
  const bodyGroup = new THREE.Group();
  swivelRig.add(bodyGroup);

  const skinMat = new THREE.MeshStandardMaterial({ color: '#FAD1AC', roughness: 0.62 });
  const redHoodieMat = new THREE.MeshStandardMaterial({ color: '#DF3B36', roughness: 0.64 });
  const redDarkMat = new THREE.MeshStandardMaterial({ color: '#B82725', roughness: 0.68 });
  const creamTeeMat = new THREE.MeshStandardMaterial({ color: '#FAF3E3', roughness: 0.72 });
  const denimMat = new THREE.MeshStandardMaterial({ color: '#374B73', roughness: 0.78 });
  const hairBlackMat = new THREE.MeshStandardMaterial({ color: '#1B1E2B', roughness: 0.56 });

  // 坐姿牛仔裤双腿（向局部 +Z 伸出并自然垂下小腿）
  for (const lx of [-0.1, 0.1]) {
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.18, 8, 14), denimMat);
    thigh.rotation.x = Math.PI / 2;
    thigh.position.set(lx, 0.09, 0.11);
    const calf = new THREE.Mesh(new THREE.CapsuleGeometry(0.058, 0.19, 8, 14), denimMat);
    calf.position.set(lx, -0.07, 0.22);
    const shoe = new THREE.Mesh(
      createRoundedBoxGeometry(0.11, 0.07, 0.17, 0.025, 0.008),
      new THREE.MeshStandardMaterial({ color: '#F8FAFC', roughness: 0.45 })
    );
    shoe.position.set(lx, -0.21, 0.25);
    bodyGroup.add(thigh, calf, shoe);
  }

  // 躯干：复古朱红敞开连帽卫衣 + 正面露出的暖米白内搭 T 恤 + 背部立体红色连帽兜帽
  const torsoGroup = new THREE.Group();
  torsoGroup.position.set(0, 0.26, 0);
  bodyGroup.add(torsoGroup);

  const hoodieTorso = new THREE.Mesh(
    createRoundedBoxGeometry(0.36, 0.34, 0.22, 0.07, 0.02),
    redHoodieMat
  );
  // 正面敞开露出的暖米白 T 恤胸口
  const innerCreamShirt = new THREE.Mesh(
    createRoundedBoxGeometry(0.16, 0.31, 0.04, 0.025, 0.006),
    creamTeeMat
  );
  innerCreamShirt.position.set(0, 0.005, 0.098);

  // 背面自然垂落的 3D 红色兜帽（背对镜头时一眼可见的标志性轮廓！）
  const backHood = new THREE.Mesh(new THREE.SphereGeometry(0.13, 18, 14), redDarkMat);
  backHood.scale.set(1.12, 0.78, 0.68);
  backHood.position.set(0, 0.11, -0.105);

  torsoGroup.add(hoodieTorso, innerCreamShirt, backHood);

  // 左臂与右臂：以肩关节为旋转轴心（避免挥手时肩膀脱节！）
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.2, 0.12, 0.01);
  const leftSleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.17, 8, 14), redHoodieMat);
  leftSleeve.position.set(0, -0.09, 0);
  const leftHand = new THREE.Mesh(new THREE.SphereGeometry(0.044, 14, 14), skinMat);
  leftHand.position.set(0, -0.2, 0);
  leftArmPivot.add(leftSleeve, leftHand);
  torsoGroup.add(leftArmPivot);

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.2, 0.12, 0.01);
  const rightSleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.17, 8, 14), redHoodieMat);
  rightSleeve.position.set(0, -0.09, 0);
  const rightHand = new THREE.Mesh(new THREE.SphereGeometry(0.046, 14, 14), skinMat);
  rightHand.position.set(0, -0.2, 0);
  rightArmPivot.add(rightSleeve, rightHand);
  torsoGroup.add(rightArmPivot);

  // 头部与参考图同款多层次蓬松碎刘海黑短发 + 清俊清晰五官
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.31, 0.01);
  torsoGroup.add(headGroup);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.058, 0.08, 16), skinMat);
  neck.position.y = -0.09;
  const headSphere = new THREE.Mesh(new THREE.SphereGeometry(0.165, 28, 24), skinMat);
  headSphere.scale.set(0.96, 1.02, 0.95);
  // 双耳
  const earL = new THREE.Mesh(new THREE.SphereGeometry(0.034, 12, 12), skinMat);
  earL.position.set(-0.158, -0.01, 0);
  const earR = earL.clone();
  earR.position.x = 0.158;
  headGroup.add(neck, headSphere, earL, earR);

  // 立体蓬松漆黑短发（留出清爽额头与眉眼，俯视镜头下五官亦 100% 清晰可见）
  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.174, 26, 22, 0, Math.PI * 2, 0, Math.PI * 0.54),
    hairBlackMat
  );
  hairCap.position.set(0, 0.025, -0.018);
  hairCap.rotation.x = -0.34;
  headGroup.add(hairCap);

  const hairBackLower = new THREE.Mesh(
    new THREE.SphereGeometry(0.165, 22, 18),
    hairBlackMat
  );
  hairBackLower.scale.set(0.97, 0.88, 0.8);
  hairBackLower.position.set(0, -0.008, -0.048);
  headGroup.add(hairBackLower);

  // 顶部与两鬓立体蓬松翘发簇
  const tuftSpecs: [number, number, number, number, number, number][] = [
    [0, 0.185, 0.01, 0.052, 0.1, 0.18],
    [-0.085, 0.168, 0.0, 0.048, 0.095, -0.45],
    [0.085, 0.168, 0.0, 0.048, 0.095, 0.45],
    [-0.145, 0.088, -0.02, 0.042, 0.095, -0.82],
    [0.145, 0.088, -0.02, 0.042, 0.095, 0.82],
    [0, 0.14, -0.12, 0.055, 0.105, 0],
  ];
  for (const [tx, ty, tz, r, h, rz] of tuftSpecs) {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(r, h, 8), hairBlackMat);
    cone.position.set(tx, ty, tz);
    cone.rotation.z = rz;
    if (tz < -0.05) cone.rotation.x = -0.55;
    headGroup.add(cone);
  }

  // 额前利落碎刘海（不遮挡剑眉与双眸）
  for (let b = -2; b <= 2; b++) {
    const bang = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.074, 7), hairBlackMat);
    bang.position.set(b * 0.046, 0.108, 0.136 - Math.abs(b) * 0.01);
    bang.rotation.x = Math.PI - 0.36;
    bang.rotation.z = b * 0.11;
    headGroup.add(bang);
  }

  // 正面清俊五官（剑眉 + 明亮深黑眼眸 + 眼神白高光点 + 亲切微笑）
  const eyeMat = new THREE.MeshBasicMaterial({ color: '#181A24' });
  const catchlightMat = new THREE.MeshBasicMaterial({ color: '#FFFFFF' });
  for (const side of [-1, 1]) {
    // 剑眉
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.054, 0.013, 0.014), hairBlackMat);
    brow.position.set(side * 0.058, 0.042, 0.151);
    brow.rotation.z = -side * 0.1;
    // 眼睛
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.025, 16, 16), eyeMat);
    eye.scale.set(1.0, 1.18, 0.45);
    eye.position.set(side * 0.056, 0.004, 0.154);
    // 眼神高光点
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 8), catchlightMat);
    glint.position.set(side * 0.056 - 0.007, 0.014, 0.164);
    // 柔和腮红
    const blush = new THREE.Mesh(
      new THREE.CircleGeometry(0.019, 12),
      new THREE.MeshBasicMaterial({ color: '#F59E94', transparent: true, opacity: 0.48 })
    );
    blush.position.set(side * 0.09, -0.03, 0.147);
    blush.rotation.y = side * 0.35;
    headGroup.add(brow, eye, glint, blush);
  }

  // 自信微笑嘴线
  const smileCurve = new THREE.TorusGeometry(0.028, 0.005, 8, 16, Math.PI * 0.78);
  const smileMesh = new THREE.Mesh(
    smileCurve,
    new THREE.MeshBasicMaterial({ color: '#9C4A3B' })
  );
  smileMesh.position.set(0, -0.042, 0.154);
  smileMesh.rotation.z = Math.PI * 1.11;
  headGroup.add(smileMesh);

  enableShadowsRecursively(creatorRoot, true, true);
  tagInteractiveGroup(creatorRoot, 'creator', pickables);
  interactiveRoots.set('creator', creatorRoot);
  anchorOffsets.set('creator', new THREE.Vector3(0, 1.22, 0));

  // ==================== 7. 地面/墙面选中发光光环（悬停任意 3D 物件时精准浮现） ====================
  const hoverRing = new THREE.Mesh(
    new THREE.RingGeometry(0.24, 0.285, 48),
    new THREE.MeshBasicMaterial({
      color: '#FFFFFF',
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    })
  );
  hoverRing.rotation.x = -Math.PI / 2;
  hoverRing.visible = false;
  scene.add(hoverRing);

  // 记录各交互组基准 Y 以实现丝滑悬停微上浮动画
  const basePositions = new Map<SceneTargetId, number>();
  for (const [id, obj] of interactiveRoots.entries()) {
    basePositions.set(id, obj.position.y);
  }

  // ==================== 8. 三时段 3D 灯光与环境氛围切换 ====================
  const setTimeMode = (mode: RoomTimeMode) => {
    if (mode === 'morning') {
      scene.environmentIntensity = 0.68;
      hemiLight.color.set('#FFFFFF');
      hemiLight.groundColor.set('#BCE0D4');
      hemiLight.intensity = 0.98;
      keyLight.color.set('#FFFDF6');
      keyLight.intensity = 2.05;
      keyLight.position.set(3.8, 5.6, 4.2);
      fillLight.color.set('#CDE8FF');
      fillLight.intensity = 0.65;
      deskLampLight.intensity = 0;
      lampBulbMat.emissiveIntensity = 0.2;
      flowerCoreLight.intensity = 0.35;
      plinthMat.color.set('#D7EDE5');
      wallMat.color.set('#ECF7F2');
      wainscotMat.color.set('#F5ECDD');
      winSkyMat.color.set('#7DD3FC');
      celestialMat.color.set('#FFF3A1');
      winHillMat.color.set('#5AC496');
      cloudMat.color.set('#FFFFFF');
    } else if (mode === 'sunset') {
      scene.environmentIntensity = 0.56;
      hemiLight.color.set('#FFD6B0');
      hemiLight.groundColor.set('#C99682');
      hemiLight.intensity = 0.85;
      keyLight.color.set('#FF9E5E');
      keyLight.intensity = 2.15;
      keyLight.position.set(4.8, 3.4, 3.6);
      fillLight.color.set('#F4A896');
      fillLight.intensity = 0.52;
      deskLampLight.intensity = 1.65;
      lampBulbMat.emissiveIntensity = 1.1;
      flowerCoreLight.intensity = 0.75;
      plinthMat.color.set('#EED0BC');
      wallMat.color.set('#FBE9DC');
      wainscotMat.color.set('#EED5BE');
      winSkyMat.color.set('#FF9A76');
      celestialMat.color.set('#FFD166');
      winHillMat.color.set('#9E6B7B');
      cloudMat.color.set('#FFE6C7');
    } else {
      scene.environmentIntensity = 0.32;
      hemiLight.color.set('#6888C8');
      hemiLight.groundColor.set('#1E2942');
      hemiLight.intensity = 0.55;
      keyLight.color.set('#7EA6F4');
      keyLight.intensity = 0.88;
      keyLight.position.set(-3.2, 5.0, 3.8);
      fillLight.color.set('#3E568A');
      fillLight.intensity = 0.42;
      deskLampLight.intensity = 3.2;
      lampBulbMat.emissiveIntensity = 1.8;
      flowerCoreLight.intensity = 1.25;
      plinthMat.color.set('#222E4A');
      wallMat.color.set('#2E3D61');
      wainscotMat.color.set('#3A486B');
      winSkyMat.color.set('#1A264D');
      celestialMat.color.set('#FFE885');
      winHillMat.color.set('#22355C');
      cloudMat.color.set('#4D669E');
    }
  };
  setTimeMode('morning');

  // ==================== 9. 60fps 实时空间微动画更新 ====================
  let currentSwivelY = Math.PI;
  let armRaiseProgress = 0;

  const updateFrame = (
    timeSec: number,
    dtSec: number,
    hovered: SceneTargetId | null,
    characterPhase: CharacterPhase
  ) => {
    const dt = Math.min(0.06, Math.max(0.001, dtSec));

    // 1. 更新破界匹克球 3D 实时显示器动画 & 白屿收藏馆画框轮播
    pickleballScreen.update(timeSec);
    isleBlancScreen.update(timeSec);

    // 2. 窗外 3D 云朵飘浮（严格约束在窗框内 [-0.42, +0.42]）+ 咖啡杯 3D 蒸汽上升
    cloudGroup1.position.x = -0.42 + ((timeSec * 0.045) % 0.84);
    cloudGroup2.position.x = -0.42 + ((timeSec * 0.032 + 0.42) % 0.84);

    for (let i = 0; i < steamPuffs.length; i++) {
      const puff = steamPuffs[i];
      const cycle = (timeSec * 0.55 + i * 0.33) % 1;
      puff.position.y = 1.15 + cycle * 0.22;
      puff.position.x = 1.68 + Math.sin(timeSec * 2.4 + i) * 0.018;
      const s = 0.7 + cycle * 0.75;
      puff.scale.setScalar(s);
      (puff.material as THREE.MeshStandardMaterial).opacity = Math.sin(cycle * Math.PI) * 0.42;
    }

    // 3. 息生 E-FLOWER 冰川蓝绿绒蒿柔和呼吸舒展 + REMOD 底座冰蓝呼吸灯 + 天商地图雷达波
    const flowerBreath = Math.sin(timeSec * 1.9) * 0.055;
    for (let i = 0; i < petalPivots.length; i++) {
      petalPivots[i].children[0].rotation.x = flowerBreath;
    }
    blossomHead.rotation.z = -0.14 + Math.sin(timeSec * 1.4) * 0.025;
    (dockLed.material as THREE.MeshStandardMaterial).emissiveIntensity =
      0.85 + Math.sin(timeSec * 3.2) * 0.45;

    const radarCycle = (timeSec * 0.75) % 1;
    const radarScale = 0.65 + radarCycle * 1.9;
    mapRadarRing.scale.setScalar(radarScale);
    (mapRadarRing.material as THREE.MeshBasicMaterial).opacity = (1 - radarCycle) * 0.8;

    // 4. 悬停物件柔和 3D 悬浮抬升与底部高光环跟随
    for (const [id, obj] of interactiveRoots.entries()) {
      const baseY = basePositions.get(id) ?? obj.position.y;
      const isHov = hovered === id;
      const lift = isHov && id !== 'creator' && id !== 'window' && id !== 'digital-twin' ? 0.045 : 0;
      obj.position.y += (baseY + lift - obj.position.y) * (1 - Math.exp(-dt * 14));
    }

    if (hovered) {
      const targetObj = interactiveRoots.get(hovered);
      if (targetObj) {
        hoverRing.visible = true;
        const ringMat = hoverRing.material as THREE.MeshBasicMaterial;
        ringMat.opacity = 0.55 + Math.sin(timeSec * 6) * 0.2;

        if (hovered === 'digital-twin' || hovered === 'window') {
          hoverRing.rotation.x = 0;
          hoverRing.position.set(targetObj.position.x, targetObj.position.y, targetObj.position.z + 0.1);
          hoverRing.scale.setScalar(hovered === 'digital-twin' ? 2.4 : 2.1);
        } else if (hovered === 'creator') {
          hoverRing.rotation.x = -Math.PI / 2;
          hoverRing.position.set(creatorRoot.position.x, 0.012, creatorRoot.position.z);
          hoverRing.scale.setScalar(1.45);
        } else {
          hoverRing.rotation.x = -Math.PI / 2;
          hoverRing.position.set(targetObj.position.x, 0.968, targetObj.position.z);
          hoverRing.scale.setScalar(hovered === 'pickleball' ? 1.85 : 1.35);
        }
      }
    } else {
      hoverRing.visible = false;
    }

    // 5. 灵魂主角 180° 转椅丝滑转向 + 打字/高举右手挥手帧动画
    const wantFront =
      characterPhase === 'turning-to-front' || characterPhase === 'greeting-front';
    const targetSwivelY = wantFront ? 0 : Math.PI;
    currentSwivelY += (targetSwivelY - currentSwivelY) * (1 - Math.exp(-dt * 11.5));
    swivelRig.rotation.y = currentSwivelY;

    const targetArmRaise = wantFront ? 1 : 0;
    armRaiseProgress += (targetArmRaise - armRaiseProgress) * (1 - Math.exp(-dt * 12));

    // 自然呼吸 + 转过身时自然微抬头望向俯视镜头，使眉眼与微笑 100% 清晰亲切
    torsoGroup.position.y = 0.26 + Math.sin(timeSec * 2.6) * 0.008;
    headGroup.rotation.x = -0.26 * armRaiseProgress;

    if (armRaiseProgress > 0.05) {
      // 转身面向面试官：肩关节无缝高举右手热情左右挥手！
      const wave = Math.sin(timeSec * 8.5) * 0.36 * armRaiseProgress;
      rightArmPivot.rotation.x = -0.95 * (1 - armRaiseProgress) - 2.62 * armRaiseProgress;
      rightArmPivot.rotation.z = (-0.32 + wave) * armRaiseProgress;
      leftArmPivot.rotation.x = -0.95 * (1 - armRaiseProgress) - 0.32 * armRaiseProgress;
      headGroup.rotation.z = Math.sin(timeSec * 3.2) * 0.05 * armRaiseProgress;
    } else {
      // 背坐专注敲键盘双臂微动
      const typeL = Math.sin(timeSec * 11) * 0.07;
      const typeR = Math.cos(timeSec * 11) * 0.07;
      leftArmPivot.rotation.x = -0.98 + typeL;
      rightArmPivot.rotation.x = -0.98 + typeR;
      rightArmPivot.rotation.z = 0;
      headGroup.rotation.z = 0;
    }
  };

  const getAnchorWorldPosition = (
    id: SceneTargetId,
    out = new THREE.Vector3()
  ): THREE.Vector3 => {
    const root = interactiveRoots.get(id);
    if (!root) return out.set(0, 1.4, 0);
    const offset = anchorOffsets.get(id) ?? new THREE.Vector3(0, 0.5, 0);
    return out.copy(root.position).add(offset);
  };

  const dispose = () => {
    pmrem.dispose();
    envTex.dispose();
    oakTex.dispose();
    petalTex.dispose();
    remodTex.dispose();
    tucMapTex.dispose();
    pickleballScreen.texture.dispose();
    isleBlancScreen.texture.dispose();
    scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) m.dispose();
      }
    });
  };

  return {
    scene,
    interactiveRoots,
    pickables,
    getAnchorWorldPosition,
    setTimeMode,
    updateFrame,
    dispose,
  };
}
