import type { WorkId } from '../data/deskWorks';
import { SCENE_HOTSPOTS, type SceneTargetId } from './hitTest';
import type { RoomPalette } from './palette';
import {
  drawInteractiveSprite,
  pxBox,
  pxDitherRect,
  pxPixel,
  pxRect,
  pxRoundedBox,
} from './pixelUtils';

/**
 * 统一绘制桌面与墙面上的 5 大可点击像素作品物件（严格对齐各项目最终版视觉特征）：
 * 1. 墙上天商校园 3D 动态地图 (digital-twin)
 * 2. 桌上 AI 生图提示词与云端词库相框 (ai-prompts)
 * 3. 桌上中央破界匹克球 · PADDLE SHIFT 3D 显示器 (pickleball)
 * 4. 桌上左前 REMOD V5.0 模块化立式遥控器 (smart-remote)
 * 5. 桌上右前 E-FLOWER「息生 · 俯岚」双腔黑陶电子花 (electronic-flower)
 */
export function drawDeskWorkItems(
  ctx: CanvasRenderingContext2D,
  palette: RoomPalette,
  timeSec: number,
  hoveredTarget: SceneTargetId | null,
  configuredMap: Partial<Record<WorkId, boolean>>
): void {
  const ol = palette.outline;

  // 1. 墙上天商校园地图 -> 数字孪生校园
  const mapRect = SCENE_HOTSPOTS['digital-twin'];
  drawInteractiveSprite(
    ctx,
    mapRect.x,
    mapRect.y,
    mapRect.w,
    mapRect.h,
    hoveredTarget === 'digital-twin',
    '#FFFFFF',
    1,
    (sctx) => {
      drawSchoolMapSprite(sctx, mapRect.w, mapRect.h, ol, timeSec, Boolean(configuredMap['digital-twin']));
    }
  );

  // 2. 桌上左后相框 -> AI 生图提示词集与云端提示词库
  const frameRect = SCENE_HOTSPOTS['ai-prompts'];
  drawInteractiveSprite(
    ctx,
    frameRect.x,
    frameRect.y,
    frameRect.w,
    frameRect.h,
    hoveredTarget === 'ai-prompts',
    '#FFFFFF',
    2,
    (sctx) => {
      drawPhotoFrameSprite(sctx, frameRect.w, frameRect.h, ol, timeSec);
    }
  );

  // 3. 桌上正中复古像素显示器 -> 破界匹克球 PADDLE SHIFT 3D
  const monRect = SCENE_HOTSPOTS.pickleball;
  drawInteractiveSprite(
    ctx,
    monRect.x,
    monRect.y,
    monRect.w,
    monRect.h,
    hoveredTarget === 'pickleball',
    '#FFFFFF',
    1,
    (sctx) => {
      drawMonitorPickleballSprite(sctx, monRect.w, monRect.h, ol, timeSec, palette.lampGlow);
    }
  );

  // 4. 桌上左前立式 NFC 底座遥控器 -> REMOD V5.0 模块化智能遥控器
  const remRect = SCENE_HOTSPOTS['smart-remote'];
  drawInteractiveSprite(
    ctx,
    remRect.x,
    remRect.y,
    remRect.w,
    remRect.h,
    hoveredTarget === 'smart-remote',
    '#FFFFFF',
    2,
    (sctx) => {
      drawSmartRemoteSprite(sctx, remRect.w, remRect.h, ol, timeSec, hoveredTarget === 'smart-remote');
    }
  );

  // 5. 桌上右前双腔黑陶电子花 -> E-FLOWER「息生 · 俯岚」
  const flwRect = SCENE_HOTSPOTS['electronic-flower'];
  drawInteractiveSprite(
    ctx,
    flwRect.x,
    flwRect.y,
    flwRect.w,
    flwRect.h,
    hoveredTarget === 'electronic-flower',
    '#FFFFFF',
    2,
    (sctx) => {
      drawElectronicFlowerSprite(
        sctx,
        flwRect.w,
        flwRect.h,
        ol,
        timeSec,
        hoveredTarget === 'electronic-flower',
        palette.lampGlow
      );
    }
  );
}

