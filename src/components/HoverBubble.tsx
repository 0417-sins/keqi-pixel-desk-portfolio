import { DESK_WORKS, type WorkId } from '../data/deskWorks';
import { SCENE_HEIGHT, SCENE_HOTSPOTS, SCENE_WIDTH, type SceneTargetId } from '../pixel/hitTest';
import type { RoomTimeMode } from '../pixel/palette';
import { ROOM_PALETTES } from '../pixel/palette';

interface HoverBubbleProps {
  target: SceneTargetId | null;
  timeMode: RoomTimeMode;
  creatorGreeting: boolean;
  configuredUrls: Partial<Record<WorkId, string | null>>;
}

/**
 * 像素风悬停游戏气泡：自动根据热区位置定位在物件上方或下方，防截断
 */
export function HoverBubble({
  target,
  timeMode,
  creatorGreeting,
  configuredUrls,
}: HoverBubbleProps) {
  if (!target) return null;

  const rect = SCENE_HOTSPOTS[target];
  const centerXPercent = Math.min(82, Math.max(18, ((rect.x + rect.w / 2) / SCENE_WIDTH) * 100));
  const placeBelow = rect.y < 36;
  const topPercent = placeBelow
    ? ((rect.y + rect.h + 4) / SCENE_HEIGHT) * 100
    : ((rect.y - 4) / SCENE_HEIGHT) * 100;

  let title = '';
  let tag = '';
  let tagBg = '#38B2AC';
  let desc = '';
  let cta = '';

  if (target === 'creator') {
    title = '彭克琪 · KEQI';
    tag = '创作者';
    tagBg = '#DF3B36';
    desc = creatorGreeting
      ? '正在向你挥手打招呼！点击可转回桌前继续工作。'
      : '正专注坐在书桌前，点击我就会转过身来打招呼并自我介绍！';
    cta = creatorGreeting ? '↺ 点击转回工作状态' : '👋 点击转身打招呼';
  } else if (target === 'window') {
    const pal = ROOM_PALETTES[timeMode];
    title = `像素小窗 · ${pal.label}`;
    tag = '彩蛋';
    tagBg = '#4AB3F4';
    desc = '切换书桌房间的光线与窗外风景（清晨日光 / 暖橘黄昏 / 星空夜灯）。';
    cta = '✨ 点击切换房间时段';
  } else {
    const work = DESK_WORKS.find((w) => w.id === target);
    if (!work) return null;
    const hasUrl = Boolean(configuredUrls[work.id]);
    title = work.title;
    tag = work.objectName;
    tagBg = work.accentColor;
    desc = work.tagline;
    if (!hasUrl) {
      cta = '▶ 点击查看作品卡片 / 填入网址';
    } else if (work.openMode === 'external') {
      cta = '▶ 点击单独跳转独立游戏网站 ↗';
    } else {
      cta = '▶ 点击在主站打开浏览页 →';
    }
  }

  return (
    <div
      className={`pixel-hover-bubble ${placeBelow ? 'is-below' : ''}`}
      data-testid="scene-hover-bubble"
      style={{
        left: `${centerXPercent.toFixed(1)}%`,
        top: `${topPercent.toFixed(1)}%`,
      }}
      role="status"
      aria-live="polite"
    >
      <div className="pixel-hover-bubble-head">
        <span className="pixel-hover-title">{title}</span>
        <span className="pixel-hover-tag" style={{ backgroundColor: tagBg }}>
          {tag}
        </span>
      </div>
      <p className="pixel-hover-desc">{desc}</p>
      <div className="pixel-hover-cta">{cta}</div>
    </div>
  );
}
