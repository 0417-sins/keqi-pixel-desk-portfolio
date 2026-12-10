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
import { HoverBubble } from './HoverBubble';

interface SpatialDeskStageProps {
  paused: boolean;
  focusWorkId: WorkId | null;
  resetOrbitNonce: number;
  timeMode: RoomTimeMode;
  characterPhase: CharacterPhase;
  hoveredTarget: SceneTargetId | null;
  configuredUrls: Partial<Record<WorkId, string | null>>;
  onHoverTargetChange: (target: SceneTargetId | null) => void;
  onSelectTarget: (target: SceneTargetId) => void;
  onOrbitMovedChange: (moved: boolean) => void;
}

function clampVal(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

/** 整数像素直线绘制（用于等轴菱形底格，零模糊毛边） */
function drawIsoPixelLine(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  x1: number,
  y1: number
): void {
  let ix0 = Math.round(x0);
  let iy0 = Math.round(y0);
  const ix1 = Math.round(x1);
  const iy1 = Math.round(y1);
  const dx = Math.abs(ix1 - ix0);
  const dy = Math.abs(iy1 - iy0);
  const sx = ix0 < ix1 ? 1 : -1;
  const sy = iy0 < iy1 ? 1 : -1;
  let err = dx - dy;

  while (true) {
    ctx.fillRect(ix0, iy0, 1, 1);
    if (ix0 === ix1 && iy0 === iy1) break;
    const e2 = 2 * err;
    if (e2 > -dy) {
      err -= dy;
      ix0 += sx;
    }
    if (e2 < dx) {
      err += dx;
      iy0 += sy;
    }
  }
}

/**
 * 生成复刻参考图 C 的暗紫霓虹街机空间背景纹理：
 * 深紫罗兰夜空暗晕 (#0F0A1C) + 2:1 等轴菱形地面延伸像素网格 + 悬浮霓虹星尘微粒
 */
function createSynthwaveBackdropTexture(mode: RoomTimeMode): THREE.CanvasTexture {
  const pal = ROOM_PALETTES[mode];
  const W = 480;
  const H = 270;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;

  const grad = ctx.createRadialGradient(W * 0.5, H * 0.48, 18, W * 0.5, H * 0.5, W * 0.62);
  grad.addColorStop(0, pal.pageBg);
  grad.addColorStop(1, pal.pageBgOuter);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // 2:1 等轴菱形地面网格（复刻参考图 C 地台四周延展的暗紫等轴网格线）
  ctx.fillStyle = 'rgba(139, 92, 246, 0.085)';
  const horizonY = Math.floor(H * 0.53);
  for (let offset = -W; offset <= W * 2; offset += 28) {
    const spanX = (H - horizonY) * 2;
    drawIsoPixelLine(ctx, offset, horizonY, offset + spanX, H);
    drawIsoPixelLine(ctx, offset, horizonY, offset - spanX, H);
  }
  // 顶部暗角遮罩让等轴网格向远处自然渐隐
  const fadeGrad = ctx.createLinearGradient(0, horizonY, 0, horizonY + 42);
  fadeGrad.addColorStop(0, pal.pageBgOuter);
  fadeGrad.addColorStop(1, 'rgba(9, 6, 18, 0)');
  ctx.fillStyle = fadeGrad;
  ctx.fillRect(0, horizonY - 2, W, 44);

  // 悬浮霓虹像素微尘点（品红、电青、星紫）
  const dustCoords: readonly [number, number, string, number][] = [
    [56, 62, pal.accentPrimary, 1],
    [84, 118, pal.accentSecondary, 1],
    [102, 162, pal.accentPrimary, 2],
    [118, 78, '#6366f1', 1],
    [366, 68, pal.accentSecondary, 1],
    [392, 108, pal.accentPrimary, 1],
    [378, 148, pal.accentSecondary, 2],
    [418, 174, '#818cf8', 1],
    [348, 46, '#38bdf8', 1],
    [134, 48, pal.accentPrimary, 1],
  ];
  for (const [dx, dy, dc, sz] of dustCoords) {
    ctx.fillStyle = dc;
    ctx.fillRect(dx, dy, sz, sz);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

/** 复刻参考图 C 四角的品红 + 电青双色街机像素电路角框 SVG */
function SynthArcadeCornerSvg({ className }: { className: string }) {
  return (
    <svg
      className={className}
      width="124"
      height="104"
      viewBox="0 0 62 52"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* 外角霓虹品红十字像素结与双轨主线 */}
      <rect x="2" y="2" width="6" height="6" fill="#F43F5E" />
      <rect x="4" y="4" width="2" height="2" fill="#0B0716" />
      <rect x="8" y="4" width="40" height="2" fill="#F43F5E" />
      <rect x="50" y="4" width="2" height="2" fill="#F43F5E" />
      <rect x="54" y="4" width="2" height="2" fill="#F43F5E" />
      <rect x="58" y="4" width="2" height="2" fill="#F43F5E" />
      <rect x="4" y="8" width="2" height="32" fill="#F43F5E" />
      <rect x="4" y="42" width="2" height="2" fill="#F43F5E" />
      <rect x="4" y="46" width="2" height="2" fill="#F43F5E" />
      {/* 内嵌赛博电青阶梯电路辅线 */}
      <rect x="9" y="8" width="26" height="2" fill="#38BDF8" />
      <rect x="9" y="8" width="2" height="20" fill="#38BDF8" />
      <rect x="13" y="12" width="10" height="3" fill="#38BDF8" fillOpacity="0.65" />
      <rect x="12" y="18" width="3" height="8" fill="#38BDF8" fillOpacity="0.65" />
      <rect x="37" y="8" width="5" height="2" fill="#F43F5E" fillOpacity="0.8" />
    </svg>
  );
}

export function SpatialDeskStage({
  paused,
  focusWorkId,
  resetOrbitNonce,
  timeMode,
  characterPhase,
  hoveredTarget,
  configuredUrls,
  onHoverTargetChange,
  onSelectTarget,
  onOrbitMovedChange,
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
  const activePointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchDistRef = useRef<number | null>(null);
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
  const baseFovRef = useRef(24.0);
  const elapsedSecRef = useRef(0);
  const lookTargetRef = useRef(
    new THREE.Vector3(SCENE_LOOK_AT.x, SCENE_LOOK_AT.y, SCENE_LOOK_AT.z)
  );
  const focusZoomBlendRef = useRef(0);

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

  // 初始化 Three.js + 长焦准等轴镜头 + 高阈值精准霓虹辉光管线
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
    renderer.toneMappingExposure = 1.06;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    // 采用 24.0° 长焦窄视场镜头消除广角透视畸变，使 3D 角落书房与厚紫罗兰底座完整悬浮居中呈现！
    const camera = new THREE.PerspectiveCamera(24.0, 16 / 9, 0.4, 45);
    const diorama = buildDeskDiorama(renderer);

    const initBg = createSynthwaveBackdropTexture('morning');
    diorama.scene.background = initBg;
    bgTexRef.current = initBg;

    // 高阈值 (>1.06) 紧致像素霓虹辉光：仅让 HDR 霓虹灯带与电路微光晶莹透亮，保持全场景像素轮廓刀锋般锐利零雾感！
    const composer = new EffectComposer(renderer);
    composer.setPixelRatio(dpr);
    const renderPass = new RenderPass(diorama.scene, camera);
    const bloomPass = new UnrealBloomPass(new THREE.Vector2(1280, 720), 0.21, 0.2, 1.06);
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
      const aspectAdjust = camera.aspect < 1.25 ? (1.25 - camera.aspect) * 11.0 : 0;
      baseFovRef.current = clampVal(24.0 + aspectAdjust, 24.0, 39);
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

  // 点击具体作品时触发该 3D 物件专属微动作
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

  // 60fps 渲染主循环（站内打开作品网页 paused=true 时彻底休眠释放 100% GPU，返回时无缝接续时间与焦点）
  useEffect(() => {
    if (paused) return;

    let rafId = 0;
    let prevMs = performance.now();
    const projVec = new THREE.Vector3();
    const desiredLook = new THREE.Vector3();

    const animate = (nowMs: number) => {
      const composer = composerRef.current;
      const camera = cameraRef.current;
      const diorama = dioramaRef.current;

      if (composer && camera && diorama) {
        const dtSec = Math.min(0.06, Math.max(0.001, (nowMs - prevMs) / 1000));
        prevMs = nowMs;
        elapsedSecRef.current += dtSec;
        const elapsedSec = elapsedSecRef.current;

        orbitRef.current = stepOrbitState(orbitRef.current, dtSec);
        const cur = orbitRef.current.current;
        const aspectPullback = camera.aspect < 1.25 ? (1.25 - camera.aspect) * 4.5 : 0;

        const fId = livePropsRef.current.focusWorkId;
        const targetZoomBlend = fId ? 1 : 0;
        focusZoomBlendRef.current +=
          (targetZoomBlend - focusZoomBlendRef.current) * (1 - Math.exp(-8.5 * dtSec));
        const focusZoomBlend = focusZoomBlendRef.current;

        if (fId) {
          diorama.getAnchorWorldPosition(fId, desiredLook);
          desiredLook.y -= 0.16;
        } else {
          desiredLook.set(SCENE_LOOK_AT.x, SCENE_LOOK_AT.y, SCENE_LOOK_AT.z);
        }
        lookTargetRef.current.lerp(desiredLook, 1 - Math.exp(-9.0 * dtSec));

        const zoomedDistance =
          (cur.distance + aspectPullback) * (1 - focusZoomBlend * 0.34);
        const camPos = orbitToCartesian(
          { ...cur, distance: Math.max(3.6, zoomedDistance) },
          pointerNdcRef.current.x * (1 - focusZoomBlend),
          pointerNdcRef.current.y * (1 - focusZoomBlend)
        );
        camera.position.set(camPos.x, camPos.y, camPos.z);
        camera.lookAt(lookTargetRef.current);

        const targetFov = baseFovRef.current - focusZoomBlend * 8;
        if (Math.abs(camera.fov - targetFov) > 0.04) {
          camera.fov = targetFov;
          camera.updateProjectionMatrix();
        }

        const rotated = isOrbitRotatedAway(orbitRef.current.target);
        if (rotated !== wasRotatedRef.current) {
          wasRotatedRef.current = rotated;
          livePropsRef.current.onOrbitMovedChange(rotated);
        }

        diorama.updateFrame(
          elapsedSec,
          dtSec,
          livePropsRef.current.hoveredTarget,
          livePropsRef.current.characterPhase
        );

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
    activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointersRef.current.size === 1) {
      pinchDistRef.current = null;
      dragRef.current = {
        down: true,
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        lastX: e.clientX,
        lastY: e.clientY,
        movedPx: 0,
      };
    } else if (activePointersRef.current.size === 2) {
      // 双指触控切换为平滑捏合缩放模式，禁止单指旋转抢占跳变与误触点击
      const pts = Array.from(activePointersRef.current.values());
      pinchDistRef.current = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      dragRef.current.movedPx = DRAG_CLICK_THRESHOLD_PX + 100;
    }

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // 忽略合成事件异常
    }
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (livePropsRef.current.focusWorkId) return;

      if (activePointersRef.current.has(e.pointerId)) {
        activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      }

      // 双指捏合无级缩放
      if (activePointersRef.current.size >= 2) {
        const pts = Array.from(activePointersRef.current.values());
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        if (pinchDistRef.current !== null) {
          const deltaDist = pinchDistRef.current - dist;
          if (Math.abs(deltaDist) > 0.5) {
            orbitRef.current.target = applyOrbitZoomDelta(
              orbitRef.current.target,
              deltaDist * 2.4
            );
          }
        }
        pinchDistRef.current = dist;
        if (livePropsRef.current.hoveredTarget !== null) {
          onHoverTargetChange(null);
        }
        return;
      }

      const container = containerRef.current;
      if (container) {
        const rect = container.getBoundingClientRect();
        pointerNdcRef.current = {
          x: clampVal(((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1, -1, 1),
          y: clampVal(-((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1, -1, 1),
        };
      }

      if (dragRef.current.down) {
        if (e.pointerId !== dragRef.current.pointerId) return;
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

  const releasePointer = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    activePointersRef.current.delete(e.pointerId);
    pinchDistRef.current = null;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // 忽略释放异常
    }

    if (activePointersRef.current.size === 1) {
      const [[remId, remPos]] = Array.from(activePointersRef.current.entries());
      dragRef.current.down = true;
      dragRef.current.pointerId = remId;
      dragRef.current.lastX = remPos.x;
      dragRef.current.lastY = remPos.y;
      dragRef.current.movedPx = DRAG_CLICK_THRESHOLD_PX + 100;
      return false;
    }

    if (activePointersRef.current.size === 0) {
      dragRef.current.down = false;
      dragRef.current.pointerId = -1;
      return true;
    }
    return false;
  }, []);

  const handlePointerUp = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      const wasPrimaryDown =
        dragRef.current.down &&
        e.pointerId === dragRef.current.pointerId &&
        activePointersRef.current.size <= 1;
      const totalMoved = dragRef.current.movedPx;
      const allReleased = releasePointer(e);

      if (
        allReleased &&
        !livePropsRef.current.focusWorkId &&
        wasPrimaryDown &&
        totalMoved <= DRAG_CLICK_THRESHOLD_PX
      ) {
        const hit = pickTargetAt(e.clientX, e.clientY);
        if (hit) {
          onSelectTarget(hit);
        }
      }
    },
    [onSelectTarget, pickTargetAt, releasePointer]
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
          aria-label="暗紫霓虹街机风 3D 等轴角落书房：按住拖拽可在正面四周自由旋转视角，滚轮缩放，点击桌上与墙面的 5 件立体像素物品触发专属过场进入对应作品，点击桌前主角转身挥手打招呼"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={(e) => {
            releasePointer(e);
          }}
          onPointerLeave={() => {
            if (!dragRef.current.down) {
              onHoverTargetChange(null);
            }
          }}
          onWheel={handleWheel}
        />

        {/* 复刻参考图 C 的四角暗紫霓虹街机双色像素电路角框 */}
        <SynthArcadeCornerSvg className="synth-corner synth-corner--tl" />
        <SynthArcadeCornerSvg className="synth-corner synth-corner--tr" />
        <SynthArcadeCornerSvg className="synth-corner synth-corner--bl" />
        <SynthArcadeCornerSvg className="synth-corner synth-corner--br" />

        {/* 左下角街机像素操控微提示（对话展开时自动收起避免遮挡） */}
        {characterPhase !== 'greeting-front' && !focusWorkId && (
          <div className="spatial-orbit-hint" aria-hidden="true">
            <span>[DRAG] 正面四周旋转 · [SCROLL] 缩放 · [CLICK] 专属过场进入作品</span>
          </div>
        )}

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
      </div>
    </main>
  );
}