/** 1. 墙上天商校园平面布局地图（北湖/南湖、北区田径场与青年湖、91号新图书馆、东侧主校门） */
function drawSchoolMapSprite(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  ol: string,
  timeSec: number,
  hasLink: boolean
): void {
  // 墙面小挂钩
  pxRect(ctx, Math.floor(w / 2) - 1, 0, 3, 2, '#9A8B7A');
  // 浅原木画框
  pxBox(ctx, 0, 2, w, h - 2, '#E2B47D', ol, '#F7D9AF');
  // 清透米白校园规划底图（内部绘图区 x = 4..73, y = 6..47）
  pxBox(ctx, 3, 5, w - 6, h - 8, '#F6F7F0', ol);

  const innerX = 4;
  const innerY = 6;
  const innerW = w - 8;
  const innerH = h - 10;

  // 校园绿化带底色（西侧双湖绿地、北缘绿带、东区草坪）
  pxRect(ctx, innerX, innerY, innerW, 5, '#BCE8C4');
  pxRect(ctx, innerX + 1, innerY + 5, 22, innerH - 7, '#C8EED0');
  pxRect(ctx, innerX + 46, innerY + 6, innerW - 47, innerH - 8, '#D8F3DC');

  // 纵横校园主干路网（含东西向中央迎宾大道直通东侧主校门）
  pxRect(ctx, innerX + 1, 25, innerW - 3, 3, '#CFD8E3');
  pxRect(ctx, innerX + 2, 26, innerW - 5, 1, '#FFFFFF');
  // 南北中轴主路（分隔西侧双湖与中东教学区）
  pxRect(ctx, 27, innerY + 1, 3, innerH - 2, '#CFD8E3');
  pxRect(ctx, 28, innerY + 2, 1, innerH - 4, '#FFFFFF');
  // 中北部横路 & 东区纵路
  pxRect(ctx, 28, 19, 43, 2, '#CFD8E3');
  pxRect(ctx, 51, innerY + 2, 2, innerH - 4, '#CFD8E3');

  // 西侧双大蓝湖：北湖（偏左上）与南湖（偏左下）
  pxRoundedBox(ctx, 8, 11, 16, 11, '#38BDF8', '#1D6FA5', '#93E2FE');
  pxRect(ctx, 7, 14, 2, 5, '#38BDF8');
  pxRect(ctx, 11, 10, 8, 2, '#38BDF8');
  pxPixel(ctx, 15, 16, '#E0F7FF');

  pxRoundedBox(ctx, 8, 30, 17, 11, '#2BA8E8', '#1D6FA5', '#7DD3FC');
  pxRect(ctx, 6, 34, 3, 5, '#2BA8E8');
  pxPixel(ctx, 16, 35, '#E0F7FF');
  // 双湖中心环岛喷泉广场
  pxRect(ctx, 26, 25, 3, 3, '#93C5FD');
  pxPixel(ctx, 27, 26, '#FFFFFF');

  // 中北部：绿色椭圆形运动场跑道（外砖红跑道 + 内绿茵场）与东侧青年湖（含双亭黄点）
  pxRoundedBox(ctx, 31, 8, 9, 10, '#E06D53', '#9A3412', '#F49B85');
  pxRect(ctx, 33, 10, 5, 6, '#58B58A');
  pxRect(ctx, 33, 13, 5, 1, '#FFFFFF');

  pxRoundedBox(ctx, 41, 9, 10, 9, '#38BDF8', '#1D6FA5', '#93E2FE');
  pxRect(ctx, 45, 13, 2, 2, '#FACC15'); // 青年湖心双亭地标
  pxPixel(ctx, 45, 12, '#EF4444');

  // 中东部：91号新图书馆（显眼天蓝色顶矩形大建筑）及周边浅蓝教学楼群
  pxBox(ctx, 34, 29, 13, 7, '#38BDF8', ol, '#E0F2FE');
  pxRect(ctx, 36, 31, 9, 3, '#7DD3FC');
  pxPixel(ctx, 40, 30, '#EF4444'); // 91号新图书馆红色地标点

  // 周边有序浅蓝教学楼群与南区田径场
  pxBox(ctx, 54, 9, 9, 5, '#93C5FD', '#3B6EA5', '#DBEAFE');
  pxBox(ctx, 54, 15, 12, 4, '#60A5FA', '#3B6EA5', '#BFDBFE');
  pxBox(ctx, 33, 21, 9, 3, '#93C5FD', '#3B6EA5', '#DBEAFE');
  pxBox(ctx, 44, 21, 6, 3, '#F97316', '#9A3412', '#FDBA74');
  pxBox(ctx, 54, 21, 11, 3, '#93C5FD', '#3B6EA5', '#DBEAFE');
  pxRoundedBox(ctx, 54, 29, 8, 9, '#E06D53', '#9A3412', '#F49B85');
  pxRect(ctx, 56, 31, 4, 5, '#58B58A');
  pxBox(ctx, 33, 38, 12, 5, '#93C5FD', '#3B6EA5', '#DBEAFE');
  pxBox(ctx, 54, 39, 11, 4, '#60A5FA', '#3B6EA5', '#BFDBFE');

  // 东侧主校门迎宾广场与门楼标志（x = 65..71, y = 22..30）
  pxRect(ctx, 64, 24, 4, 5, '#F3E8D2');
  pxRect(ctx, 68, 23, 3, 7, '#FFFDF7');
  pxRect(ctx, 69, 24, 2, 5, '#EF4444');
  pxRect(ctx, 68, 22, 4, 2, '#FACC15');

  // 动态数字孪生雷达扫描光圈
  const pulse = Math.floor(timeSec * 4) % 6;
  const cx = 40;
  const cy = 26;
  pxRect(ctx, cx - 1, cy - 1, 3, 3, hasLink ? '#10B981' : '#2563EB');
  pxPixel(ctx, cx, cy, '#FFFFFF');
  const rad = 3 + pulse * 2;
  ctx.strokeStyle = 'rgba(37, 99, 235, 0.55)';
  ctx.lineWidth = 1;
  ctx.strokeRect(cx - rad + 0.5, cy - rad + 0.5, rad * 2, rad * 2);

  // 左下角微型校园图例条
  pxRect(ctx, 6, h - 8, 16, 3, '#272D45');
  pxRect(ctx, 7, h - 7, 5, 1, '#58B58A');
  pxRect(ctx, 14, h - 7, 6, 1, '#38BDF8');
}

