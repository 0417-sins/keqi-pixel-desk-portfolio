import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import {
  advanceDialoguePage,
  createInitialCharacterState,
  tickCharacterState,
  toggleCharacterGreeting,
  TURN_DURATION_MS,
} from '../src/core/characterState';
import { formatInSiteWorkHash, parseInSiteWorkHash } from '../src/core/inSiteRoute';
import { normalizeSafeUrl, resolveEffectiveWorkUrl } from '../src/core/linkManager';
import { CREATOR_PROFILE, DESK_WORKS } from '../src/data/deskWorks';
import { getNextTimeMode, ROOM_PALETTES } from '../src/pixel/palette';
import { buildDeskDiorama } from '../src/three/buildDeskDiorama';
import { VoxelGrid } from '../src/three/voxelEngine';
import {
  applyOrbitDragDelta,
  applyOrbitZoomDelta,
  createInitialOrbitState,
  DEFAULT_ORBIT_ANGLES,
  isOrbitRotatedAway,
  ORBIT_LIMITS,
  orbitToCartesian,
  stepOrbitState,
} from '../src/three/orbitMath';

describe('3D Front-Hemisphere Bounded Orbit Camera Solver', () => {
  it('places default camera centered in front of the 3D desk with elevated overview', () => {
    const pos = orbitToCartesian(DEFAULT_ORBIT_ANGLES);
    expect(pos.x).toBeCloseTo(0, 5);
    expect(pos.y).toBeGreaterThan(2.4);
    expect(pos.z).toBeGreaterThan(5.2);
    expect(isOrbitRotatedAway(DEFAULT_ORBIT_ANGLES)).toBe(false);
  });

  it('allows smooth rotation around front hemisphere while clamping behind-wall and under-floor angles', () => {
    const draggedRight = applyOrbitDragDelta(DEFAULT_ORBIT_ANGLES, -90, 0);
    expect(draggedRight.azimuth).toBeGreaterThan(0.2);
    expect(orbitToCartesian(draggedRight).x).toBeGreaterThan(1.0);
    expect(isOrbitRotatedAway(draggedRight)).toBe(true);

    const extremeDrag = applyOrbitDragDelta(DEFAULT_ORBIT_ANGLES, 99999, -99999);
    expect(extremeDrag.azimuth).toBe(ORBIT_LIMITS.azimuthMin);
    expect(extremeDrag.polar).toBe(ORBIT_LIMITS.polarMax);

    const extremeUp = applyOrbitDragDelta(DEFAULT_ORBIT_ANGLES, -99999, 99999);
    expect(extremeUp.azimuth).toBe(ORBIT_LIMITS.azimuthMax);
    expect(extremeUp.polar).toBe(ORBIT_LIMITS.polarMin);
  });

  it('clamps zoom distance across repeated wheel ticks and converges smoothly under damping', () => {
    let zoomedIn = DEFAULT_ORBIT_ANGLES;
    let zoomedOut = DEFAULT_ORBIT_ANGLES;
    for (let i = 0; i < 10; i++) {
      zoomedIn = applyOrbitZoomDelta(zoomedIn, -500);
      zoomedOut = applyOrbitZoomDelta(zoomedOut, 500);
    }
    expect(zoomedIn.distance).toBe(ORBIT_LIMITS.distanceMin);
    expect(zoomedOut.distance).toBe(ORBIT_LIMITS.distanceMax);

    let state = createInitialOrbitState();
    state.target = applyOrbitDragDelta(state.target, -120, 40);
    for (let i = 0; i < 60; i++) {
      state = stepOrbitState(state, 0.016);
    }
    expect(state.current.azimuth).toBeCloseTo(state.target.azimuth, 3);
    expect(state.current.polar).toBeCloseTo(state.target.polar, 3);
  });
});

