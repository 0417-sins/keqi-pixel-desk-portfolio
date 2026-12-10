import { useCallback, useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { CharacterPhase } from '../core/characterState';
import type { WorkId } from '../data/deskWorks';
import type { SceneTargetId } from '../pixel/hitTest';
import type { RoomTimeMode } from '../pixel/palette';
import { buildDeskDiorama, type DioramaSceneHandle } from '../three/buildDeskDiorama';
import {
  applyOrbitDragDelta,
  applyOrbitZoomDelta,
  clampVal,
  createInitialOrbitState,
  DEFAULT_ORBIT_ANGLES,
  DRAG_CLICK_THRESHOLD_PX,
  isOrbitRotatedAway,
  orbitToCartesian,
  SCENE_LOOK_AT,
  stepOrbitState,
} from '../three/orbitMath';
import { HoverBubble } from './HoverBubble';
import { CreatorDialog } from './CreatorDialog';

interface SpatialDeskStageProps {
  paused?: boolean;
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

/**
 * 实时 Three.js 3D 空间创作者书桌主舞台：
 * - 正面半球自由拖拽旋转（左右 ±55°、俯仰 41°..80°）+ 滚轮无级缩放 + 鼠标微视差
 * - 精准 3D Raycaster 拾取 5 件定制立体作品、3D 转椅主角与 3D 窗户
 * - 进入任意子作品站内浏览页时自动暂停 WebGL 渲染循环（0% 后台显卡占用，彻底不卡）
 */
export function SpatialDeskStage({
  paused = false,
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
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const dioramaRef = useRef<DioramaSceneHandle | null>(null);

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

  const livePropsRef = useRef({
    characterPhase,
    hoveredTarget,
    onOrbitMovedChange,
  });
  livePropsRef.current = {
    characterPhase,
    hoveredTarget,
    onOrbitMovedChange,
  };

  // 初始化 Three.js WebGLRenderer、PerspectiveCamera 与 3D 书桌景箱
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const camera = new THREE.PerspectiveCamera(36, 16 / 9, 0.2, 40);
    const diorama = buildDeskDiorama(renderer);

    rendererRef.current = renderer;
    cameraRef.current = camera;
    dioramaRef.current = diorama;

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // 窄竖屏手机自动拉远焦距保证整张 3D 书桌完整入画不裁切
      const aspectAdjust = camera.aspect < 1 ? (1 - camera.aspect) * 3.1 : 0;
      camera.fov = clampVal(36 + aspectAdjust * 4.5, 36, 52);
      camera.updateProjectionMatrix();
    };

    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(container);

    return () => {
      ro.disconnect();
      diorama.dispose();
      renderer.dispose();
      rendererRef.current = null;
      cameraRef.current = null;
      dioramaRef.current = null;
    };
  }, []);

  // 同步昼夜光照模式
  useEffect(() => {
    dioramaRef.current?.setTimeMode(timeMode);
  }, [timeMode]);

  // 响应顶部「复位正面视角」按钮
  useEffect(() => {
    if (resetOrbitNonce === 0) return;
    orbitRef.current.target = { ...DEFAULT_ORBIT_ANGLES };
  }, [resetOrbitNonce]);

  // 60fps 渲染主循环（当站内打开子作品网页 paused=true 时彻底休眠释放 100% GPU）
  useEffect(() => {
    if (paused) return;

    let rafId = 0;
    const startMs = performance.now();
    let prevMs = startMs;
    const projVec = new THREE.Vector3();

    const animate = (nowMs: number) => {
      const renderer = rendererRef.current;
      const camera = cameraRef.current;
      const diorama = dioramaRef.current;
      const container = containerRef.current;

      if (renderer && camera && diorama && container) {
        const dtSec = Math.min(0.06, Math.max(0.001, (nowMs - prevMs) / 1000));
        prevMs = nowMs;
        const elapsedSec = (nowMs - startMs) / 1000;

        // 1. 推进阻尼轨道镜头（窄屏手机自动拉远焦距保证整座 3D 书桌与左右墙面全貌入画）
        orbitRef.current = stepOrbitState(orbitRef.current, dtSec);
        const cur = orbitRef.current.current;
        const aspectPullback = camera.aspect < 1.15 ? (1.15 - camera.aspect) * 5.9 : 0;
        const camPos = orbitToCartesian(
          { ...cur, distance: cur.distance + aspectPullback },
          pointerNdcRef.current.x,
          pointerNdcRef.current.y
        );
        camera.position.set(camPos.x, camPos.y, camPos.z);
        camera.lookAt(SCENE_LOOK_AT.x, SCENE_LOOK_AT.y, SCENE_LOOK_AT.z);

        const rotated = isOrbitRotatedAway(orbitRef.current.target);
        if (rotated !== wasRotatedRef.current) {
          wasRotatedRef.current = rotated;
          livePropsRef.current.onOrbitMovedChange(rotated);
        }

        // 2. 更新 3D 场景动画（屏幕匹克球、花瓣呼吸、主角 180° 转椅与挥手）
        diorama.updateFrame(
          elapsedSec,
          dtSec,
          livePropsRef.current.hoveredTarget,
          livePropsRef.current.characterPhase
        );

        // 3. 实时投影当前悬停 3D 物件锚点至屏幕百分比，驱动悬浮导览卡丝滑跟随
        const hov = livePropsRef.current.hoveredTarget;
        if (hov && bubbleRef.current) {
          diorama.getAnchorWorldPosition(hov, projVec);
          projVec.project(camera);
          const leftPct = clampVal((projVec.x * 0.5 + 0.5) * 100, 16, 84);
          const topPct = clampVal((-projVec.y * 0.5 + 0.5) * 100, 14, 78);
          bubbleRef.current.style.left = `${leftPct.toFixed(2)}%`;
          bubbleRef.current.style.top = `${topPct.toFixed(2)}%`;
        }

        renderer.render(diorama.scene, camera);
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(rafId);
  }, [paused]);

  // 3D 射线拾取辅助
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
      // 忽略合成事件未绑定激活 pointerId 的情况
    }
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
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

      // 仅在非拖拽旋转（位移 <= 6px）时触发 3D 物件点击交互
      if (wasDown && totalMoved <= DRAG_CLICK_THRESHOLD_PX) {
        const hit = pickTargetAt(e.clientX, e.clientY);
        if (hit) {
          onSelectTarget(hit);
        }
      }
    },
    [onSelectTarget, pickTargetAt]
  );

  const handleWheel = useCallback((e: React.WheelEvent<HTMLCanvasElement>) => {
    orbitRef.current.target = applyOrbitZoomDelta(orbitRef.current.target, e.deltaY);
  }, []);

  return (
    <main className="spatial-stage-wrapper">
      <div ref={containerRef} className="spatial-canvas-container">
        <canvas
          ref={canvasRef}
          data-testid="pixel-desk-canvas"
          className={`spatial-webgl-canvas ${hoveredTarget ? 'is-pointer' : 'is-grab'}`}
          aria-label="3D 空间互动创作者书桌：按住拖拽可在正面四周自由旋转视角，滚轮缩放，点击桌上与墙面的 5 件 3D 物品进入对应作品，点击书桌前的主角 180° 转身挥手打招呼"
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

        {/* 左下角轻量空间操控微提示 */}
        <div className="spatial-orbit-hint" aria-hidden="true">
          <span>🖱️ 按住拖拽四周旋转 · 滚轮缩放 · 点击 3D 物品体验作品</span>
        </div>

        {/* 悬停 3D 空间导览卡片 */}
        {characterPhase !== 'greeting-front' && (
          <HoverBubble
            ref={bubbleRef}
            target={hoveredTarget}
            timeMode={timeMode}
            creatorGreeting={false}
            configuredUrls={configuredUrls}
          />
        )}

        {/* 主角 180° 转身挥手后弹出的个人自我介绍对话框 */}
        <CreatorDialog
          visible={characterPhase === 'greeting-front'}
          pageIndex={dialogueIndex}
          onNext={onNextDialogue}
          onClose={onDismissDialogue}
        />
      </div>
    </main>
  );
}