/** 2. 书桌左后侧像素相框（AI 生图提示词集与云端提示词库 · 3 帧 AIGC 概念视觉轮播） */
function drawPhotoFrameSprite(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  ol: string,
  timeSec: number
): void {
  // 桌底投影
  pxRect(ctx, 3, h - 3, w - 6, 3, 'rgba(39, 45, 69, 0.24)');
  // 木质立式相框底座
  pxBox(ctx, 4, h - 5, w - 8, 4, '#C88952', ol, '#E9B986');
  // 浅原木相框主体
  pxRoundedBox(ctx, 2, 3, w - 4, h - 7, '#E8BC84', ol, '#FCE2BA');
  // 白色内卡纸
  pxBox(ctx, 5, 6, w - 10, h - 13, '#FFFDF7', ol);

  // 画心区域（30×20 像素小画廊）
  const ix = 8;
  const iy = 9;
  const iw = w - 16;
  const ih = h - 20;
  const artH = ih - 2; // 底部留 2px Prompt 色标条
  const slideIdx = Math.floor(timeSec / 3.5) % 3;

  if (slideIdx === 0) {
    // 主题 1：棚拍人像光影剪影（柔光环形光 + 霓虹粉青边缘光）
    pxRect(ctx, ix, iy, iw, artH, '#1E243B');
    pxRoundedBox(ctx, ix + 8, iy + 1, 14, 14, '#38BDF8', '#1E243B', '#F472B6');
    pxRect(ctx, ix + 10, iy + 3, 10, 10, '#1E243B');
    // 剪影头肩 + 两侧轮廓边缘光
    pxRoundedBox(ctx, ix + 12, iy + 4, 6, 7, '#0F172A', '#0F172A');
    pxRect(ctx, ix + 9, iy + 12, 12, artH - 12, '#0F172A');
    pxRect(ctx, ix + 11, iy + 5, 1, 5, '#67E8F9');
    pxRect(ctx, ix + 18, iy + 5, 1, 5, '#FB7185');
    pxRect(ctx, ix + 9, iy + 12, 2, 5, '#67E8F9');
    pxRect(ctx, ix + 19, iy + 12, 2, 5, '#FB7185');
    // 底部 Prompt 色标条
    const tokens = ['#38BDF8', '#F472B6', '#1E243B', '#67E8F9', '#FB7185'];
    tokens.forEach((col, i) => pxRect(ctx, ix + i * 6, iy + artH, 6, 2, col));
  } else if (slideIdx === 1) {
    // 主题 2：工业设计概念悬浮材质球 / 极简器物渲染（磨砂玻璃与金属光斑）
    pxRect(ctx, ix, iy, iw, 9, '#DCE7F3');
    pxRect(ctx, ix, iy + 9, iw, artH - 9, '#B8CBE0');
    // 地面投影
    pxRect(ctx, ix + 10, iy + 14, 10, 2, 'rgba(30, 41, 59, 0.28)');
    // 悬浮材质球
    pxRoundedBox(ctx, ix + 9, iy + 2, 12, 11, '#E2E8F0', '#475569', '#FFFFFF');
    pxRect(ctx, ix + 11, iy + 4, 3, 3, '#FFFFFF');
    pxRect(ctx, ix + 16, iy + 8, 3, 3, '#92B1A1');
    pxPixel(ctx, ix + 12, iy + 4, '#FCD34D');
    const tokens = ['#E2E8F0', '#92B1A1', '#FCD34D', '#475569', '#B8CBE0'];
    tokens.forEach((col, i) => pxRect(ctx, ix + i * 6, iy + artH, 6, 2, col));
  } else {
    // 主题 3：电影感夕阳山海胶片构图
    pxRect(ctx, ix, iy, iw, 2, '#181C2E');
    pxRect(ctx, ix, iy + 2, iw, 4, '#FF7E5F');
    pxRect(ctx, ix, iy + 6, iw, 4, '#FEB47B');
    pxRect(ctx, ix + 12, iy + 4, 6, 5, '#FFF3B0');
    pxRect(ctx, ix, iy + 10, iw, 3, '#3D3459');
    pxRect(ctx, ix + 4, iy + 8, 9, 2, '#534575');
    pxRect(ctx, ix, iy + 13, iw, artH - 15, '#4E6E9E');
    pxRect(ctx, ix + 11, iy + 14, 8, 1, '#FFD18C');
    pxRect(ctx, ix, iy + artH - 2, iw, 2, '#181C2E');
    const tokens = ['#FF7E5F', '#FEB47B', '#FFF3B0', '#3D3459', '#4E6E9E'];
    tokens.forEach((col, i) => pxRect(ctx, ix + i * 6, iy + artH, 6, 2, col));
  }

  // 右上角紧凑像素白云徽标（传递云端提示词库语义）
  const cx = w - 15;
  const cy = 0;
  pxRect(ctx, cx + 3, cy, 5, 1, ol);
  pxRect(ctx, cx + 1, cy + 1, 9, 1, ol);
  pxRect(ctx, cx, cy + 2, 12, 4, ol);
  pxRect(ctx, cx + 3, cy + 1, 5, 1, '#FFFFFF');
  pxRect(ctx, cx + 1, cy + 2, 10, 2, '#FFFFFF');
  pxRect(ctx, cx + 1, cy + 4, 10, 1, '#BAE6FD');
  pxPixel(ctx, cx + 8, cy + 3, '#38BDF8');

  // 金黄 AI 四角星芒（呼吸闪烁）
  const starY = Math.floor(timeSec * 3) % 2 === 0 ? 4 : 5;
  pxPixel(ctx, 5, starY, '#FFCF33');
  pxPixel(ctx, 4, starY + 1, '#FFF5B8');
  pxPixel(ctx, 6, starY + 1, '#FFF5B8');
  pxPixel(ctx, 5, starY + 2, '#FFCF33');
}