describe('Creator 180° Swivel & Dialogue State Machine', () => {
  it('transitions smoothly from idle-back -> turning-to-front -> greeting-front -> turning-to-back -> idle-back', () => {
    let state = createInitialCharacterState();
    expect(state.phase).toBe('idle-back');

    state = toggleCharacterGreeting(state);
    expect(state.phase).toBe('turning-to-front');

    state = tickCharacterState(state, TURN_DURATION_MS + 10);
    expect(state.phase).toBe('greeting-front');

    for (let i = 0; i < CREATOR_PROFILE.dialoguePages.length; i++) {
      state = advanceDialoguePage(state, CREATOR_PROFILE.dialoguePages.length);
    }
    expect(state.phase).toBe('turning-to-back');

    state = tickCharacterState(state, TURN_DURATION_MS + 10);
    expect(state.phase).toBe('idle-back');
  });

  it('satisfies CREATOR_PROFILE contract with portrait and 3 Chinese dialogue pages', () => {
    expect(CREATOR_PROFILE.portraitSrc).toBe('./assets/creator-portrait.jpg');
    expect(CREATOR_PROFILE.dialoguePages).toHaveLength(3);
    for (const page of CREATOR_PROFILE.dialoguePages) {
      expect(page.speakerMood.trim().length).toBeGreaterThan(0);
      expect(/[\u4e00-\u9fff]/.test(page.text)).toBe(true);
    }
  });
});

describe('Safe Link Manager, All 5 Real Works & Isle Blanc Verification', () => {
  it('validates safe URLs and blocks unsafe schemes', () => {
    expect(normalizeSafeUrl('https://example.com/game')).toBe('https://example.com/game');
    expect(normalizeSafeUrl('localhost:3001/play')).toBe('http://localhost:3001/play');
    expect(normalizeSafeUrl('./sites/pickleball/index.html')).toBe('./sites/pickleball/index.html');
    expect(normalizeSafeUrl('javascript:alert(1)')).toBeNull();
    expect(normalizeSafeUrl('data:text/html,<h1>x</h1>')).toBeNull();
    expect(normalizeSafeUrl('//evil.example/x')).toBeNull();
  });

  it('routes all 5 works cleanly in-site and embeds the authentic ISLE BLANC AI prompts archive', () => {
    const ids = DESK_WORKS.map((w) => w.id);
    expect(ids).toEqual([
      'pickleball',
      'smart-remote',
      'electronic-flower',
      'digital-twin',
      'ai-prompts',
    ]);

    for (const work of DESK_WORKS) {
      const expectedPath = `./sites/${work.id}/index.html`;
      expect(work.url).toBe(expectedPath);
      expect(work.openMode).toBe('in-site');
      expect(resolveEffectiveWorkUrl(work, {})).toBe(expectedPath);
      expect(parseInSiteWorkHash(formatInSiteWorkHash(work.id))).toBe(work.id);
    }

    const aiWork = DESK_WORKS.find((w) => w.id === 'ai-prompts')!;
    expect(aiWork.title).toContain('白屿收藏馆');
    expect(aiWork.title).toContain('ISLE BLANC');
  });

  it('cycles 3 dark synthwave neon palettes cleanly and compiles culled 3D voxel geometry', () => {
    expect(getNextTimeMode('morning')).toBe('sunset');
    expect(getNextTimeMode('sunset')).toBe('night');
    expect(getNextTimeMode('night')).toBe('morning');
    expect(ROOM_PALETTES.morning.label).toContain('暗紫霓虹');

    // 两个相邻体素共享的内侧面必须被精确剔除：2 个方块总暴露面应为 10 个面 (40 个顶点)，而非 12 个面
    const vg = new VoxelGrid();
    vg.set(0, 0, 0, 0xf43f5e);
    vg.set(1, 0, 0, 0x38bdf8);
    const geo = vg.toBufferGeometry({ voxelSize: 0.05 });
    expect(geo.getAttribute('position').count).toBe(40);
    geo.dispose();
  });

  it('renames the campus map work completely to 孪生数字校园 across work metadata and dialogue', () => {
    const mapWork = DESK_WORKS.find((w) => w.id === 'digital-twin')!;
    expect(mapWork.title).toBe('孪生数字校园');
    expect(mapWork.shortLabel).toBe('孪生数字校园');
    expect(mapWork.objectName).toContain('孪生数字校园');

    const serialized = JSON.stringify({ DESK_WORKS, CREATOR_PROFILE });
    expect(serialized).toContain('孪生数字校园');
    expect(serialized).not.toContain('网上天商');
    expect(serialized).not.toContain('天津商业大学');
    expect(serialized).not.toContain('天商 3D');
  });
});

