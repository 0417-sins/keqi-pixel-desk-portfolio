import * as THREE from 'three';

function makeNearestTexture(canvas: HTMLCanvasElement): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

// 完整 3x5 经典像素位图字库（覆盖 0-9 与 A-Z）
const PIXEL_DIGITS: Record<string, readonly string[]> = {
  '0': ['111', '101', '101', '101', '111'],
  '1': ['010', '110', '010', '010', '111'],
  '2': ['111', '001', '111', '100', '111'],
  '3': ['111', '001', '111', '001', '111'],
  '4': ['101', '101', '111', '001', '001'],
  '5': ['111', '100', '111', '001', '111'],
  '6': ['111', '100', '111', '101', '111'],
  '7': ['111', '001', '001', '010', '010'],
  '8': ['111', '101', '111', '101', '111'],
  '9': ['111', '101', '111', '001', '111'],
  ':': ['0', '1', '0', '1', '0'],
  '.': ['0', '0', '0', '0', '1'],
  '-': ['000', '000', '111', '000', '000'],
  A: ['010', '101', '111', '101', '101'],
  B: ['110', '101', '110', '101', '110'],
  C: ['111', '100', '100', '100', '111'],
  D: ['110', '101', '101', '101', '110'],
  E: ['111', '100', '110', '100', '111'],
  F: ['111', '100', '110', '100', '100'],
  G: ['111', '100', '101', '101', '111'],
  H: ['101', '101', '111', '101', '101'],
  I: ['111', '010', '010', '010', '111'],
  J: ['001', '001', '001', '101', '111'],
  K: ['101', '101', '110', '101', '101'],
  L: ['100', '100', '100', '100', '111'],
  M: ['101', '111', '101', '101', '101'],
  N: ['101', '111', '111', '101', '101'],
  O: ['111', '101', '101', '101', '111'],
  P: ['111', '101', '111', '100', '100'],
  Q: ['111', '101', '101', '111', '001'],
  R: ['110', '101', '110', '101', '101'],
  S: ['111', '100', '111', '001', '111'],
  T: ['111', '010', '010', '010', '010'],
  U: ['101', '101', '101', '101', '111'],
  V: ['101', '101', '101', '101', '010'],
  W: ['101', '101', '101', '111', '101'],
  X: ['101', '101', '010', '101', '101'],
  Y: ['101', '101', '010', '010', '010'],
  Z: ['111', '001', '010', '100', '111'],
  ' ': ['00', '00', '00', '00', '00'],
};

function drawBitmapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  startX: number,
  startY: number,
  color: string,
  scale = 1
): void {
  ctx.fillStyle = color;
  let cursorX = Math.round(startX);
  const baseY = Math.round(startY);
  for (const ch of text.toUpperCase()) {
    const glyph = PIXEL_DIGITS[ch];
    if (!glyph) {
      cursorX += 3 * scale;
      continue;
    }
    for (let r = 0; r < glyph.length; r++) {
      const row = glyph[r];
      for (let c = 0; c < row.length; c++) {
        if (row[c] === '1') {
          ctx.fillRect(cursorX + c * scale, baseY + r * scale, scale, scale);
        }
      }
    }
    cursorX += (glyph[0].length + 1) * scale;
  }
}

/** 用整数扫描线填充像素梯形（零抗锯齿毛边） */
function fillPixelTrapezoid(
  ctx: CanvasRenderingContext2D,
  topY: number,
  botY: number,
  topLeftX: number,
  topRightX: number,
  botLeftX: number,
  botRightX: number,
  color: string
): void {
  ctx.fillStyle = color;
  const h = Math.max(1, botY - topY);
  for (let y = topY; y <= botY; y++) {
    const t = (y - topY) / h;
    const lx = Math.round(topLeftX + (botLeftX - topLeftX) * t);
    const rx = Math.round(topRightX + (botRightX - topRightX) * t);
    ctx.fillRect(lx, y, Math.max(1, rx - lx + 1), 1);
  }
}