/** 3. 桌上正中奶白复古像素显示器（破界匹克球 · PADDLE SHIFT 3D 赛场实景） */
function drawMonitorPickleballSprite(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  ol: string,
  timeSec: number,
  nightGlow: boolean
): void {
  // 底座与支架（稳稳站在桌面 y = 51..65）
  pxRect(ctx, 28, h - 4, w - 56, 3, 'rgba(39, 45, 69, 0.25)');
  pxRoundedBox(ctx, 30, h - 8, w - 60, 6, '#D9E4E8', ol, '#FFFFFF');
  pxBox(ctx, 44, h - 15, 12, 9, '#C3D3DB', ol, '#EAF2F5');

  // 复古奶白圆角显示器外壳（h - 13 高度）
  const bodyH = h - 13;
  pxRoundedBox(ctx, 2, 1, w - 4, bodyH, '#F8F4E8', ol, '#FFFFFF');
  // 机身底部淡青蓝腰带 + 呼吸绿灯与微调旋钮
  pxRect(ctx, 4, bodyH - 5, w - 8, 4, '#C8EBE2');
  pxRect(ctx, w - 12, bodyH - 4, 3, 2, Math.sin(timeSec * 4) > 0 ? '#22C55E' : '#86EFAC');
  pxRect(ctx, w - 18, bodyH - 4, 2, 2, '#94A3B8');
  pxRect(ctx, w - 22, bodyH - 4, 2, 2, '#94A3B8');

  // 内屏（86×40 像素赛场）
  const sx = 7;
  const sy = 6;
  const sw = w - 14;
  const sh = bodyH - 13;
  pxBox(ctx, sx - 1, sy - 1, sw + 2, sh + 2, '#1C3F59', ol);

  // 高亮天蓝顶部 UI 与薄荷绿赛场草坪背景
  pxRect(ctx, sx, sy, sw, 9, nightGlow ? '#5ABAF0' : '#6CCAF8');
  pxRect(ctx, sx, sy + 6, sw, 3, '#9EE2FF');
  pxRect(ctx, sx, sy + 9, sw, sh - 9, nightGlow ? '#68C49B' : '#7CCFA8');
  pxRect(ctx, sx, sy + 24, sw, sh - 24, '#58B58A');

  // 左上角高亮青柠黄胶囊 UI 标与顶部 HUD 条
  pxRect(ctx, sx + 2, sy + 2, 9, 3, '#D9FF3E');
  pxPixel(ctx, sx + 4, sy + 3, '#1E293B');
  pxRect(ctx, sx + 14, sy + 2, 14, 2, '#FFFFFF');
  pxRect(ctx, sx + 30, sy + 2, 8, 2, '#C6F432');

  // 金色双拱门（球场北端对称拱起的大满贯穹顶弧拱）
  drawGoldArch(ctx, sx + 13, sy + 8, '#FFD447', '#B7791F');
  drawGoldArch(ctx, sx + 55, sy + 8, '#FFD447', '#B7791F');

  // 皇家蓝主球场 + 网前双侧红土厨房区
  const cx = sx + 11;
  const cy = sy + 14;
  const cw = sw - 22;
  const ch = sh - 17;
  pxRect(ctx, cx, cy, cw, ch, '#2459C6');
  pxRect(ctx, cx + 2, cy + 2, cw - 4, ch - 4, '#3B9AE1');
  // 网前红土厨房区（左右对称橙棕区）
  const netX = sx + Math.floor(sw / 2);
  pxRect(ctx, netX - 10, cy + 1, 20, ch - 2, '#C95D3A');
  pxRect(ctx, netX - 9, cy + 2, 18, ch - 4, '#FF6B4A');
  // 清晰纯白球场边线、厨房线、中线与中央虚线球网
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 1;
  ctx.strokeRect(cx + 0.5, cy + 0.5, cw - 1, ch - 1);
  pxRect(ctx, netX - 10, cy + 1, 1, ch - 2, '#FFFFFF');
  pxRect(ctx, netX + 10, cy + 1, 1, ch - 2, '#FFFFFF');
  pxRect(ctx, cx + 1, cy + Math.floor(ch / 2), netX - 10 - cx - 1, 1, 'rgba(255,255,255,0.85)');
  pxRect(ctx, netX + 11, cy + Math.floor(ch / 2), cx + cw - 1 - (netX + 11), 1, 'rgba(255,255,255,0.85)');
  for (let ny = cy - 1; ny < cy + ch + 1; ny += 2) {
    pxPixel(ctx, netX, ny, '#FFF9DB');
  }

  // 漂浮机甲球员（左白蓝机甲 + 右黑红机甲，带悬浮底座与轻微上下漂浮/挥拍）
  const bobL = Math.round(Math.sin(timeSec * 3.8));
  const bobR = Math.round(Math.cos(timeSec * 3.8));
  drawMiniMechaPlayer(ctx, cx + 5, cy + 6 + bobL, '#E2E8F0', '#38BDF8', '#67E8F9', true);
  drawMiniMechaPlayer(ctx, cx + cw - 11, cy + 6 + bobR, '#1E293B', '#EF4444', '#FACC15', false);

  // 右上角带孔荧光青柠黄匹克球图标
  const bx = sx + sw - 9;
  const by = sy + 1;
  pxRect(ctx, bx + 1, by, 4, 6, '#D9FF3E');
  pxRect(ctx, bx, by + 1, 6, 4, '#D9FF3E');
  pxPixel(ctx, bx + 2, by + 2, '#1E293B');
  pxPixel(ctx, bx + 4, by + 3, '#1E293B');

  // 场内往返弹跳的荧光青柠黄匹克球 + 地面落点影
  const cycle = (timeSec * 0.95) % 2;
  const progress = cycle < 1 ? cycle : 2 - cycle;
  const ballX = cx + 11 + progress * (cw - 24);
  const arcY = Math.sin(progress * Math.PI) * 8;
  const ballY = cy + Math.floor(ch * 0.52) - arcY;
  pxRect(ctx, ballX, cy + Math.floor(ch * 0.68), 3, 1, 'rgba(20, 40, 60, 0.42)');
  pxRect(ctx, ballX, ballY, 3, 3, '#D9FF3E');
  pxPixel(ctx, ballX + 1, ballY + 1, '#FFFFFF');
}

