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
 * 实时跟随 3D 空间物件锚点投影位置的现代磨砂悬浮导览卡
 */
export const HoverBubble = forwardRef<HTMLDivElement, HoverBubbleProps>(function HoverBubble(
  { target, timeMode, creatorGreeting, configuredUrls },
  ref
) {
  if (!target) return null;

  let title = '';
  let tag = '';
  let tagBg = '#14B8A6';
  let desc = '';
  let cta = '';

  if (target === 'creator') {
    title = '彭克琪 · KEQI';
    tag = '3D 创作者';
    tagBg = '#DF3B36';
    desc = creatorGreeting
      ? '正在向你挥手打招呼！再次点击可转回书桌前继续工作。'
      : '正专注坐在书桌前，点击我就会 180° 转过椅子向你挥手并做自我介绍！';
    cta = creatorGreeting ? '↺ 点击转回工作状态' : '👋 点击转身挥手打招呼';
  } else if (target === 'window') {
    const pal = ROOM_PALETTES[timeMode];
    title = `3D 景观木窗 · ${pal.label}`;
    tag = '光影切换';
    tagBg = '#3B82F6';
    desc = '实时切换 3D 书桌全局光照与窗外天色（清晨日光 / 暖橘黄昏 / 星空台灯）。';
    cta = '✨ 点击切换 3D 光影氛围';
  } else {
    const work = DESK_WORKS.find((w) => w.id === target);
    if (!work) return null;
    const hasUrl = Boolean(configuredUrls[work.id]);
    title = work.title;
    tag = work.objectName;
    tagBg = work.accentColor;
    desc = work.tagline;
    if (!hasUrl) {
      cta = '▶ 点击查看作品详情 / 绑定链接';
    } else if (work.openMode === 'external') {
      cta = '▶ 点击新窗口打开独立网站 ↗';
    } else {
      cta = '▶ 点击在站内全屏沉浸体验 →';
    }
  }

  return (
    <div
      ref={ref}
      className="spatial-hover-card"
      data-testid="scene-hover-bubble"
      style={{ left: '50%', top: '38%' }}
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
      <div className="spatial-hover-cta">{cta}</div>
    </div>
  );
});
