import { useCallback, useEffect, useRef } from 'react';
import type { CharacterPhase } from '../core/characterState';
import type { WorkId } from '../data/deskWorks';
import { drawDeskCreator } from '../pixel/drawCharacter';
import { drawDeskWorkItems } from '../pixel/drawItems';
import { drawPixelRoom, drawRoomAtmosphereOverlay } from '../pixel/drawRoom';
import {
  clientToLogical,
  hitTestScene,
  SCENE_HEIGHT,
  SCENE_WIDTH,
  type SceneTargetId,
} from '../pixel/hitTest';
import { ROOM_PALETTES, type RoomTimeMode } from '../pixel/palette';
import { HoverBubble } from './HoverBubble';
import { CreatorDialog } from './CreatorDialog';

interface PixelDeskStageProps {
  paused?: boolean;
  timeMode: RoomTimeMode;
  characterPhase: CharacterPhase;
  dialogueIndex: number;
  hoveredTarget: SceneTargetId | null;
  configuredUrls: Partial<Record<WorkId, string | null>>;
  onHoverTargetChange: (target: SceneTargetId | null) => void;
  onSelectTarget: (target: SceneTargetId) => void;
  onNextDialogue: () => void;
  onDismissDialogue: () => void;
}

/**
 * 320×180 实时像素书桌主舞台：
 * - 60fps 驱动飘云、匹克球对打、电子花星光、地图雷达、相框切换、主角呼吸与挥手帧动画
 * - 鼠标移动精准映射逻辑像素坐标，悬停触发 1px 纯白发光描边 + 清新游戏对话气泡
 */
export function PixelDeskStage({
  paused = false,
  timeMode,
  characterPhase,
  dialogueIndex,
  hoveredTarget,
  configuredUrls,
  onHoverTargetChange,
  onSelectTarget,
  onNextDialogue,
  onDismissDialogue,
}: PixelDeskStageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef({
    timeMode,
    characterPhase,
    hoveredTarget,
    configuredUrls,
  });

  stateRef.current = {
    timeMode,
    characterPhase,
    hoveredTarget,
    configuredUrls,
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const startMs = performance.now();

    const renderFrame = (nowMs: number) => {
      const timeSec = (nowMs - startMs) / 1000;
      const cur = stateRef.current;
      const palette = ROOM_PALETTES[cur.timeMode];

      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, SCENE_WIDTH, SCENE_HEIGHT);

      const configuredFlags: Partial<Record<WorkId, boolean>> = {
        pickleball: Boolean(cur.configuredUrls.pickleball),
        'smart-remote': Boolean(cur.configuredUrls['smart-remote']),
        'electronic-flower': Boolean(cur.configuredUrls['electronic-flower']),
        'digital-twin': Boolean(cur.configuredUrls['digital-twin']),
        'ai-prompts': Boolean(cur.configuredUrls['ai-prompts']),
      };

      // 1. 房间背景、窗外云朵、书桌、台灯与马克杯
      drawPixelRoom(ctx, palette, timeSec, cur.hoveredTarget === 'window');

      // 2. 墙面与桌面 5 件作品交互精灵（含悬停 1px 纯白外轮廓）
      drawDeskWorkItems(ctx, palette, timeSec, cur.hoveredTarget, configuredFlags);

      // 3. 书桌前下方的主角（背坐敲键盘 / 转身 / 正面挥手微笑）
      drawDeskCreator(
        ctx,
        palette,
        cur.characterPhase,
        timeSec,
        cur.hoveredTarget === 'creator'
      );

      // 4. 窗外阳光光柱与黄昏/夜晚环境氛围柔光
      drawRoomAtmosphereOverlay(ctx, palette);

      rafId = window.requestAnimationFrame(renderFrame);
    };

    if (!paused) {
      rafId = window.requestAnimationFrame(renderFrame);
    }
    return () => window.cancelAnimationFrame(rafId);
  }, [paused]);

  const resolveHit = useCallback((clientX: number, clientY: number): SceneTargetId | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const { x, y } = clientToLogical(clientX, clientY, rect);
    return hitTestScene(x, y);
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      const hit = resolveHit(e.clientX, e.clientY);
      if (hit !== stateRef.current.hoveredTarget) {
        onHoverTargetChange(hit);
      }
    },
    [onHoverTargetChange, resolveHit]
  );

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      const hit = resolveHit(e.clientX, e.clientY);
      if (hit) {
        onSelectTarget(hit);
      }
    },
    [onSelectTarget, resolveHit]
  );

  return (
    <main className="desk-stage-wrapper">
      <div className="desk-canvas-frame">
        <canvas
          ref={canvasRef}
          width={SCENE_WIDTH}
          height={SCENE_HEIGHT}
          data-testid="pixel-desk-canvas"
          className={`desk-pixel-canvas ${hoveredTarget ? 'is-interactive' : ''}`}
          aria-label="清新像素风互动创作者书桌：点击电脑、遥控器、电子花、墙上学校地图与相框跳转对应作品网站，点击书桌前的人物转身打招呼"
          onPointerMove={handlePointerMove}
          onPointerLeave={() => onHoverTargetChange(null)}
          onClick={handleClick}
        />

        {/* RPG 对话框未打开时展示悬停像素气泡，防止气泡与对话框重叠 */}
        {characterPhase !== 'greeting-front' && (
          <HoverBubble
            target={hoveredTarget}
            timeMode={timeMode}
            creatorGreeting={false}
            configuredUrls={configuredUrls}
          />
        )}

        {/* 点击主角转身后弹出 RPG 像素自我介绍对话框 */}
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
