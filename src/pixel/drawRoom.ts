import { SCENE_HEIGHT, SCENE_WIDTH, SCENE_HOTSPOTS } from './hitTest';
import type { RoomPalette } from './palette';
import { drawInteractiveSprite, pxBox, pxDitherRect, pxPixel, pxRect, pxRoundedBox } from './pixelUtils';

/**
 * 绘制清新明快像素游戏风正面书桌房间场景：
 * 1. 清新竖条壁纸墙面 + 温润木质护墙线 + 墙上迷你装饰搁板
 * 2. 右侧可交互清新像素窗户（蓝天飘云 / 黄昏落日 / 闪烁星空，点击切换时段）
 * 3. 温暖原木正面大书桌 + 两侧抽屉柜 + 地板格纹
 * 4. 右侧像素小台灯（黄昏/夜晚亮起柔和暖光）+ 冒热气薄荷马克杯
 */
export function drawPixelRoom(
  ctx: CanvasRenderingContext2D,
  palette: RoomPalette,
  timeSec: number,
  hoveredWindow: boolean
): void {
  const ol = palette.outline;

  // 1. 墙面底色与精致像素竖条暗纹（y = 0 .. 94）
  pxRect(ctx, 0, 0, SCENE_WIDTH, 94, palette.wallBase);
  for (let x = 0; x < SCENE_WIDTH; x += 10) {
    pxRect(ctx, x, 0, 3, 86, palette.wallStripe);
  }
  // 天花板顶部细投影条
  pxRect(ctx, 0, 0, SCENE_WIDTH, 4, palette.wallShadow);
  pxDitherRect(ctx, 0, 4, SCENE_WIDTH, 2, palette.wallShadow, 2);

  // 2. 墙面护墙腰线（y = 82 .. 95）
  pxRect(ctx, 0, 82, SCENE_WIDTH, 1, ol);
  pxRect(ctx, 0, 83, SCENE_WIDTH, 2, palette.wainscotTop);
  pxRect(ctx, 0, 85, SCENE_WIDTH, 9, palette.wainscotMain);
  for (let x = 14; x < SCENE_WIDTH; x += 28) {
    pxRect(ctx, x, 86, 1, 7, palette.wainscotDark);
  }

  // 3. 墙壁中部精致迷你装饰木搁板（位于显示器正上方，x = 122..198, y = 18..25，零干扰）
  pxBox(ctx, 122, 24, 76, 4, '#D99E64', ol, '#F2CA99');
  // 搁板上的 3 本彩色小像素书
  pxBox(ctx, 128, 13, 6, 12, '#FF6B4A', ol, '#FF9B82');
  pxBox(ctx, 134, 15, 5, 10, '#4AB3F4', ol, '#8ED5FF');
  pxBox(ctx, 139, 14, 6, 11, '#F6C945', ol, '#FFE58F');
  // 搁板中间迷你仙人掌小陶盆
  pxBox(ctx, 160, 19, 10, 6, '#E07A5F', ol, '#F4A28C');
  pxRoundedBox(ctx, 162, 11, 6, 9, '#56C596', ol, '#8EE4BE');
  pxPixel(ctx, 164, 13, '#FFF8D6');
  pxPixel(ctx, 166, 16, '#FFF8D6');
  // 右侧小木摆件/像素小鸭
  pxRoundedBox(ctx, 182, 16, 10, 8, '#FFD447', ol, '#FFF1A8');
  pxPixel(ctx, 189, 18, ol);
  pxRect(ctx, 191, 19, 3, 2, '#FF7B3B');

  // 4. 右侧清新像素小窗（可点击彩蛋：切换清晨/黄昏/夜灯）
  const wr = SCENE_HOTSPOTS.window;
  drawInteractiveSprite(
    ctx,
    wr.x,
    wr.y,
    wr.w,
    wr.h,
    hoveredWindow,
    '#FFFFFF',
    1,
    (sctx) => {
      drawWindowSprite(sctx, wr.w, wr.h, palette, timeSec);
    }
  );

  // 5. 地板与书桌下方区域（y = 94 .. 180）
  pxRect(ctx, 0, 94, SCENE_WIDTH, SCENE_HEIGHT - 94, palette.floorLight);
  for (let y = 144; y < SCENE_HEIGHT; y += 8) {
    pxRect(ctx, 0, y, SCENE_WIDTH, 1, palette.floorDark);
  }
  for (let x = 20; x < SCENE_WIDTH; x += 36) {
    pxRect(ctx, x, 144, 1, SCENE_HEIGHT - 144, palette.floorDark);
  }

  // 6. 正面厚实原木大书桌（桌面 y = 92 .. 138，前沿厚板 y = 138 .. 145）
  // 书桌下方柔和投影
  pxRect(ctx, 14, 144, 292, 6, 'rgba(39, 45, 69, 0.22)');

  // 左右两侧木质抽屉柜（空出中央 x = 66..254 让主角和座椅稳稳坐下）
  pxBox(ctx, 16, 142, 48, 38, palette.deskFront, ol, palette.deskTopMain);
  pxBox(ctx, 21, 148, 38, 12, palette.deskTopMain, ol, palette.deskTopLight);
  pxRect(ctx, 35, 153, 10, 2, '#FFFBF2');
  pxBox(ctx, 21, 163, 38, 13, palette.deskTopMain, ol, palette.deskTopLight);
  pxRect(ctx, 35, 168, 10, 2, '#FFFBF2');

  pxBox(ctx, 256, 142, 48, 38, palette.deskFront, ol, palette.deskTopMain);
  pxBox(ctx, 261, 148, 38, 12, palette.deskTopMain, ol, palette.deskTopLight);
  pxRect(ctx, 275, 153, 10, 2, '#FFFBF2');
  pxBox(ctx, 261, 163, 38, 13, palette.deskTopMain, ol, palette.deskTopLight);
  pxRect(ctx, 275, 168, 10, 2, '#FFFBF2');

  // 书桌大台面
  pxRect(ctx, 10, 92, 300, 1, ol);
  pxRect(ctx, 10, 93, 300, 45, palette.deskTopMain);
  pxRect(ctx, 11, 93, 298, 2, palette.deskTopLight);
  // 精致细腻的横向原木像素木纹
  pxRect(ctx, 24, 100, 52, 1, palette.deskTopGrain);
  pxRect(ctx, 206, 104, 68, 1, palette.deskTopGrain);
  pxRect(ctx, 42, 128, 70, 1, palette.deskTopGrain);
  pxRect(ctx, 198, 130, 82, 1, palette.deskTopGrain);
  pxRect(ctx, 132, 110, 48, 1, palette.deskTopLight);

  // 桌面左侧与右侧边缘线
  pxRect(ctx, 10, 92, 1, 52, ol);
  pxRect(ctx, 309, 92, 1, 52, ol);

  // 书桌正前方厚木沿
  pxRect(ctx, 10, 137, 300, 1, ol);
  pxRect(ctx, 11, 138, 298, 5, palette.deskFront);
  pxRect(ctx, 11, 138, 298, 1, palette.deskTopLight);
  pxRect(ctx, 11, 142, 298, 1, palette.deskFrontDark);
  pxRect(ctx, 10, 143, 300, 1, ol);

  // 中央清新薄荷像素桌垫（垫在键盘与显示器下方）
  pxRoundedBox(ctx, 114, 102, 92, 26, '#84D9C7', ol, '#B2EFE1');
  // 桌垫上精巧无线像素键盘（露出在主角双手前方）
  pxRoundedBox(ctx, 132, 107, 56, 12, '#F9F5EB', ol, '#FFFFFF');
  for (let kx = 135; kx <= 183; kx += 4) {
    pxRect(ctx, kx, 110, 3, 2, '#D7DFEA');
    pxRect(ctx, kx, 113, 3, 2, '#D7DFEA');
  }
  pxRect(ctx, 146, 116, 26, 2, '#FF784E'); // 活力亮橙空格键点缀

  // 右侧复古小鼠标
  pxRoundedBox(ctx, 193, 109, 9, 12, '#F9F5EB', ol, '#FFFFFF');
  pxRect(ctx, 197, 111, 1, 4, '#8A94AC');

  // 7. 桌面最右侧温馨装饰：复古圆头像素台灯 + 冒热气薄荷马克杯（x = 264..300）
  drawDeskLampAndMug(ctx, palette, timeSec);
}

