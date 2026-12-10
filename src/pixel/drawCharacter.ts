import type { CharacterPhase } from '../core/characterState';
import { SCENE_HOTSPOTS } from './hitTest';
import type { RoomPalette } from './palette';
import { drawInteractiveSprite, pxPixel, pxRect, pxRoundedBox } from './pixelUtils';

/**
 * 绘制书桌正前下方的年轻创作者主角（精准还原用户参考图特征）：
 * - 层次分明、微碎刘海覆眉的漆黑短发（#1E202C + 深蓝灰高光）
 * - 明快复古朱红连帽外套（#DF3B36）内搭暖米白 T 恤（#FAF3E3）
 * - 4 态完整帧动画：背坐敲键盘 -> 侧转 -> 正面微笑高举右手挥手打招呼 -> 转回工作
 * - 头顶严格落在显示器屏幕下沿之下，零遮挡 5 件作品！
 */
export function drawDeskCreator(
  ctx: CanvasRenderingContext2D,
  palette: RoomPalette,
  phase: CharacterPhase,
  timeSec: number,
  hovered: boolean
): void {
  const rect = SCENE_HOTSPOTS.creator;

  drawInteractiveSprite(
    ctx,
    rect.x,
    rect.y,
    rect.w,
    rect.h,
    hovered,
    '#FFFFFF',
    1,
    (sctx) => {
      if (phase === 'idle-back') {
        drawBackSittingPose(sctx, palette.outline, timeSec);
      } else if (phase === 'turning-to-front' || phase === 'turning-to-back') {
        drawSideTurnPose(sctx, palette.outline);
      } else {
        drawFrontGreetingPose(sctx, palette.outline, timeSec);
      }
    }
  );
}

/** 状态 1：背对镜头坐在书桌前敲键盘（轻微呼吸 + 敲键动效） */
function drawBackSittingPose(ctx: CanvasRenderingContext2D, ol: string, timeSec: number): void {
  const breathe = Math.floor(timeSec * 2.4) % 2;
  const typingL = Math.floor(timeSec * 7) % 2;
  const typingR = (typingL + 1) % 2;

  // 滑轮椅底脚与底座（位于画面最底部 y = 58..71）
  pxRect(ctx, 25, 58, 6, 9, '#49546E');
  pxRect(ctx, 16, 66, 24, 3, ol);
  pxRect(ctx, 17, 67, 22, 1, '#8494B2');
  pxRect(ctx, 16, 69, 3, 2, ol);
  pxRect(ctx, 27, 69, 3, 2, ol);
  pxRect(ctx, 37, 69, 3, 2, ol);

  // 左右抬起搭在键盘/桌沿的袖子与小手
  pxRoundedBox(ctx, 8, 28 + typingL, 9, 10, '#DF3B36', ol, '#FF685C');
  pxRoundedBox(ctx, 39, 28 + typingR, 9, 10, '#DF3B36', ol, '#FF685C');

  // 复古红连帽卫衣躯干背面（宽肩精炼）
  pxRoundedBox(ctx, 11, 27 + breathe, 34, 24, '#DF3B36', ol, '#FF685C');
  // 卫衣背面下垂的自然褶皱红兜帽（超有辨识度）
  pxRoundedBox(ctx, 17, 25 + breathe, 22, 11, '#C52C29', ol, '#EF4E46');
  pxRect(ctx, 21, 31 + breathe, 14, 2, '#991E20');
  // 两侧衣服暗面褶皱
  pxRect(ctx, 13, 38 + breathe, 3, 10, '#A82325');
  pxRect(ctx, 40, 38 + breathe, 3, 10, '#A82325');

  // 椅背遮挡下半身（清新浅蓝灰人体工学像素椅背）
  pxRoundedBox(ctx, 13, 41, 30, 19, '#5E7294', ol, '#869EC4');
  pxRect(ctx, 16, 44, 24, 12, '#4C5E7D');
  pxRect(ctx, 18, 46, 20, 2, '#738AB0');

  // 后颈露出一小段肤色
  pxRect(ctx, 24, 23 + breathe, 8, 4, '#F5C49E');

  // 蓬松层次碎发黑短发背影（参考图发丝层次）
  const hy = 3 + breathe;
  pxRoundedBox(ctx, 16, hy + 1, 24, 21, '#1E202C', ol, '#3A3E57');
  // 发顶微翘尖刺与两鬓层次
  pxRect(ctx, 21, hy, 4, 2, '#1E202C');
  pxRect(ctx, 29, hy, 5, 2, '#1E202C');
  pxRect(ctx, 15, hy + 8, 2, 7, '#1E202C');
  pxRect(ctx, 39, hy + 8, 2, 7, '#1E202C');
  // 清新像素弧形顶发高光簇
  pxRect(ctx, 20, hy + 5, 5, 2, '#4A4F6E');
  pxRect(ctx, 28, hy + 4, 6, 2, '#4A4F6E');
  pxPixel(ctx, 24, hy + 6, '#656C91');
  pxPixel(ctx, 32, hy + 5, '#656C91');
  // 两侧隐约露出一点耳廓
  pxRect(ctx, 15, hy + 13, 2, 4, '#F2BE96');
  pxRect(ctx, 39, hy + 13, 2, 4, '#F2BE96');
}