function drawGoldArch(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  gold: string,
  darkGold: string
): void {
  pxRect(ctx, x + 3, y, 12, 2, darkGold);
  pxRect(ctx, x + 4, y + 1, 10, 1, gold);
  pxRect(ctx, x + 1, y + 2, 3, 2, gold);
  pxRect(ctx, x + 14, y + 2, 3, 2, gold);
  pxRect(ctx, x, y + 4, 2, 3, darkGold);
  pxRect(ctx, x + 16, y + 4, 2, 3, darkGold);
  pxRect(ctx, x + 1, y + 4, 1, 3, gold);
  pxRect(ctx, x + 16, y + 4, 1, 3, gold);
}

function drawMiniMechaPlayer(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  bodyCol: string,
  trimCol: string,
  ringCol: string,
  facingRight: boolean
): void {
  // 悬浮光环底座
  pxRect(ctx, x, y + 10, 7, 1, ringCol);
  pxRect(ctx, x + 1, y + 11, 5, 1, '#FFFFFF');
  // 机甲躯干与头部护目镜
  pxRect(ctx, x + 1, y + 4, 5, 5, bodyCol);
  pxRect(ctx, x + 2, y + 5, 3, 2, trimCol);
  pxRect(ctx, x + 2, y + 1, 3, 3, bodyCol);
  pxRect(ctx, x + (facingRight ? 3 : 2), y + 2, 2, 1, trimCol);
  // 迷你球拍
  const paddleX = facingRight ? x + 6 : x - 2;
  pxRect(ctx, paddleX, y + 3, 2, 4, '#FF6B4A');
  pxPixel(ctx, paddleX, y + 7, '#F8FAFC');
}

