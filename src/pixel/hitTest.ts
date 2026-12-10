import type { WorkId } from '../data/deskWorks';

export const SCENE_WIDTH = 320;
export const SCENE_HEIGHT = 180;

export type SceneTargetId = WorkId | 'creator' | 'window';

export interface PixelRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * 全部 7 大交互热区（逻辑 320×180 坐标系，经过严格防遮挡排版校验）：
 * - 主角位于 y = 106..178（头顶 y = 108，严格低于显示器屏幕底边 y = 95）
 * - 5 件作品分别占据 5 个独立无重叠区域
 */
export const SCENE_HOTSPOTS: Record<SceneTargetId, PixelRect> = {
  'digital-twin': { x: 24, y: 14, w: 78, h: 52 },      // 墙上像素学校地图
  window: { x: 224, y: 12, w: 74, h: 56 },              // 右侧清新像素窗户（时段切换彩蛋）
  'ai-prompts': { x: 26, y: 74, w: 46, h: 40 },         // 书桌左后侧像素相框
  pickleball: { x: 110, y: 36, w: 100, h: 66 },         // 书桌正中复古像素显示器（匹克球）
  'smart-remote': { x: 78, y: 92, w: 30, h: 44 },       // 书桌左前方立式 NFC 底座智能遥控器
  'electronic-flower': { x: 212, y: 74, w: 44, h: 56 }, // 书桌右前方双腔黑陶电子花
  creator: { x: 132, y: 106, w: 56, h: 72 },            // 书桌前下方背坐的主角（点击转身打招呼）
};

/** 前景优先命中顺序（最靠前的物件优先响应点击） */
const HIT_PRIORITY: SceneTargetId[] = [
  'creator',
  'smart-remote',
  'electronic-flower',
  'ai-prompts',
  'pickleball',
  'digital-twin',
  'window',
];

export function hitTestScene(logicalX: number, logicalY: number): SceneTargetId | null {
  if (logicalX < 0 || logicalX > SCENE_WIDTH || logicalY < 0 || logicalY > SCENE_HEIGHT) {
    return null;
  }
  for (const id of HIT_PRIORITY) {
    const r = SCENE_HOTSPOTS[id];
    if (logicalX >= r.x && logicalX <= r.x + r.w && logicalY >= r.y && logicalY <= r.y + r.h) {
      return id;
    }
  }
  return null;
}

export function clientToLogical(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number }
): { x: number; y: number } {
  const nx = (clientX - rect.left) / Math.max(1, rect.width);
  const ny = (clientY - rect.top) / Math.max(1, rect.height);
  return {
    x: nx * SCENE_WIDTH,
    y: ny * SCENE_HEIGHT,
  };
}
