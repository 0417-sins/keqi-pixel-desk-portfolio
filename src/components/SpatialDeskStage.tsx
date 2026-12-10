import { useCallback, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import type { CharacterPhase } from '../core/characterState';
import type { WorkId } from '../data/deskWorks';
import type { SceneTargetId } from '../pixel/hitTest';
import { ROOM_PALETTES, type RoomTimeMode } from '../pixel/palette';
import { buildDeskDiorama, type DioramaSceneHandle } from '../three/buildDeskDiorama';
import {
  applyOrbitDragDelta,
  applyOrbitZoomDelta,
  createInitialOrbitState,
  DEFAULT_ORBIT_ANGLES,
  DRAG_CLICK_THRESHOLD_PX,
  isOrbitRotatedAway,
  orbitToCartesian,
  SCENE_LOOK_AT,
  stepOrbitState,
} from '../three/orbitMath';
import { CreatorDialog } from './CreatorDialog';
import { HoverBubble } from './HoverBubble';

interface SpatialDeskStageProps {
  paused: boolean;
  focusWorkId: WorkId | null;
  resetOrbitNonce: number;
  timeMode: RoomTimeMode;
  characterPhase: CharacterPhase;
  dialogueIndex: number;
  hoveredTarget: SceneTargetId | null;
  configuredUrls: Partial<Record<WorkId, string | null>>;
  onHoverTargetChange: (target: SceneTargetId | null) => void;
  onSelectTarget: (target: SceneTargetId) => void;
  onOrbitMovedChange: (moved: boolean) => void;
  onNextDialogue: () => void;
  onDismissDialogue: () => void;
}

function clampVal(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

/** 生成暗紫霓虹街机像素背景纹理（深紫罗兰夜色 + 细微透视像素底格） */
function createSynthwaveBackdropTexture(mode: RoomTimeMode): THREE.CanvasTexture {
  const pal = ROOM_PALETTES[mode];
  const W = 256;
  const H = 144;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;

  const grad = ctx.createRadialGradient(W * 0.5, H * 0.48, 12, W * 0.5, H * 0.5, W * 0.65);
  grad.addColorStop(0, pal.pageBg);
  grad.addColorStop(1, pal.pageBgOuter);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // 像素背景暗紫地面网格与微弱悬浮霓虹星尘点（复刻参考图 C 的空间氛围）
  ctx.fillStyle = 'rgba(139, 92, 246, 0.08)';
  for (let y = Math.floor(H * 0.62); y < H; y += 8) {
    ctx.fillRect(0, y, W, 1);
  }
  for (let x = 0; x < W; x += 16) {
    ctx.fillRect(x, Math.floor(H * 0.62), 1, H);
  }

  const dustCoords: readonly [number, number, string][] = [
    [28, 34, pal.accentPrimary],
    [224, 42, pal.accentSecondary],
    [46, 78, pal.accentSecondary],
    [206, 26, pal.accentPrimary],
    [234, 88, '#facc15'],
    [18, 96, pal.accentPrimary],
  ];
  for (const [dx, dy, dc] of dustCoords) {
    ctx.fillStyle = dc;
    ctx.fillRect(dx, dy, 1, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

export function SpatialDeskStage({
  paused,
  focusWorkId,
  resetOrbitNonce,
  timeMode,
  characterPhase,
  dialogueIndex,
  hoveredTarget,
  configuredUrls,
  onHoverTargetChange,
  onSelectTarget,
  onOrbitMovedChange,
  onNextDialogue,
  onDismissDialogue,
}: SpatialDeskStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const bubbleRef = useRef<HTMLDivElement | null>(null);

  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const composerRef = useRef<EffectComposer | null>(null);
  const bloomPassRef = useRef<UnrealBloomPass | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const dioramaRef = useRef<DioramaSceneHandle | null>(null);
  const bgTexRef = useRef<THREE.CanvasTexture | null>(null);

  const orbitRef = useRef(createInitialOrbitState());
  const pointerNdcRef = useRef({ x: 0, y: 0 });
  const dragRef = useRef({
    down: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    movedPx: 0,
  });
  const wasRotatedRef = useRef(false);
  const baseFovRef = useRef(35);

  const livePropsRef = useRef({
    characterPhase,
    hoveredTarget,
    focusWorkId,
    onOrbitMovedChange,
  });
  livePropsRef.current = {
    characterPhase,
    hoveredTarget,
    focusWorkId,
    onOrbitMovedChange,
  };

  // 初始化 Three.js + HD-2D 暗夜辉光后处理管线 (EffectComposer + UnrealBloomPass)
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const camera = new THREE.PerspectiveCamera(35, 16 / 9, 0.2, 40);
    const diorama = buildDeskDiorama(renderer);

    const initBg = createSynthwaveBackdropTexture('morning');
    diorama.scene.background = initBg;
    bgTexRef.current = initBg;

    // 样式 2 精细立体体素 HD-2D 管线：高阈值克制辉光，确保微体素小方块边缘 100% 锐利细腻！
    const composer = new EffectComposer(renderer);
    composer.setPixelRatio(dpr);
    const renderPass = new RenderPass(diorama.scene, camera);
    const bloomPass = new UnrealBloomPass(new THREE.Vector2(1280, 720), 0.19, 0.28, 0.86);
    const outputPass = new OutputPass();
    composer.addPass(renderPass);
    composer.addPass(bloomPass);
    composer.addPass(outputPass);

    rendererRef.current = renderer;
    composerRef.current = composer;
    bloomPassRef.current = bloomPass;
    cameraRef.current = camera;
    dioramaRef.current = diorama;

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      renderer.setSize(w, h, false);
      composer.setSize(w, h);
      bloomPass.resolution.set(w, h);

      camera.aspect = w / h;
      const aspectAdjust = camera.aspect < 1 ? (1 - camera.aspect) * 3.1 : 0;
      baseFovRef.current = clampVal(35 + aspectAdjust * 4.5, 35, 50);
      camera.fov = baseFovRef.current;
      camera.updateProjectionMatrix();
    };

    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(container);

    return () => {
      ro.disconnect();
      bgTexRef.current?.dispose();
      bloomPass.dispose();
      composer.dispose();
      diorama.dispose();
      renderer.dispose();
      rendererRef.current = null;
      composerRef.current = null;
      bloomPassRef.current = null;
      cameraRef.current = null;
      dioramaRef.current = null;
    };
  }, []);

  // 同步三种暗黑霓虹氛围
  useEffect(() => {
    const diorama = dioramaRef.current;
    if (!diorama) return;
    diorama.setTimeMode(timeMode);
    const nextBg = createSynthwaveBackdropTexture(timeMode);
    diorama.scene.background = nextBg;
    bgTexRef.current?.dispose();
    bgTexRef.current = nextBg;
  }, [timeMode]);

  // 点击具体作品时触发该 3D 物件的专属微动作（如 REMOD 磁吸头咔哒下压 / 息生花蕊闪耀）
  useEffect(() => {
    if (focusWorkId) {
      dioramaRef.current?.triggerWorkLaunchAction(focusWorkId);
    }
  }, [focusWorkId]);

  // 响应顶栏「复位正面视角」
  useEffect(() => {
    if (resetOrbitNonce === 0) return;
    orbitRef.current.target = { ...DEFAULT_ORBIT_ANGLES };
  }, [resetOrbitNonce]);

  // 60fps 渲染主循环（站内打开作品网页 paused=true 时彻底暂停释放 100% GPU）
  useEffect(() => {
    if (paused) return;

    let rafId = 0;
    const startMs = performance.now();
    let prevMs = startMs;
    const projVec = new THREE.Vector3();
    const lookTarget = new THREE.Vector3(SCENE_LOOK_AT.x, SCENE_LOOK_AT.y, SCENE_LOOK_AT.z);
    const desiredLook = new THREE.Vector3();
    let focusZoomBlend = 0;

    const animate = (nowMs: number) => {
      const composer = composerRef.current;
      const camera = cameraRef.current;
      const diorama = dioramaRef.current;

      if (composer && camera && diorama) {
        const dtSec = Math.min(0.06, Math.max(0.001, (nowMs - prevMs) / 1000));
        prevMs = nowMs;
        const elapsedSec = Math.max(0, (nowMs - startMs) / 1000);

        // 1. 轨道相机与作品专属跳转 3D 推镜聚焦融合！
        orbitRef.current = stepOrbitState(orbitRef.current, dtSec);
        const cur = orbitRef.current.current;
        const aspectPullback = camera.aspect < 1.15 ? (1.15 - camera.aspect) * 5.2 : 0;

        const fId = livePropsRef.current.focusWorkId;
        const targetZoomBlend = fId ? 1 : 0;
        focusZoomBlend += (targetZoomBlend - focusZoomBlend) * (1 - Math.exp(-8.5 * dtSec));

        if (fId) {
          diorama.getAnchorWorldPosition(fId, desiredLook);
          desiredLook.y -= 0.18;
        } else {
          desiredLook.set(SCENE_LOOK_AT.x, SCENE_LOOK_AT.y - 0.08, SCENE_LOOK_AT.z);
        }
        lookTarget.lerp(desiredLook, 1 - Math.exp(-9.0 * dtSec));

        const zoomedDistance =
          (cur.distance - 0.55 + aspectPullback) * (1 - focusZoomBlend * 0.36);
        const camPos = orbitToCartesian(
          { ...cur, distance: Math.max(2.4, zoomedDistance) },
          pointerNdcRef.current.x * (1 - focusZoomBlend),
          pointerNdcRef.current.y * (1 - focusZoomBlend)
        );
        camera.position.set(camPos.x, camPos.y, camPos.z);
        camera.lookAt(lookTarget);

        const targetFov = baseFovRef.current - focusZoomBlend * 12;
        if (Math.abs(camera.fov - targetFov) > 0.04) {
          camera.fov = targetFov;
          camera.updateProjectionMatrix();
        }

        const rotated = isOrbitRotatedAway(orbitRef.current.target);
        if (rotated !== wasRotatedRef.current) {
          wasRotatedRef.current = rotated;
          livePropsRef.current.onOrbitMovedChange(rotated);
        }

        // 2. 驱动双手实时敲键盘 & 滑动鼠标、屏幕球赛、绿绒蒿呼吸与主角转身挥手
        diorama.updateFrame(
          elapsedSec,
          dtSec,
          livePropsRef.current.hoveredTarget,
          livePropsRef.current.characterPhase
        );

        // 3. 投影悬停 3D 物件位置驱动硬朗街机像素导览卡
        const hov = livePropsRef.current.hoveredTarget;
        if (hov && bubbleRef.current) {
          diorama.getAnchorWorldPosition(hov, projVec);
          projVec.project(camera);
          const leftPct = clampVal((projVec.x * 0.5 + 0.5) * 100, 16, 84);
          const topPct = clampVal((-projVec.y * 0.5 + 0.5) * 100, 15, 76);
          bubbleRef.current.style.left = `${leftPct.toFixed(2)}%`;
          bubbleRef.current.style.top = `${topPct.toFixed(2)}%`;
        }

        composer.render();
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(rafId);
  }, [paused]);

  const raycastRef = useRef(new THREE.Raycaster());
  const mouseVecRef = useRef(new THREE.Vector2());

  const pickTargetAt = useCallback((clientX: number, clientY: number): SceneTargetId | null => {
    const container = containerRef.current;
    const camera = cameraRef.current;
    const diorama = dioramaRef.current;
    if (!container || !camera || !diorama) return null;

    const rect = container.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return null;
    const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -((clientY - rect.top) / rect.height) * 2 + 1;

    mouseVecRef.current.set(nx, ny);
    raycastRef.current.setFromCamera(mouseVecRef.current, camera);
    const hits = raycastRef.current.intersectObjects(diorama.pickables, false);
    for (const hit of hits) {
      const id = hit.object.userData?.targetId as SceneTargetId | undefined;
      if (id) return id;
    }
    return null;
  }, []);

  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    if (livePropsRef.current.focusWorkId) return;
    dragRef.current = {
      down: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      movedPx: 0,
    };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // 忽略合成事件异常
    }
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (livePropsRef.current.focusWorkId) return;
      const container = containerRef.current;
      if (container) {
        const rect = container.getBoundingClientRect();
        pointerNdcRef.current = {
          x: clampVal(((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1, -1, 1),
          y: clampVal(-((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1, -1, 1),
        };
      }

      if (dragRef.current.down) {
        const dx = e.clientX - dragRef.current.lastX;
        const dy = e.clientY - dragRef.current.lastY;
        dragRef.current.lastX = e.clientX;
        dragRef.current.lastY = e.clientY;
        dragRef.current.movedPx += Math.hypot(dx, dy);

        if (dragRef.current.movedPx > 2) {
          orbitRef.current.target = applyOrbitDragDelta(orbitRef.current.target, dx, dy);
          if (livePropsRef.current.hoveredTarget !== null) {
            onHoverTargetChange(null);
          }
        }
        return;
      }

      const hit = pickTargetAt(e.clientX, e.clientY);
      if (hit !== livePropsRef.current.hoveredTarget) {
        onHoverTargetChange(hit);
      }
    },
    [onHoverTargetChange, pickTargetAt]
  );

  const handlePointerUp = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      const wasDown = dragRef.current.down;
      const totalMoved = dragRef.current.movedPx;
      dragRef.current.down = false;
      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // 忽略释放异常
      }

      if (!livePropsRef.current.focusWorkId && wasDown && totalMoved <= DRAG_CLICK_THRESHOLD_PX) {
        const hit = pickTargetAt(e.clientX, e.clientY);
        if (hit) {
          onSelectTarget(hit);
        }
      }
    },
    [onSelectTarget, pickTargetAt]
  );

  const handleWheel = useCallback((e: React.WheelEvent<HTMLCanvasElement>) => {
    if (livePropsRef.current.focusWorkId) return;
    orbitRef.current.target = applyOrbitZoomDelta(orbitRef.current.target, e.deltaY);
  }, []);

  return (
    <main className="spatial-stage-wrapper">
      <div ref={containerRef} className="spatial-canvas-container">
        <canvas
          ref={canvasRef}
          data-testid="pixel-desk-canvas"
          className={`spatial-webgl-canvas ${hoveredTarget ? 'is-pointer' : 'is-grab'}`}
          aria-label="暗紫霓虹街机风 3D 体素互动书桌：按住拖拽可在正面四周自由旋转视角，滚轮缩放，点击桌上与墙面的 5 件立体像素物品触发专属过场进入对应作品，点击桌前主角 180° 转身挥手打招呼"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            dragRef.current.down = false;
          }}
          onPointerLeave={() => {
            if (!dragRef.current.down) {
              onHoverTargetChange(null);
            }
          }}
          onWheel={handleWheel}
        />

        {/* 四角暗紫霓虹街机双色像素装饰角框（复刻选定参考图 C 的品红/电青街机角框美学！） */}
        <div className="synth-corner synth-corner--tl" aria-hidden="true" />
        <div className="synth-corner synth-corner--tr" aria-hidden="true" />
        <div className="synth-corner synth-corner--bl" aria-hidden="true" />
        <div className="synth-corner synth-corner--br" aria-hidden="true" />

        {/* 左下角街机像素操控微提示 */}
        <div className="spatial-orbit-hint" aria-hidden="true">
          <span>[DRAG] 正面四周旋转 · [SCROLL] 缩放 · [CLICK] 专属过场进入作品</span>
        </div>

        {/* 悬停 3D 体素物件像素导览卡 */}
        {characterPhase !== 'greeting-front' && !focusWorkId && (
          <HoverBubble
            ref={bubbleRef}
            target={hoveredTarget}
            timeMode={timeMode}
            creatorGreeting={false}
            configuredUrls={configuredUrls}
          />
        )}

        {/* 主角 180° 转身挥手弹出的暗黑街机像素 RPG 对话框 */}
        <CreatorDialog
          visible={characterPhase === 'greeting-front' && !focusWorkId}
          pageIndex={dialogueIndex}
          onNext={onNextDialogue}
          onClose={onDismissDialogue}
        />
      </div>
    </main>
  );
}