/** 4. 桌上左前智能遥控器（REMOD V5.0 · 竖直立于纯白 NFC 底座 + 鼠尾草绿方形磁吸模块） */
function drawSmartRemoteSprite(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  ol: string,
  timeSec: number,
  hovered: boolean
): void {
  // 桌底投影
  pxRect(ctx, 3, h - 3, w - 6, 3, 'rgba(39, 45, 69, 0.24)');

  // 哑光纯白圆润竖直遥控器机身（宽 18px，居中插入底座）
  const bodyW = 18;
  const bodyX = Math.floor((w - bodyW) / 2);
  pxRoundedBox(ctx, bodyX, 2, bodyW, 29, '#F8FAFC', ol, '#FFFFFF');
  pxRect(ctx, bodyX + bodyW - 2, 4, 1, 25, '#E2E8F0');

  // 顶部 14×12 方形圆角磁吸模块（莫兰迪鼠尾草绿 #92B1A1 + 纯白面板）
  const modX = bodyX + 2;
  pxRoundedBox(ctx, modX, 4, 14, 12, '#92B1A1', '#6D8C7C', '#B4CEBF');
  pxRect(ctx, modX + 2, 6, 10, 8, '#FFFFFF');
  // 模块内部极简滑条与双键像素特征
  pxRect(ctx, modX + 3, 8, 8, 1, '#CBD5E1');
  pxRect(ctx, modX + (hovered ? 8 : 5), 7, 2, 3, '#92B1A1');
  pxRect(ctx, modX + 3, 11, 3, 2, '#64748B');
  pxRect(ctx, modX + 8, 11, 3, 2, hovered ? '#38BDF8' : '#92B1A1');

  // 中部 2px 隐藏式灰蓝状态条（Wi-Fi / 电量 / 沙发微图标）
  pxPixel(ctx, bodyX + 3, 17, '#94A3B8');
  pxRect(ctx, bodyX + 5, 17, 2, 1, '#94A3B8');
  pxRect(ctx, bodyX + 8, 17, 3, 2, '#64748B');
  pxRect(ctx, bodyX + 12, 17, 3, 1, '#94A3B8');

  // 下方圆形 OK 方向环（直径 10px）
  const ringX = bodyX + 4;
  const ringY = 20;
  pxRoundedBox(ctx, ringX, ringY, 10, 9, '#F1F5F9', '#CBD5E1', '#FFFFFF');
  pxPixel(ctx, ringX + 5, ringY + 1, '#3C6D8D'); // 上
  pxPixel(ctx, ringX + 5, ringY + 7, '#3C6D8D'); // 下
  pxPixel(ctx, ringX + 1, ringY + 4, '#3C6D8D'); // 左
  pxPixel(ctx, ringX + 8, ringY + 4, '#3C6D8D'); // 右
  pxRect(ctx, ringX + 3, ringY + 3, 4, 3, '#E2E8F0');
  pxRect(ctx, ringX + 4, ringY + 4, 2, 1, '#3C6D8D'); // OK 核心点

  // 底部圆角纯白 NFC 立式底座（底宽 24px、高 14px）
  const dockW = Math.min(w - 6, 24);
  const dockX = Math.floor((w - dockW) / 2);
  const dockY = h - 16;
  pxRoundedBox(ctx, dockX, dockY, dockW, 14, '#FFFFFF', ol, '#FFFFFF');
  pxRect(ctx, dockX + dockW - 3, dockY + 2, 2, 10, '#E2E8F0');
  pxRect(ctx, dockX + 2, dockY + 12, dockW - 4, 1, '#CBD5E1');
  pxRect(ctx, bodyX, dockY, bodyW, 1, '#CBD5E1');

  // 底座正面偏左竖向青/薄荷色指示灯条（2px 宽 × 9px 高）
  const ledPulse = Math.sin(timeSec * 3.2) > 0.2;
  pxRect(ctx, dockX + 3, dockY + 2, 1, 9, '#CBD5E1');
  pxRect(ctx, dockX + 4, dockY + 2, 2, 9, hovered ? '#38BDF8' : ledPulse ? '#5FA392' : '#7BBAA9');
  pxPixel(ctx, dockX + 4, dockY + 3, '#BAE6FD');
}