/** 整数 Bresenham 像素直线 */
function drawPixelLine(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  color: string
): void {
  ctx.fillStyle = color;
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
 * 0A. 暗紫胡桃木地板像素纹理（复刻参考图 C 的细腻深紫木地板条与接缝）
 */
export function createWoodFloorPixelTexture(): THREE.CanvasTexture {
  const W = 256;
  const H = 256;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;

  const plankTones = ['#2c1f45', '#251a3b', '#31234c', '#231838'];
  const plankH = 16;

  for (let row = 0; row < H / plankH; row++) {
    const y0 = row * plankH;
    ctx.fillStyle = plankTones[row % plankTones.length];
    ctx.fillRect(0, y0, W, plankH);

    // 木纹像素细丝
    ctx.fillStyle = row % 2 === 0 ? '#372856' : '#1e1432';
    for (let k = 0; k < 14; k++) {
      const gx = (row * 37 + k * 19) % (W - 14);
      const gy = y0 + 3 + ((k * 5) % (plankH - 6));
      ctx.fillRect(gx, gy, 8 + (k % 7), 1);
    }
    // 木板条上沿 1px 受光微亮棱
    ctx.fillStyle = '#413063';
    ctx.fillRect(0, y0, W, 1);

    // 地板条横向清晰像素深沟（2px 阶梯暗缝增强像素锐度）
    ctx.fillStyle = '#19112e';
    ctx.fillRect(0, y0 + plankH - 2, W, 1);
    ctx.fillStyle = '#0f0a1f';
    ctx.fillRect(0, y0 + plankH - 1, W, 1);

    // 错缝纵向木板拼接暗缝
    const offset = (row * 43) % 84;
    for (let jx = offset; jx < W; jx += 84) {
      ctx.fillStyle = '#110b22';
      ctx.fillRect(jx, y0, 1, plankH);
      ctx.fillStyle = '#3b2b5c';
      if (jx + 1 < W) ctx.fillRect(jx + 1, y0 + 1, 1, plankH - 3);
    }
  }

  return makeNearestTexture(canvas);
}

/**
 * 0B. 暗紫灰胡桃书桌桌面像素纹理（复刻参考图 C 清晰锐利的像素双层倒角高光棱边与温润桌面）
 */
export function createDeskSurfacePixelTexture(): THREE.CanvasTexture {
  const W = 256;
  const H = 128;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;

  ctx.fillStyle = '#4f3f6e';
  ctx.fillRect(0, 0, W, H);

  // 柔和像素桌面横向木纹层次
  for (let y = 5; y < H - 5; y += 4) {
    ctx.fillStyle = (y / 4) % 2 === 0 ? '#544374' : '#4a3b67';
    ctx.fillRect(5, y, W - 10, 2);
  }

  // 显示器前方的柔和暖紫漫反射微亮区
  ctx.fillStyle = '#5c4a7e';
  ctx.fillRect(56, 14, 144, 52);
  ctx.fillStyle = '#655288';
  ctx.fillRect(78, 20, 100, 30);

  // 最外圈 1px 深色像素结构勾边
  ctx.fillStyle = '#18112b';
  ctx.fillRect(0, 0, W, 1);
  ctx.fillRect(0, H - 1, W, 1);
  ctx.fillRect(0, 0, 1, H);
  ctx.fillRect(W - 1, 0, 1, H);

  // 内侧清晰高光像素倒角棱线（前缘与左缘受光更亮，营造立体像素等轴倒角感！）
  ctx.fillStyle = '#7c66ab';
  ctx.fillRect(1, 1, W - 2, 2);
  ctx.fillRect(1, 1, 2, H - 2);
  ctx.fillRect(W - 3, 1, 2, H - 2);
  ctx.fillStyle = '#947cc4';
  ctx.fillRect(1, H - 4, W - 2, 3);
  ctx.fillRect(1, 1, 3, H - 2);

  return makeNearestTexture(canvas);
}

/**
 * 0C. 右墙四格赛博夜窗星空底图（深紫靛蓝渐变夜空 + 闪烁像素星辰）
 */
export function createNightSkyPixelTexture(): THREE.CanvasTexture {
  const W = 128;
  const H = 128;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;

  // 赛博夜城天际渐变背景（顶部深邃紫夜 -> 下部城市霓虹紫雾光晕，让深色摩天楼剪影清晰分明！）
  const skyBands = [
    '#0e0b22',
    '#14102e',
    '#1b153c',
    '#231b4a',
    '#2c2159',
    '#372769',
    '#432d78',
    '#4d3282',
  ];
  const bandH = Math.ceil(H / skyBands.length);
  for (let i = 0; i < skyBands.length; i++) {
    ctx.fillStyle = skyBands[i];
    ctx.fillRect(0, i * bandH, W, bandH);
  }

  // 远景天际薄雾剪影楼群（营造双层景深，1:1 复刻参考图 C 窗外多层赛博天际线）
  const farSilhouettes: readonly [number, number, number, string][] = [
    [4, 20, 52, '#211a45'],
    [22, 36, 62, '#251d4d'],
    [38, 55, 44, '#1f1842'],
    [58, 74, 56, '#261e4f'],
    [76, 94, 40, '#201944'],
    [96, 112, 58, '#251d4d'],
    [113, 126, 48, '#211a45'],
  ];
  for (const [x0, x1, yTop, col] of farSilhouettes) {
    ctx.fillStyle = col;
    ctx.fillRect(x0, yTop, x1 - x0, H - yTop);
    ctx.fillStyle = '#392e6b';
    ctx.fillRect(x0, yTop, x1 - x0, 1);
  }

  // 像素星点与十字闪星（集中于上半夜空，晶莹干净）
  const stars: readonly [number, number, string, boolean][] = [
    [14, 14, '#ffffff', true],
    [34, 10, '#7dd3fc', false],
    [52, 22, '#e2e8f0', false],
    [76, 16, '#fef08a', true],
    [98, 12, '#f472b6', false],
    [114, 24, '#ffffff', true],
    [24, 32, '#cbd5e1', false],
    [46, 36, '#38bdf8', false],
    [86, 30, '#c4b5fd', false],
    [106, 38, '#7dd3fc', false],
  ];
  for (const [sx, sy, col, cross] of stars) {
    ctx.fillStyle = col;
    ctx.fillRect(sx, sy, 1, 1);
    if (cross) {
      ctx.fillRect(sx - 1, sy, 3, 1);
      ctx.fillRect(sx, sy - 1, 1, 3);
    }
  }

  return makeNearestTexture(canvas);
}

/**
 * 1. REMOD V5.0 遥控器正面高对比像素面板贴图 (36x68 纯像素 NearestFilter)
 * 远景等轴视角下也能清晰辨认深炭黑主控圆盘与双列深色像素按键阵列（1:1 复刻参考图 C 左侧白色遥控器！）
 */
export function createRemodPixelScreenTexture(): THREE.CanvasTexture {
  const W = 36;
  const H = 68;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;

  // 冷瓷白面板底色 + 1px 清晰灰蓝边缘内框线
  ctx.fillStyle = '#edf2f9';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#9aa8c4';
  ctx.fillRect(0, 0, W, 1);
  ctx.fillRect(0, H - 1, W, 1);
  ctx.fillRect(0, 0, 1, H);
  ctx.fillRect(W - 1, 0, 1, H);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(1, 1, W - 2, 1);
  ctx.fillRect(1, 1, 1, H - 2);

  // 顶部高对比深炭黑圆形导航盘 (y: 6..23，实心高对比深色圆盘，远景不泛白糊成灰块)
  for (let dy = -8; dy <= 8; dy++) {
    for (let dx = -8; dx <= 8; dx++) {
      const r2 = dx * dx + dy * dy;
      if (r2 <= 62) {
        ctx.fillStyle = r2 >= 48 ? '#334155' : '#0f1426';
        ctx.fillRect(18 + dx, 15 + dy, 1, 1);
      }
    }
  }
  // 圆盘中心克制精致的灰蓝确认微环（保持深圆盘强对比剪影）
  ctx.fillStyle = '#384666';
  ctx.fillRect(17, 14, 3, 3);
  ctx.fillStyle = '#0f1426';
  ctx.fillRect(18, 15, 1, 1);

  // 中部模块齐缝分割细线
  ctx.fillStyle = '#b4c2d9';
  ctx.fillRect(5, 27, W - 10, 1);

  // 双列高对比深炭黑像素实体按键矩阵（3 行 × 2 列大间距高对比键粒，1:1 复刻参考图 C 遥控器双列黑键点！）
  const btnRows = [32, 43, 54];
  for (let i = 0; i < btnRows.length; i++) {
    const by = btnRows[i];
    for (const bx of [6, 22]) {
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(bx, by + 1, 8, 7);
      ctx.fillStyle = i === 0 && bx === 6 ? '#9f1239' : '#111629';
      ctx.fillRect(bx, by, 8, 6);
      ctx.fillStyle = i === 0 && bx === 6 ? '#f43f5e' : '#3b4968';
      ctx.fillRect(bx + 1, by + 1, 6, 1);
    }
  }

  return makeNearestTexture(canvas);
}

/**
 * 2. 《孪生数字校园》暗紫霓虹街机版精密像素电路与路网底图 (192x128 纯像素 NearestFilter)
 * 清晰深邃的暗紫底板 + 纤细锐利的霓虹电路脉络（彻底杜绝大块光晕过曝糊成一团！）
 */
export function createCampusMapPixelTexture(): THREE.CanvasTexture {
  const W = 192;
  const H = 128;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;

  // 深紫暗夜数字孪生沙盘底盘
  ctx.fillStyle = '#110c22';
  ctx.fillRect(0, 0, W, H);

  // 内圈深色测绘街区凹槽底面 + 1px 精密内框
  ctx.fillStyle = '#18122e';
  ctx.fillRect(5, 5, W - 10, H - 10);
  ctx.fillStyle = '#2d2356';
  ctx.fillRect(4, 4, W - 8, 1);
  ctx.fillRect(4, H - 5, W - 8, 1);
  ctx.fillRect(4, 4, 1, H - 8);
  ctx.fillRect(W - 5, 4, 1, H - 8);

  // 错落有致的不对称微缩街区底座暗槽（打破呆板等距九宫格！）
  const zonePads: readonly [number, number, number, number, string][] = [
    [9, 9, 44, 38, '#1f183b'],
    [59, 9, 58, 34, '#1c1536'],
    [123, 9, 58, 40, '#1f183b'],
    [9, 53, 46, 36, '#1c1638'],
    [61, 49, 56, 38, '#211940'],
    [123, 55, 58, 34, '#1c1638'],
    [9, 95, 76, 24, '#1e173a'],
    [91, 93, 90, 26, '#1b1536'],
  ];
  for (const [zx, zy, zw, zh, zcol] of zonePads) {
    ctx.fillStyle = zcol;
    ctx.fillRect(zx, zy, zw, zh);
    ctx.fillStyle = '#29204d';
    ctx.fillRect(zx, zy, zw, 1);
  }

  // 精细像素测绘坐标微点与微型总线排线暗纹
  ctx.fillStyle = '#2c2254';
  for (let y = 12; y < H - 10; y += 10) {
    for (let x = 12; x < W - 10; x += 10) {
      ctx.fillRect(x, y, 1, 1);
    }
  }

  // 纤细锐利的像素霓虹印刷电路底轨（2px 饱和底轨 + 1px 高亮芯线 + 分支引线）
  const drawCrispCircuit = (
    x: number,
    y: number,
    w: number,
    h: number,
    edgeHex: string,
    coreHex: string
  ) => {
    ctx.fillStyle = edgeHex;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = coreHex;
    if (w >= h) {
      ctx.fillRect(x, y, w, 1);
    } else {
      ctx.fillRect(x, y, 1, h);
    }
  };

  // 左半区与中上品红像素电路脉络及模组微引线
  drawCrispCircuit(10, 91, 48, 2, '#e11d48', '#fda4af');
  drawCrispCircuit(56, 46, 2, 47, '#e11d48', '#fda4af');
  drawCrispCircuit(56, 46, 63, 2, '#e11d48', '#fda4af');
  drawCrispCircuit(88, 12, 2, 36, '#e11d48', '#fda4af');
  drawCrispCircuit(10, 50, 48, 2, '#be123c', '#fb7185');
  drawCrispCircuit(34, 24, 2, 28, '#be123c', '#fb7185');
  drawCrispCircuit(34, 24, 24, 2, '#be123c', '#fb7185');
  // 微分支引线
  drawCrispCircuit(24, 50, 1, 12, '#be123c', '#fb7185');
  drawCrispCircuit(72, 46, 1, 14, '#e11d48', '#fda4af');

  // 右半区与中下赛博电青像素电路脉络及模组微引线
  drawCrispCircuit(58, 90, 64, 2, '#0891b2', '#a5f3fc');
  drawCrispCircuit(120, 20, 2, 72, '#0891b2', '#a5f3fc');
  drawCrispCircuit(120, 20, 58, 2, '#0891b2', '#a5f3fc');
  drawCrispCircuit(88, 91, 2, 27, '#0284c7', '#7dd3fc');
  drawCrispCircuit(120, 52, 60, 2, '#0284c7', '#7dd3fc');
  drawCrispCircuit(152, 52, 2, 42, '#0284c7', '#7dd3fc');
  drawCrispCircuit(152, 92, 28, 2, '#0891b2', '#a5f3fc');

  // 电路节点像素小焊盘
  for (const [nx, ny, col] of [
    [10, 91, '#fecdd3'],
    [56, 46, '#fecdd3'],
    [88, 24, '#fecdd3'],
    [34, 24, '#fda4af'],
    [56, 90, '#fda4af'],
    [120, 90, '#cffafe'],
    [120, 52, '#cffafe'],
    [120, 20, '#cffafe'],
    [152, 92, '#bae6fd'],
  ] as const) {
    ctx.fillStyle = col;
    ctx.fillRect(nx - 1, ny - 1, 3, 3);
  }

  return makeNearestTexture(canvas);
}

export interface PickleballScreenAnimator {
  texture: THREE.CanvasTexture;
  update: (timeSec: number) => void;
}

/**
 * 3. 《破界匹克球 PADDLE SHIFT 3D》160x96 像素实时对打屏幕动画
 * 严格对标参考图 C 显示器配色与构图：暗色比分顶栏 + 暖金围地 + 鼠尾草绿等轴球场 + 蓝/珊瑚双拍对拉黄球！
 */
export function createPickleballScreenAnimator(): PickleballScreenAnimator {
  const W = 160;
  const H = 96;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;
  const texture = makeNearestTexture(canvas);

  let lastFrameStep = -1;

  const update = (rawTimeSec: number) => {
    const timeSec = Math.max(0, rawTimeSec);
    const step = Math.floor(timeSec * 20);
    if (step === lastFrameStep) return;
    lastFrameStep = step;

    // 1. 顶部街机暗紫石板比分 HUD 栏（复刻参考图 C 显示器上方比分条）
    ctx.fillStyle = '#211c33';
    ctx.fillRect(0, 0, W, 17);
    ctx.fillStyle = '#332b4d';
    ctx.fillRect(0, 16, W, 1);

    // 左侧与右侧微型状态像素条
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(8, 5, 16, 3);
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(8, 10, 11, 2);
    ctx.fillStyle = '#f43f5e';
    ctx.fillRect(W - 24, 5, 16, 3);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(W - 19, 10, 11, 2);

    // 中央双计分牌（严格复刻参考图 C 的清晰白/金双数字比分框）
    ctx.fillStyle = '#332b4a';
    ctx.fillRect(60, 2, 15, 13);
    ctx.fillStyle = '#5c4b28';
    ctx.fillRect(85, 2, 15, 13);
    drawBitmapText(ctx, '0', 65, 4, '#f8fafc', 2);
    drawBitmapText(ctx, '0', 90, 4, '#facc15', 2);

    // 2. 暖金木色球场外围地板（复刻参考图 C 柔和暖色屏幕光感！）
    ctx.fillStyle = '#c49558';
    ctx.fillRect(0, 17, W, H - 17);
    ctx.fillStyle = '#b38449';
    ctx.fillRect(0, 17, W, 5);
    ctx.fillRect(0, H - 6, W, 6);

    // 3. 鼠尾草草绿透视匹克球场 + 厨房非截击区 (NVZ)
    fillPixelTrapezoid(ctx, 25, 86, 22, 138, 8, 152, '#7ca850');
    // 草坪深浅纹理带
    fillPixelTrapezoid(ctx, 25, 86, 42, 62, 33, 57, '#749e49');
    fillPixelTrapezoid(ctx, 25, 86, 98, 118, 103, 127, '#749e49');
    // 中央厨房区暖橄榄绿
    fillPixelTrapezoid(ctx, 25, 86, 65, 95, 61, 99, '#6b9442');

    // 清晰白色像素球场边界线与发球中线
    drawPixelLine(ctx, 22, 25, 138, 25, '#f8fafc');
    drawPixelLine(ctx, 8, 86, 152, 86, '#f8fafc');
    drawPixelLine(ctx, 22, 25, 8, 86, '#f8fafc');
    drawPixelLine(ctx, 138, 25, 152, 86, '#f8fafc');
    drawPixelLine(ctx, 65, 25, 61, 86, '#f8fafc');
    drawPixelLine(ctx, 95, 25, 99, 86, '#f8fafc');
    drawPixelLine(ctx, 15, 55, 63, 55, '#f8fafc');
    drawPixelLine(ctx, 97, 55, 145, 55, '#f8fafc');

    // 中央立体像素球网与网柱阴影
    ctx.fillStyle = 'rgba(20, 24, 38, 0.28)';
    ctx.fillRect(81, 23, 3, 66);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(79, 21, 2, 68);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(79, 21, 2, 3);
    for (let y = 25; y <= 87; y += 2) {
      ctx.fillRect(80, y, 1, 1);
    }

    // 4. 左右立体像素匹克球拍（左电青蓝拍 vs 右暖珊瑚木拍，1:1 复刻参考图 C 屏幕球拍造型！）
    const cycle = (timeSec * 1.35) % 2;
    const u = cycle < 1 ? cycle : 2 - cycle;
    const leftY = Math.round(48 + Math.sin(timeSec * 2.1) * 12);
    const rightY = Math.round(58 + Math.cos(timeSec * 1.9) * 12);

    const drawPaddleSprite = (
      px: number,
      py: number,
      faceHex: string,
      shadeHex: string,
      rimHex: string,
      dir: 1 | -1
    ) => {
      const swing =
        dir === 1
          ? cycle < 0.22
            ? 3
            : 0
          : cycle > 0.78 && cycle < 1.22
          ? -3
          : 0;
      const cx = Math.round(px + swing);
      const cy = Math.round(py);

      // 球拍地面椭圆投影
      ctx.fillStyle = 'rgba(22, 32, 18, 0.35)';
      ctx.fillRect(cx - 6, cy + 9, 12, 2);
      ctx.fillRect(cx - 4, cy + 11, 8, 1);

      // 斜向像素握柄（左拍柄朝左下，右拍柄朝右下，1:1 复刻参考图 C 匹克球拍剪影！）
      const hx = dir === 1 ? -1 : 1;
      for (let s = 5; s <= 9; s++) {
        const gx = cx + hx * s;
        const gy = cy + (s - 1);
        ctx.fillStyle = '#1b1626';
        ctx.fillRect(gx - 1, gy - 1, 3, 3);
        ctx.fillStyle = '#d6b48c';
        ctx.fillRect(gx, gy, 2, 2);
      }

      // 圆润斜椭圆像素拍框与拍面（告别正方色块！）
      for (let dy = -7; dy <= 6; dy++) {
        for (let dx = -7; dx <= 7; dx++) {
          // 轻微斜倾椭圆方程
          const u1 = (dx - dy * 0.25 * dir) / 6.3;
          const v1 = (dy + dx * 0.18 * dir) / 5.8;
          const r2 = u1 * u1 + v1 * v1;
          if (r2 <= 1.05) {
            if (r2 >= 0.74) {
              ctx.fillStyle = rimHex;
            } else if (dx + dy > 3) {
              ctx.fillStyle = shadeHex;
            } else {
              ctx.fillStyle = faceHex;
            }
            ctx.fillRect(cx + dx, cy + dy, 1, 1);
          }
        }
      }
      // 拍面像素高光弧
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(cx - 3, cy - 4, 3, 1);
      ctx.fillRect(cx - 4, cy - 3, 1, 2);
    };

    drawPaddleSprite(29, leftY, '#4cc9f0', '#2589bd', '#162840', 1);
    drawPaddleSprite(131, rightY, '#d98a5f', '#b5673f', '#382019', -1);

    // 5. 亮黄像素匹克球与弧线地面投影
    const bx = Math.round(35 + (125 - 35) * u);
    const groundY = Math.round(leftY + (rightY - leftY) * u);
    const arc = Math.round(Math.sin(u * Math.PI) * 15);
    const by = groundY - arc;

    ctx.fillStyle = 'rgba(20, 30, 18, 0.36)';
    ctx.fillRect(bx - 2, groundY + 4, 4, 2);

    const trailDir = cycle < 1 ? -1 : 1;
    ctx.fillStyle = 'rgba(254, 240, 138, 0.55)';
    ctx.fillRect(bx + trailDir * 4, by + 1, 2, 2);

    ctx.fillStyle = '#facc15';
    ctx.fillRect(bx - 2, by - 2, 4, 4);
    ctx.fillStyle = '#fef9c3';
    ctx.fillRect(bx - 2, by - 2, 2, 2);

    texture.needsUpdate = true;
  };

  update(0);
  return { texture, update };
}

export interface IsleBlancGalleryAnimator {
  texture: THREE.CanvasTexture;
  update: (timeSec: number) => void;
}

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

/**
 * 4. 《白屿收藏馆 · ISLE BLANC》96x108 经典竖幅暖调像素艺术馆藏画框
 * 复刻参考图 C 左后方温馨古典肖像/建筑画框比例与暖金质感，自动轮播 3 幅馆藏像素画作
 */
export function createIsleBlancGalleryAnimator(): IsleBlancGalleryAnimator {
  const W = 96;
  const H = 108;

  const slides: HTMLCanvasElement[] = [0, 1, 2].map((idx) => {
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const g = c.getContext('2d')!;
    g.imageSmoothingEnabled = false;

    // 暖米白博物馆卡纸衬边
    g.fillStyle = '#efe5d5';
    g.fillRect(0, 0, W, H);
    g.fillStyle = '#d6c5ad';
    g.fillRect(7, 7, W - 14, H - 20);

    if (idx === 0) {
      // NO.01 威尼斯暖阳湿壁拱廊与古典双人剪影（呼应参考图 C 画框温暖色调！）
      g.fillStyle = '#7c4d3a';
      g.fillRect(9, 9, W - 18, H - 24);
      // 暖杏色夕阳天光拱窗
      g.fillStyle = '#eab68c';
      g.fillRect(18, 16, 26, 62);
      g.fillRect(52, 16, 26, 62);
      g.fillStyle = '#f7d6b5';
      g.fillRect(22, 20, 18, 24);
      g.fillRect(56, 20, 18, 24);
      // 画中温暖艺术人物半身剪影
      g.fillStyle = '#3b2322';
      g.fillRect(24, 38, 14, 14);
      g.fillStyle = '#f2c6a5';
      g.fillRect(25, 42, 12, 13);
      g.fillStyle = '#8f3438';
      g.fillRect(21, 55, 20, 26);

      g.fillStyle = '#292233';
      g.fillRect(57, 42, 14, 14);
      g.fillStyle = '#f0c2a0';
      g.fillRect(58, 46, 12, 12);
      g.fillStyle = '#3b526b';
      g.fillRect(54, 58, 20, 23);
    } else if (idx === 1) {
      // NO.12 暖调托斯卡纳黄昏拱窗与古典双人剪影（保持与参考图 C 一致的温暖肖像油画调性）
      g.fillStyle = '#6e4534';
      g.fillRect(9, 9, W - 18, H - 24);
      g.fillStyle = '#dfa878';
      g.fillRect(16, 15, W - 32, 64);
      g.fillStyle = '#f5d2ac';
      g.fillRect(22, 19, W - 44, 28);
      // 左侧人物温暖像素剪影
      g.fillStyle = '#2d1c1e';
      g.fillRect(25, 36, 15, 14);
      g.fillStyle = '#f2c5a2';
      g.fillRect(26, 41, 13, 12);
      g.fillStyle = '#9c3d38';
      g.fillRect(22, 53, 21, 28);
      // 右侧人物温暖像素剪影
      g.fillStyle = '#241e2e';
      g.fillRect(54, 39, 15, 14);
      g.fillStyle = '#eebfa0';
      g.fillRect(55, 44, 13, 12);
      g.fillStyle = '#475c78';
      g.fillRect(51, 56, 21, 25);
    } else {
      // NO.24 古典暖金湿壁画拱廊与雕塑长廊
      g.fillStyle = '#5c3c2e';
      g.fillRect(9, 9, W - 18, H - 24);
      g.fillStyle = '#e6b88a';
      g.fillRect(18, 18, 60, 58);
      g.fillStyle = '#8c583c';
      g.fillRect(18, 18, 10, 58);
      g.fillRect(68, 18, 10, 58);
      g.fillRect(28, 18, 40, 8);
      g.fillStyle = '#fae0c3';
      g.fillRect(34, 30, 28, 36);
      g.fillStyle = '#a8443e';
      g.fillRect(40, 44, 16, 28);
      g.fillStyle = '#f2c5a0';
      g.fillRect(43, 34, 10, 10);
    }

    drawBitmapText(g, `ISLE BLANC 0${idx + 1}`, 18, H - 9, '#574c42', 1);
    return c;
  });

  const slidePixels = slides.map((s) => s.getContext('2d')!.getImageData(0, 0, W, H));

  const outCanvas = document.createElement('canvas');
  outCanvas.width = W;
  outCanvas.height = H;
  const outCtx = outCanvas.getContext('2d')!;
  outCtx.imageSmoothingEnabled = false;
  const outImg = outCtx.createImageData(W, H);
  const texture = makeNearestTexture(outCanvas);

  let lastKey = '';

  const update = (rawTimeSec: number) => {
    const timeSec = Math.max(0, rawTimeSec);
    const period = 4.5;
    const total = timeSec / period;
    const idx = Math.floor(total) % slides.length;
    const nextIdx = (idx + 1) % slides.length;
    const local = total - Math.floor(total);
    const ditherStep = local > 0.82 ? Math.min(16, Math.floor(((local - 0.82) / 0.18) * 17)) : 0;
    const stateKey = `${idx}-${ditherStep}`;
    if (stateKey === lastKey) return;
    lastKey = stateKey;

    const srcA = slidePixels[idx].data;
    const srcB = slidePixels[nextIdx].data;
    const dst = outImg.data;

    if (ditherStep === 0) {
      dst.set(srcA);
    } else {
      for (let y = 0; y < H; y++) {
        const bayerRow = BAYER_4X4[y & 3];
        for (let x = 0; x < W; x++) {
          const p = (y * W + x) * 4;
          const useNext = bayerRow[x & 3] < ditherStep;
          const s = useNext ? srcB : srcA;
          dst[p] = s[p];
          dst[p + 1] = s[p + 1];
          dst[p + 2] = s[p + 2];
          dst[p + 3] = 255;
        }
      }
    }

    outCtx.putImageData(outImg, 0, 0);
    texture.needsUpdate = true;
  };

  update(0);
  return { texture, update };
}