describe('3D Character Hands Zero-Clipping World-Space Kinematic Invariant', () => {
  function installMinimalCanvasStub(): () => void {
    const prevDoc = (globalThis as Record<string, unknown>).document;
    (globalThis as Record<string, unknown>).document = {
      createElement: (tag: string) => {
        if (tag !== 'canvas') return {};
        let w = 64;
        let h = 64;
        return {
          get width() {
            return w;
          },
          set width(v: number) {
            w = v;
          },
          get height() {
            return h;
          },
          set height(v: number) {
            h = v;
          },
          getContext: () => ({
            imageSmoothingEnabled: false,
            fillStyle: '#000',
            fillRect: () => {},
            clearRect: () => {},
            createImageData: (iw: number, ih: number) => ({
              width: iw,
              height: ih,
              data: new Uint8ClampedArray(iw * ih * 4),
            }),
            getImageData: (_x: number, _y: number, iw: number, ih: number) => ({
              width: iw,
              height: ih,
              data: new Uint8ClampedArray(iw * ih * 4),
            }),
            putImageData: () => {},
          }),
        };
      },
    };
    return () => {
      (globalThis as Record<string, unknown>).document = prevDoc;
    };
  }

  it('guarantees both forearms, wrists, palms, and all tapping/clicking fingers never clip into desk, pad, keyboard, or mouse across 160 frames and full swivel transitions', () => {
    const restoreDoc = installMinimalCanvasStub();
    try {
      const diorama = buildDeskDiorama(null);
      const {
        deskTopY,
        padTopY,
        kbTopY,
        mouseTopY,
        mouseButtonTopY,
        deskSlab,
        chairBackrest,
        chairArmrests,
        leftForearm,
        leftPalm,
        leftFingers,
        rightForearm,
        rightPalm,
        rightFingers,
        rightThumb,
      } = diorama.handDebug;

      const box = new THREE.Box3();
      const invDeskParent = new THREE.Matrix4();
      const localMat = new THREE.Matrix4();
      const vTmp = new THREE.Vector3();

      const minYOf = (obj: THREE.Object3D): number => {
        box.setFromObject(obj);
        return box.min.y;
      };

      const computeBoxInDeskRoomSpace = (root: THREE.Object3D): THREE.Box3 => {
        const out = new THREE.Box3();
        invDeskParent.copy(deskSlab.parent!.matrixWorld).invert();
        root.traverse((node) => {
          const mesh = node as THREE.Mesh;
          if (!mesh.isMesh || !mesh.geometry) return;
          const pos = mesh.geometry.getAttribute('position');
          if (!pos) return;
          localMat.multiplyMatrices(invDeskParent, mesh.matrixWorld);
          for (let i = 0; i < pos.count; i++) {
            vTmp.fromBufferAttribute(pos, i).applyMatrix4(localMat);
            out.expandByPoint(vTmp);
          }
        });
        return out;
      };

      const intersectsDesk = (obj: THREE.Object3D): boolean => {
        const deskRoomBox = computeBoxInDeskRoomSpace(deskSlab);
        const objRoomBox = computeBoxInDeskRoomSpace(obj);
        return deskRoomBox.intersectsBox(objRoomBox);
      };

      // 1. 常态连续敲键盘 + 滑移点击鼠标 160 帧全周期采样 (t = 0 .. 8.0s)
      for (let step = 0; step <= 160; step++) {
        const t = step * 0.05;
        diorama.updateFrame(t, 0.05, null, 'idle-back');
        diorama.scene.updateMatrixWorld(true);

        // 左前臂/袖口与手掌必须在桌面、鼠标垫和机械键盘键帽顶面之上
        expect(minYOf(leftForearm)).toBeGreaterThan(kbTopY + 0.004);
        expect(minYOf(leftPalm)).toBeGreaterThan(kbTopY + 0.008);
        for (const lf of leftFingers) {
          expect(minYOf(lf)).toBeGreaterThan(kbTopY);
        }

        // 右前臂/袖口必须在桌面与鼠标垫之上；右手掌覆于鼠标拱顶之上；食指/中指点击绝不穿入鼠标按键面
        expect(minYOf(rightForearm)).toBeGreaterThan(padTopY + 0.015);
        expect(minYOf(rightPalm)).toBeGreaterThan(mouseTopY);
        for (const rf of rightFingers) {
          expect(minYOf(rf)).toBeGreaterThan(mouseButtonTopY);
        }
        expect(minYOf(rightThumb)).toBeGreaterThan(padTopY + 0.015);
        // 电竞椅靠背与双侧扶手在工作态绝不与书桌面板发生碰撞穿模
        expect(intersectsDesk(chairBackrest)).toBe(false);
        for (const arm of chairArmrests) {
          expect(intersectsDesk(arm)).toBe(false);
        }
      }

      // 2. 转椅转身打招呼与转回工作全程 (idle-back -> turning-to-front -> greeting-front -> turning-to-back -> idle-back)
      //    不仅手腕/手掌/手指不得穿入桌面，电竞椅高靠背与扶手在 -135° 旋转全程也必须与书桌实体 0 碰撞！
      const phases = [
        'turning-to-front',
        'greeting-front',
        'turning-to-back',
        'idle-back',
      ] as const;
      let simTime = 8.0;
      for (const ph of phases) {
        for (let k = 0; k < 30; k++) {
          simTime += 0.033;
          diorama.updateFrame(simTime, 0.033, 'creator', ph);
          diorama.scene.updateMatrixWorld(true);

          expect(minYOf(leftForearm)).toBeGreaterThan(deskTopY + 0.01);
          expect(minYOf(leftPalm)).toBeGreaterThan(deskTopY + 0.01);
          expect(minYOf(rightForearm)).toBeGreaterThan(deskTopY + 0.01);
          expect(minYOf(rightPalm)).toBeGreaterThan(deskTopY + 0.01);
          for (const lf of leftFingers) {
            expect(minYOf(lf)).toBeGreaterThan(deskTopY + 0.005);
          }
          for (const rf of rightFingers) {
            expect(minYOf(rf)).toBeGreaterThan(deskTopY + 0.005);
          }
          expect(minYOf(rightThumb)).toBeGreaterThan(deskTopY + 0.005);

          expect(intersectsDesk(chairBackrest)).toBe(false);
          for (const arm of chairArmrests) {
            expect(intersectsDesk(arm)).toBe(false);
          }
        }
      }

      // 3. 半转身中途快速连续双击反向切换边界测试 (turning-to-front 180ms -> turning-to-back 140ms -> turning-to-front 240ms -> turning-to-back)
      const rapidReversals = [
        { phase: 'turning-to-front', frames: 11 },
        { phase: 'turning-to-back', frames: 9 },
        { phase: 'turning-to-front', frames: 15 },
        { phase: 'turning-to-back', frames: 25 },
      ] as const;
      for (const seg of rapidReversals) {
        for (let f = 0; f < seg.frames; f++) {
          simTime += 0.016;
          diorama.updateFrame(simTime, 0.016, 'creator', seg.phase);
          diorama.scene.updateMatrixWorld(true);

          expect(minYOf(leftForearm)).toBeGreaterThan(deskTopY + 0.01);
          expect(minYOf(rightForearm)).toBeGreaterThan(deskTopY + 0.01);
          for (const lf of leftFingers) {
            expect(minYOf(lf)).toBeGreaterThan(deskTopY + 0.005);
          }
          for (const rf of rightFingers) {
            expect(minYOf(rf)).toBeGreaterThan(deskTopY + 0.005);
          }
          expect(minYOf(rightThumb)).toBeGreaterThan(deskTopY + 0.005);
          expect(intersectsDesk(chairBackrest)).toBe(false);
          for (const arm of chairArmrests) {
            expect(intersectsDesk(arm)).toBe(false);
          }
        }
      }

      diorama.dispose();
    } finally {
      restoreDoc();
    }
  });

  it('extracts exact 90° pixel crease edges without coplanar seam clutter and handles empty/degenerate voxel curves', () => {
    // 1. 空网格边界：0 顶点不报错
    const emptyGrid = new VoxelGrid();
    const emptyCrease = emptyGrid.toCreaseGeometry({ voxelSize: 0.05 });
    expect(emptyCrease.getAttribute('position').count).toBe(0);
    emptyCrease.dispose();

    // 2. 单个孤立体素：立方体 12 条外凸棱边 => 24 个端点，零重复零遗漏
    const singleGrid = new VoxelGrid().set(0, 0, 0, 0xf43f5e);
    const singleCrease = singleGrid.toCreaseGeometry({ voxelSize: 0.05 });
    expect(singleCrease.getAttribute('position').count).toBe(24);
    singleCrease.dispose();

    // 3. 两个共面相邻体素 (2x1x1)：中间 4 条共面接缝必须被彻底剔除，仅输出外框 16 段单位棱边 (32 个端点 < 48)
    const pairGrid = new VoxelGrid().set(0, 0, 0, 0xf43f5e).set(1, 0, 0, 0x38bdf8);
    const pairCrease = pairGrid.toCreaseGeometry({ voxelSize: 0.05 });
    expect(pairCrease.getAttribute('position').count).toBe(32);
    pairCrease.dispose();

    // 4. L 型 3 体素凹角：8(前L周长) + 8(后L周长) + 5(外凸Z棱) + 1(内凹Z棱) = 22 段单位特征棱边 * 2 = 44 个端点
    const lShapeGrid = new VoxelGrid()
      .set(0, 0, 0, 0xf43f5e)
      .set(1, 0, 0, 0xf43f5e)
      .set(0, 1, 0, 0xf43f5e);
    const lCrease = lShapeGrid.toCreaseGeometry({ voxelSize: 0.05 });
    expect(lCrease.getAttribute('position').count).toBe(44);
    lCrease.dispose();

    // 5. 二次贝塞尔弧形渐尖发束在退化零长点与 1 体素尖端边界下稳健运行
    const curveGrid = new VoxelGrid()
      .taperedCurve3D(0, 0, 0, 0, 0, 0, 0, 0, 0, 0.4, 0.3, 0x161522)
      .taperedCurve3D(0, 0, 0, 3, 5, 1, 6, 7, 2, 2.5, 0.35, 0x161522);
    expect(curveGrid.has(0, 0, 0)).toBe(true);
    expect(curveGrid.has(6, 7, 2)).toBe(true);
    expect(curveGrid.size).toBeGreaterThan(25);
  });

  it('maintains natural bent-elbow hoodie sleeve posture (non-collinear upper arm & forearm) and substantial sleeve volume', () => {
    const restoreDoc = installMinimalCanvasStub();
    try {
      const diorama = buildDeskDiorama(null);
      diorama.updateFrame(0.5, 0.016, null, 'idle-back');
      diorama.scene.updateMatrixWorld(true);

      const { leftForearm, rightForearm } = diorama.handDebug;
      const boxL = new THREE.Box3().setFromObject(leftForearm);
      const boxR = new THREE.Box3().setFromObject(rightForearm);
      const sizeL = new THREE.Vector3();
      const sizeR = new THREE.Vector3();
      boxL.getSize(sizeL);
      boxR.getSize(sizeR);

      // 饱满卫衣小臂横向水平跨度与竖直厚度显著大于细木棍 (横向 >= 5.5cm, 竖直 >= 4.8cm)
      expect(Math.max(sizeL.x, sizeL.z)).toBeGreaterThan(0.055);
      expect(sizeL.y).toBeGreaterThan(0.048);
      expect(Math.max(sizeR.x, sizeR.z)).toBeGreaterThan(0.055);
      expect(sizeR.y).toBeGreaterThan(0.048);

      // 验证前臂局部 +Y 轴（延伸方向）与世界上臂垂落方向呈鲜明弯肘折角（绝非水平悬空共线直棍）
      const forearmDirR = new THREE.Vector3(0, 1, 0)
        .applyQuaternion(rightForearm.getWorldQuaternion(new THREE.Quaternion()))
        .normalize();
      // 右前臂微向上搭向鼠标 (y > 0.03)，而上臂自肩向下斜垂 (y < -0.5)，折弯角清晰自然
      expect(forearmDirR.y).toBeGreaterThan(0.03);

      // 验证上臂与前臂符合真实人体 ~1:1 比例（彻底杜绝 11cm 短桩上臂 + 29cm 细长悬空前臂的畸形比例）
      const { leftUpperArm, rightUpperArm, torso, chairBackrest } = diorama.handDebug;
      const upperArmDirR = new THREE.Vector3(0, 1, 0)
        .applyQuaternion(rightUpperArm.getWorldQuaternion(new THREE.Quaternion()))
        .normalize();
      expect(upperArmDirR.y).toBeLessThan(-0.55);

      const upperLenR = rightUpperArm.scale.y * 0.192;
      const foreLenR = rightForearm.scale.y * 0.195;
      expect(upperLenR / foreLenR).toBeGreaterThan(0.82);
      expect(upperLenR / foreLenR).toBeLessThan(1.22);
      expect(leftUpperArm.scale.y * 0.192 / (leftForearm.scale.y * 0.195)).toBeGreaterThan(0.82);

      // 验证卫衣背部红色连帽绝不穿入电竞椅高靠背（修复此前连帽穿入椅背镂空孔的穿模缺陷）
      const swivelParent = torso.parent!;
      const invSwivel = swivelParent.matrixWorld.clone().invert();
      const matTmp = new THREE.Matrix4();
      const ptTmp = new THREE.Vector3();

      let hoodMaxZ = -Infinity;
      torso.traverse((node) => {
        const m = node as THREE.Mesh;
        if (!m.isMesh || !m.geometry) return;
        const pos = m.geometry.getAttribute('position');
        matTmp.multiplyMatrices(invSwivel, m.matrixWorld);
        for (let i = 0; i < pos.count; i++) {
          ptTmp.fromBufferAttribute(pos, i).applyMatrix4(matTmp);
          if (ptTmp.z > hoodMaxZ) hoodMaxZ = ptTmp.z;
        }
      });

      // 取椅背中央主体面板（排除两侧向前包裹肋侧的护翼 x > 0.14）的最前表面 Z
      let backrestCenterMinZ = Infinity;
      chairBackrest.traverse((node) => {
        const m = node as THREE.Mesh;
        if (!m.isMesh || !m.geometry) return;
        const pos = m.geometry.getAttribute('position');
        matTmp.multiplyMatrices(invSwivel, m.matrixWorld);
        for (let i = 0; i < pos.count; i++) {
          ptTmp.fromBufferAttribute(pos, i).applyMatrix4(matTmp);
          if (Math.abs(ptTmp.x) < 0.13 && ptTmp.z < backrestCenterMinZ) {
            backrestCenterMinZ = ptTmp.z;
          }
        }
      });
      expect(hoodMaxZ).toBeLessThan(backrestCenterMinZ - 0.008);

      // 验证三种暗黑霓虹时间主题切换均正常更新且无异常
      diorama.setTimeMode('sunset');
      diorama.updateFrame(1.0, 0.016, 'window', 'idle-back');
      diorama.setTimeMode('night');
      diorama.updateFrame(1.2, 0.016, 'digital-twin', 'idle-back');
      diorama.setTimeMode('morning');

      diorama.dispose();
    } finally {
      restoreDoc();
    }
  });
});