/** 绘制窗外实时飘云/远山/夜空与精致木窗框 */
function drawWindowSprite(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  palette: RoomPalette,
  timeSec: number
): void {
  const ol = palette.outline;

  // 外木窗框
  pxBox(ctx, 0, 0, w, h, '#FFF5E1', ol, '#FFFFFF');
  pxBox(ctx, 3, 3, w - 6, h - 8, palette.skyTop, ol);

  // 天空三段清透像素渐变
  const gx = 4;
  const gy = 4;
  const gw = w - 8;
  const gh = h - 10;
  pxRect(ctx, gx, gy, gw, Math.floor(gh * 0.42), palette.skyTop);
  pxRect(ctx, gx, gy + Math.floor(gh * 0.42), gw, Math.floor(gh * 0.32), palette.skyMid);
  pxRect(ctx, gx, gy + Math.floor(gh * 0.74), gw, gh - Math.floor(gh * 0.74), palette.skyBottom);

  // 夜晚闪烁星星 + 弯月；黄昏落日圆盘；清晨明媚太阳微光
  if (palette.id === 'night') {
    const stars = [
      [10, 9],
      [22, 14],
      [40, 8],
      [54, 16],
      [16, 23],
      [48, 22],
    ];
    stars.forEach(([sx, sy], idx) => {
      const blink = Math.sin(timeSec * 2.8 + idx * 1.4) > -0.2;
      pxPixel(ctx, sx, sy, blink ? '#FFF7B8' : '#89A6E6');
    });
    // 像素弯月
    pxRect(ctx, 50, 9, 6, 6, '#FFE885');
    pxRect(ctx, 52, 9, 4, 4, palette.skyTop);
  } else if (palette.id === 'sunset') {
    pxRect(ctx, 44, 19, 12, 12, '#FFE07D');
    pxRect(ctx, 46, 17, 8, 16, '#FFE07D');
    pxRect(ctx, 42, 21, 16, 8, '#FFE07D');
  } else {
    // 清晨小太阳角光
    pxRect(ctx, 52, 7, 8, 8, '#FFF5AD');
    pxRect(ctx, 54, 6, 4, 10, '#FFFAD4');
  }

  // 缓慢水平飘过的两朵蓬松像素白云
  const c1x = ((Math.floor(timeSec * 4) + 8) % (gw + 24)) - 14;
  const c2x = ((Math.floor(timeSec * 2.5) + 42) % (gw + 24)) - 14;
  drawMiniCloud(ctx, gx + c1x, gy + 8, gx, gx + gw, palette.cloudMain, palette.cloudShadow);
  drawMiniCloud(ctx, gx + c2x, gy + 19, gx, gx + gw, palette.cloudMain, palette.cloudShadow);

  // 窗外远山与清新绿树梢轮廓
  pxRect(ctx, gx, gy + gh - 12, gw, 12, palette.hillFar);
  pxRect(ctx, gx + 4, gy + gh - 15, 22, 4, palette.hillFar);
  pxRect(ctx, gx + 36, gy + gh - 14, 24, 4, palette.hillFar);
  pxRect(ctx, gx, gy + gh - 7, gw, 7, palette.hillNear);
  pxRect(ctx, gx + 12, gy + gh - 10, 18, 4, palette.hillNear);
  pxRect(ctx, gx + 46, gy + gh - 11, 16, 5, palette.hillNear);

  // 十字木窗格 + 玻璃高光斜线
  const midX = Math.floor(w / 2);
  const midY = Math.floor((h - 4) / 2);
  pxRect(ctx, midX - 1, 3, 3, h - 8, '#FFF5E1');
  pxRect(ctx, midX - 2, 3, 1, h - 8, ol);
  pxRect(ctx, midX + 2, 3, 1, h - 8, ol);
  pxRect(ctx, 3, midY - 1, w - 6, 3, '#FFF5E1');
  pxRect(ctx, 3, midY - 2, w - 6, 1, ol);
  pxRect(ctx, 3, midY + 2, w - 6, 1, ol);

  // 厚实窗台底板
  pxBox(ctx, 0, h - 5, w, 5, '#EED6B5', ol, '#FFF8EC');
}