/** 状态 2 / 4：侧身转椅过渡帧（丝滑衔接背影与正面） */
function drawSideTurnPose(ctx: CanvasRenderingContext2D, ol: string): void {
  // 椅脚与侧转座椅
  pxRect(ctx, 25, 58, 6, 9, '#49546E');
  pxRect(ctx, 17, 66, 22, 3, ol);
  pxRoundedBox(ctx, 16, 42, 24, 17, '#5E7294', ol, '#869EC4');

  // 侧身复古红连帽外套 + 侧边露出米白内搭
  pxRoundedBox(ctx, 15, 27, 26, 22, '#DF3B36', ol, '#FF685C');
  pxRect(ctx, 27, 29, 7, 17, '#FAF3E3');
  pxRect(ctx, 16, 28, 7, 10, '#B82627'); // 后侧兜帽

  // 侧脸与蓬松黑短发
  pxRoundedBox(ctx, 17, 4, 22, 22, '#1E202C', ol, '#3A3E57');
  // 露出半张侧脸与明亮眼睛
  pxRect(ctx, 27, 14, 10, 11, '#FAD0AA');
  pxRect(ctx, 32, 17, 2, 2, '#1E202C');
  pxPixel(ctx, 32, 17, '#FFFFFF');
  // 额前碎刘海
  pxRect(ctx, 26, 11, 11, 4, '#1E202C');
  pxRect(ctx, 21, 7, 8, 2, '#4A4F6E');
}