/** 5. 桌上右前电子花（E-FLOWER「息生 · 俯岚」：哑光黑陶双腔底座 + 喜马拉雅冰川蓝大花绿绒蒿） */
function drawElectronicFlowerSprite(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  ol: string,
  timeSec: number,
  hovered: boolean,
  nightGlow: boolean
): void {
  // 显式基于 w 与 h 计算双腔底座居中与底边坐标
  const baseW = Math.min(w - 4, 40);
  const baseH = 10;
  const baseX = Math.floor((w - baseW) / 2);
  const baseY = h - 13;
  const leftCx = baseX + 11;
  const rightCx = baseX + baseW - 10;

  const sway = Math.round(Math.sin(timeSec * (hovered ? 4.8 : 1.8)) * (hovered ? 1 : 0.6));
  const fx = leftCx + 5 + sway;
  const fy = baseY - 21;

  // 夜晚或悬停时在花朵周围绘制柔和冰川蓝光晕
  if (nightGlow || hovered) {
    ctx.fillStyle = hovered ? 'rgba(138, 216, 255, 0.34)' : 'rgba(138, 216, 255, 0.20)';
    ctx.beginPath();
    ctx.arc(fx, fy, 12, 0, Math.PI * 2);
    ctx.fill();
  }

  // 桌底投影
  pxRect(ctx, baseX + 2, h - 4, baseW - 4, 3, 'rgba(39, 45, 69, 0.26)');

  // 哑光黑陶跑道椭圆形双腔底座（#1E2229 主体 + #323844 顶缘高光）
  pxRoundedBox(ctx, baseX, baseY, baseW, baseH, '#1E2229', ol, '#323844');
  pxRect(ctx, baseX + 3, baseY + 1, baseW - 6, 2, '#323844');
  pxRect(ctx, baseX + 2, baseY + baseH - 3, baseW - 4, 2, '#14171D');

  // 左腔：暗色砾石颗粒点阵 + 中央古铜磁吸根环
  const gravelX = leftCx - 7;
  const gravelY = baseY + 2;
  pxRect(ctx, gravelX, gravelY, 14, 5, '#111827');
  pxDitherRect(ctx, gravelX + 1, gravelY + 1, 12, 3, '#374151', 2);
  pxDitherRect(ctx, gravelX + 2, gravelY + 1, 10, 3, '#4B5563', 3);
  pxPixel(ctx, gravelX + 2, gravelY + 2, '#6B7280');
  pxPixel(ctx, gravelX + 11, gravelY + 3, '#6B7280');
  // 古铜磁吸根环
  pxRect(ctx, leftCx - 2, gravelY + 1, 5, 3, '#8C6A3D');
  pxRect(ctx, leftCx - 1, gravelY + 1, 3, 1, '#D8AA63');

  // 右腔：拉丝古铜圆形茶垫（悬停/夜晚泛微暖琥珀光晕）
  const padX = rightCx - 6;
  const padY = baseY + 2;
  if (hovered || nightGlow) {
    pxRect(ctx, padX - 1, padY - 1, 14, 7, 'rgba(245, 158, 11, 0.35)');
  }
  pxRect(ctx, padX, padY, 12, 5, '#111827');
  pxRect(ctx, padX + 1, padY + 1, 10, 3, '#B88B4A');
  pxRect(ctx, padX + 2, padY + 2, 8, 1, '#8C6A3D');
  pxPixel(ctx, padX + 3, padY + 1, '#D8AA63');
  pxPixel(ctx, padX + 7, padY + 2, '#D8AA63');

  // 锯齿状鼠尾草绿基生叶片（偶有金色叶脉微闪）
  const veinSpark = Math.sin(timeSec * 2.2) > 0.7;
  // 左叶
  pxRect(ctx, leftCx - 9, baseY - 4, 8, 3, '#486250');
  pxRect(ctx, leftCx - 8, baseY - 3, 6, 2, '#7B9E82');
  pxPixel(ctx, leftCx - 10, baseY - 5, '#92B1A1');
  pxPixel(ctx, leftCx - 6, baseY - 5, '#92B1A1');
  pxPixel(ctx, leftCx - 5, baseY - 3, veinSpark ? '#FDE68A' : '#92B1A1');
  // 右叶
  pxRect(ctx, leftCx + 2, baseY - 4, 8, 3, '#486250');
  pxRect(ctx, leftCx + 3, baseY - 3, 6, 2, '#7B9E82');
  pxPixel(ctx, leftCx + 9, baseY - 5, '#92B1A1');
  pxPixel(ctx, leftCx + 5, baseY - 5, '#92B1A1');

  // 银绒苍青主花莛（微向右侧轻俯）
  for (let i = 0; i < 18; i++) {
    const sy = baseY - i;
    const sx = leftCx + Math.round((i / 18) * (fx - leftCx));
    pxRect(ctx, sx, sy, 2, 1, '#486250');
    pxPixel(ctx, sx, sy, i % 3 === 0 ? '#92B1A1' : '#6F8E72');
  }

  // 右侧优雅垂头蓝紫色侧花苞
  const budStemX = leftCx + 4;
  const budStemY = baseY - 9;
  const budX = leftCx + 15 + sway;
  const budY = baseY - 12;
  pxRect(ctx, budStemX, budStemY, 8, 1, '#6F8E72');
  pxRect(ctx, budStemX + 7, budStemY + 1, 4, 1, '#6F8E72');
  pxRect(ctx, budX - 1, budY, 4, 2, '#6F8E72');
  pxRoundedBox(ctx, budX - 2, budY + 1, 6, 6, '#4F6FA8', ol, '#6BA6D6');
  pxRect(ctx, budX, budY + 4, 2, 2, '#2E3A6B');

  // 喜马拉雅冰川蓝大花绿绒蒿盛开大花冠（冰川蓝渐变深靛紫）
  // 外层冰川蓝花瓣
  pxRoundedBox(ctx, fx - 5, fy - 11, 10, 9, '#6BA6D6', ol, '#BCE8FF');
  pxRoundedBox(ctx, fx - 6, fy + 2, 12, 8, '#6BA6D6', ol, '#8AD8FF');
  pxRoundedBox(ctx, fx - 12, fy - 5, 10, 9, '#8AD8FF', ol, '#BCE8FF');
  pxRoundedBox(ctx, fx + 2, fy - 5, 10, 9, '#8AD8FF', ol, '#BCE8FF');
  // 瓣心渐变深靛蓝紫环
  pxRoundedBox(ctx, fx - 5, fy - 5, 10, 10, '#3B3E8C', '#2E3A6B', '#4F46E5');

  // 中央淡青瓷绿果荚 + 9 秒慢呼吸金黄花蕊点阵
  const stamenBreath = 0.5 + 0.5 * Math.sin((timeSec * Math.PI * 2) / 9);
  const stamenCol = stamenBreath > 0.45 ? '#FFE066' : '#FACC15';
  pxPixel(ctx, fx - 3, fy - 3, stamenCol);
  pxPixel(ctx, fx + 3, fy - 3, stamenCol);
  pxPixel(ctx, fx - 4, fy, stamenCol);
  pxPixel(ctx, fx + 4, fy, stamenCol);
  pxPixel(ctx, fx - 3, fy + 3, stamenCol);
  pxPixel(ctx, fx + 3, fy + 3, stamenCol);
  pxPixel(ctx, fx, fy - 4, stamenCol);
  pxPixel(ctx, fx, fy + 4, stamenCol);
  // 青瓷绿中心果荚
  pxRect(ctx, fx - 2, fy - 2, 4, 4, '#78B894');
  pxRect(ctx, fx - 1, fy - 2, 2, 3, '#A8D5BA');
  pxPixel(ctx, fx, fy - 2, '#DFF5E7');

  // 夜晚与悬停时花周飘升微光像素粒子
  if (hovered || nightGlow) {
    const p1y = Math.max(2, fy - 10 - (Math.floor(timeSec * 4) % 7));
    const p2y = Math.max(3, fy - 8 - (Math.floor(timeSec * 3 + 3) % 7));
    pxPixel(ctx, fx - 11, p1y, '#93E2FE');
    pxPixel(ctx, fx + 11, p2y, '#FFE066');
  }
}
