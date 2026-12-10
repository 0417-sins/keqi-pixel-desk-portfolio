import { forwardRef } from 'react';
import { DESK_WORKS, type WorkId } from '../data/deskWorks';
import type { SceneTargetId } from '../pixel/hitTest';
import { ROOM_PALETTES, type RoomTimeMode } from '../pixel/palette';

interface HoverBubbleProps {
  target: SceneTargetId | null;
  timeMode: RoomTimeMode;
  creatorGreeting: boolean;
  configuredUrls: Partial<Record<WorkId, string | null>>;
}

/**
 * 实时跟随 3D 体素物件锚点投影的暗紫霓虹街机像素 RPG 导览卡
 */
export const HoverBubble = forwardRef<HTMLDivElement, HoverBubbleProps>(function HoverBubble(
  { target, timeMode, creatorGreeting, configuredUrls },
  ref
) {
  if (!target) return null;

  let title = '';
  let tag = '';
  let tagBg = '#38BDF8';
  let desc = '';
  let cta = '';

  if (target === 'creator') {
    title = '彭克琪 · KEQI';
    tag = 'CREATOR';
    tagBg = '#F43F5E';
    desc = creatorGreeting
      ? '正在向你挥手打招呼！再次点击转回书桌前继续敲代码。'
      : '双手正专注敲击机械键盘与滑动鼠标，点击我就会 180° 转过电竞椅向你挥手自我介绍！';
    cta = creatorGreeting ? '[CLICK] 转回工作状态' : '[CLICK] 180° 转身挥手对话 ▶';
  } else if (target === 'window') {
    const pal = ROOM_PALETTES[timeMode];
    title = `赛博像素夜窗 · ${pal.label}`;
    tag = 'NEON MOOD';
    tagBg = '#A855F7';
    desc = '切换暗黑工作室双色霓虹背光氛围（暗紫霓虹夜 / 绯红流金夜 / 深空电青夜）。';
    cta = '[CLICK] 切换暗夜霓虹光影 ▶';
  } else {
    const work = DESK_WORKS.find((w) => w.id === target);
    if (!work) return null;
    const hasUrl = Boolean(configuredUrls[work.id]);
    title = work.title;
    tag = work.objectName;
    tagBg = work.accentColor;
    desc = work.tagline;
    if (!hasUrl) {
      cta = '[CLICK] 配置作品网址 ▶';
    } else if (work.openMode === 'external') {
      cta = '[CLICK] 新窗口启动独立网站 ↗';
    } else {
      cta = '[CLICK] 触发专属过场进入作品 ▶';
    }
  }

  return (
    <div
      ref={ref}
      className="spatial-hover-card"
      data-testid="scene-hover-bubble"
      style={{ left: '50%', top: '38%', borderColor: tagBg }}
      role="status"
      aria-live="polite"
    >
      <div className="spatial-hover-head">
        <span className="spatial-hover-title">{title}</span>
        <span className="spatial-hover-tag" style={{ backgroundColor: tagBg }}>
          {tag}
        </span>
      </div>
      <p className="spatial-hover-desc">{desc}</p>
      <div className="spatial-hover-cta" style={{ color: tagBg }}>
        {cta}
      </div>
    </div>
  );
});