/** 状态 3：转过身来面向面试官，微笑并高举右手左右摇摆挥手打招呼！ */
function drawFrontGreetingPose(ctx: CanvasRenderingContext2D, ol: string, timeSec: number): void {
  const waveCycle = Math.floor(timeSec * 6.5) % 4;
  const handOffsetX = waveCycle === 0 ? -2 : waveCycle === 1 ? 0 : waveCycle === 2 ? 2 : 0;
  const handOffsetY = waveCycle % 2 === 0 ? -1 : 0;
  const bounce = Math.floor(timeSec * 3.2) % 2;

  // 滑轮椅底座与背后椅背（此时椅背在人物身后，隐约露在肩旁）
  pxRect(ctx, 25, 58, 6, 9, '#49546E');
  pxRect(ctx, 16, 66, 24, 3, ol);
  pxRect(ctx, 17, 67, 22, 1, '#8494B2');
  pxRoundedBox(ctx, 12, 34, 32, 24, '#5E7294', ol, '#869EC4');

  // 休闲深蓝牛仔裤坐姿双腿
  pxRoundedBox(ctx, 16, 48, 24, 12, '#3D527A', ol, '#5773A8');
  pxRect(ctx, 27, 50, 2, 9, ol);

  // 复古朱红敞开连帽外套 + 中央暖米白内搭 T 恤（高度呼应用户参考图！）
  pxRoundedBox(ctx, 13, 27 + bounce, 30, 23, '#DF3B36', ol, '#FF685C');
  // 中央敞开的暖米白内搭 T 恤
  pxRect(ctx, 21, 28 + bounce, 14, 21, '#FAF3E3');
  pxRect(ctx, 20, 28 + bounce, 1, 21, '#991E20');
  pxRect(ctx, 35, 28 + bounce, 1, 21, '#991E20');
  // 领口柔和褶皱与红色翻领兜帽边
  pxRect(ctx, 23, 30 + bounce, 10, 1, '#E2D6BE');
  pxRect(ctx, 16, 27 + bounce, 5, 5, '#C42B28');
  pxRect(ctx, 35, 27 + bounce, 5, 5, '#C42B28');

  // 垂在桌前的左手
  pxRoundedBox(ctx, 10, 31 + bounce, 7, 13, '#DF3B36', ol, '#FF685C');
  pxRoundedBox(ctx, 11, 42 + bounce, 5, 4, '#FAD0AA', ol);

  // 高举起来左右挥动打招呼的右手！（鲜明动态一眼可见）
  const armX = 41 + handOffsetX;
  const armY = 16 + handOffsetY + bounce;
  pxRoundedBox(ctx, 39, 25 + bounce, 7, 11, '#DF3B36', ol, '#FF685C');
  pxRoundedBox(ctx, armX, armY, 7, 11, '#DF3B36', ol, '#FF685C');
  pxRoundedBox(ctx, armX + 1, armY - 5, 6, 7, '#FAD0AA', ol, '#FFE8CE');
  // 挥手旁两条活泼的像素动态小弧线
  if (waveCycle % 2 === 0) {
    pxRect(ctx, armX + 8, armY - 4, 2, 1, '#FFF3B0');
    pxRect(ctx, armX + 9, armY - 1, 2, 1, '#FFF3B0');
  } else {
    pxRect(ctx, armX - 3, armY - 5, 2, 1, '#FFF3B0');
  }

  // 脖颈与下巴阴影
  pxRect(ctx, 24, 24 + bounce, 8, 4, '#E8B58E');

  // 头部轮廓：清俊少年瓜子脸 + 蓬松黑短碎刘海（贴合参考图）
  const hy = 3 + bounce;
  // 双耳
  pxRect(ctx, 15, hy + 13, 3, 5, '#F2BE96');
  pxRect(ctx, 38, hy + 13, 3, 5, '#F2BE96');
  // 脸部肤色基础
  pxRoundedBox(ctx, 17, hy + 6, 22, 18, '#FAD0AA', ol, '#FFE6CC');
  // 浓密有层次的漆黑短发与额前碎刘海（精准复刻参考图蓬松感）
  pxRoundedBox(ctx, 16, hy + 1, 24, 11, '#1E202C', ol, '#3D425C');
  // 顶部翘发丝
  pxRect(ctx, 21, hy, 4, 2, '#1E202C');
  pxRect(ctx, 29, hy, 5, 2, '#1E202C');
  // 两侧鬓角垂发
  pxRect(ctx, 16, hy + 9, 3, 7, '#1E202C');
  pxRect(ctx, 37, hy + 9, 3, 7, '#1E202C');
  // 覆眉碎刘海锯齿层次
  pxRect(ctx, 19, hy + 10, 3, 4, '#1E202C');
  pxRect(ctx, 24, hy + 10, 3, 5, '#1E202C');
  pxRect(ctx, 29, hy + 10, 4, 4, '#1E202C');
  pxRect(ctx, 34, hy + 10, 3, 3, '#1E202C');
  // 顶发高光点
  pxRect(ctx, 21, hy + 4, 4, 2, '#4A5070');
  pxRect(ctx, 29, hy + 4, 5, 2, '#4A5070');

  // 五官：英气剑眉、清澈大黑眸（带白色眼神光）、柔和微红脸颊与亲切微笑
  // 眉毛
  pxRect(ctx, 20, hy + 14, 5, 1, '#1E202C');
  pxRect(ctx, 31, hy + 14, 5, 1, '#1E202C');
  // 眼睛（含高光像素）
  pxRect(ctx, 21, hy + 16, 3, 3, '#1B1D28');
  pxPixel(ctx, 21, hy + 16, '#FFFFFF');
  pxRect(ctx, 32, hy + 16, 3, 3, '#1B1D28');
  pxPixel(ctx, 32, hy + 16, '#FFFFFF');
  // 清新微红腮红点
  pxRect(ctx, 19, hy + 19, 2, 1, '#F29A8E');
  pxRect(ctx, 35, hy + 19, 2, 1, '#F29A8E');
  // 温暖微笑嘴角
  pxRect(ctx, 25, hy + 20, 6, 1, '#A65D4C');
  pxPixel(ctx, 24, hy + 19, '#C97B68');
  pxPixel(ctx, 31, hy + 19, '#C97B68');
}