function drawMiniCloud(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  minX: number,
  maxX: number,
  main: string,
  shadow: string
): void {
  const spans = [
    { dx: 3, dy: 0, len: 8, col: main },
    { dx: 1, dy: 1, len: 13, col: main },
    { dx: 0, dy: 2, len: 15, col: main },
    { dx: 1, dy: 3, len: 13, col: shadow },
  ];
  for (const s of spans) {
    const start = Math.max(minX, Math.floor(x + s.dx));
    const end = Math.min(maxX, Math.floor(x + s.dx + s.len));
    if (end > start) {
      pxRect(ctx, start, y + s.dy, end - start, 1, s.col);
    }
  }
}

function drawDeskLampAndMug(
  ctx: CanvasRenderingContext2D,
  palette: RoomPalette,
  timeSec: number
): void {
  const ol = palette.outline;

  // 右侧圆润黄白复古台灯（x = 274..298, y = 76..118）
  // 夜晚/黄昏先画柔和像素灯罩光晕
  if (palette.lampGlow) {
    ctx.fillStyle = palette.id === 'night' ? 'rgba(255, 224, 128, 0.24)' : 'rgba(255, 212, 130, 0.16)';
    ctx.beginPath();
    ctx.moveTo(276, 94);
    ctx.lineTo(294, 94);
    ctx.lineTo(308, 134);
    ctx.lineTo(254, 134);
    ctx.closePath();
    ctx.fill();
  }

  // 灯座与灯杆
  pxRoundedBox(ctx, 278, 112, 16, 6, '#F4C95D', ol, '#FFEB99');
  pxRect(ctx, 286, 90, 2, 23, ol);
  pxRect(ctx, 287, 90, 1, 22, '#FFF4CC');
  // 圆弧灯罩
  pxRoundedBox(ctx, 274, 81, 18, 12, '#FF7B54', ol, '#FFA88A');
  pxRect(ctx, 276, 91, 14, 2, palette.lampGlow ? '#FFF7B2' : '#EED9B7');

  // 冒着微热像素白气的薄荷马克杯（x = 260..274, y = 112..126）
  pxRoundedBox(ctx, 260, 114, 12, 12, '#73D2C4', ol, '#A9ECE1');
  pxRect(ctx, 272, 117, 3, 6, ol);
  pxRect(ctx, 272, 118, 2, 4, '#73D2C4');
  pxRect(ctx, 262, 115, 8, 2, '#915E42'); // 咖啡液面

  // 缓缓升起的三缕像素热气
  const phase = Math.floor(timeSec * 3) % 4;
  pxPixel(ctx, 263, 111 - phase, 'rgba(255,255,255,0.75)');
  pxPixel(ctx, 266, 109 - ((phase + 2) % 4), 'rgba(255,255,255,0.75)');
  pxPixel(ctx, 269, 111 - ((phase + 1) % 4), 'rgba(255,255,255,0.65)');
}

/** 渲染前景窗外阳光斜射光柱与夜晚全局冷蓝柔光层（叠在物体之后更立体） */
export function drawRoomAtmosphereOverlay(
  ctx: CanvasRenderingContext2D,
  palette: RoomPalette
): void {
  // 从右侧窗户斜射至书桌的柔和像素感日光光柱
  ctx.fillStyle = palette.sunBeamColor;
  ctx.beginPath();
  ctx.moveTo(228, 62);
  ctx.lineTo(294, 62);
  ctx.lineTo(234, 140);
  ctx.lineTo(156, 140);
  ctx.closePath();
  ctx.fill();

  if (palette.ambientTint) {
    ctx.fillStyle = palette.ambientTint;
    ctx.fillRect(0, 0, SCENE_WIDTH, SCENE_HEIGHT);
  }
}
