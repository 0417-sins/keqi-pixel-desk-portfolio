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

// 3x5 经典像素数字位图字库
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
  P: ['111', '101', '111', '100', '100'],
  A: ['010', '101', '111', '101', '101'],
  D: ['110', '101', '101', '101', '110'],
  L: ['100', '100', '100', '100', '111'],
  E: ['111', '100', '110', '100', '111'],
  S: ['111', '100', '111', '001', '111'],
  H: ['101', '101', '111', '101', '101'],
  I: ['111', '010', '010', '010', '111'],
  F: ['111', '100', '110', '100', '100'],
  T: ['111', '010', '010', '010', '010'],
  N: ['101', '111', '111', '101', '101'],
  O: ['111', '101', '101', '101', '111'],
  B: ['110', '101', '110', '101', '110'],
  C: ['111', '100', '100', '100', '111'],
  U: ['101', '101', '101', '101', '111'],
  M: ['101', '111', '101', '101', '101'],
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
 * 1. REMOD V5.0 遥控器正面像素 OLED 屏贴图 (32x52 纯像素 NearestFilter)
 */
export function createRemodPixelScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 32;
  canvas.height = 52;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;

  // 外壳浅白面板
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 32, 52);

  // 顶部莫兰迪鼠尾草绿像素磁吸指示条
  ctx.fillStyle = '#92b1a1';
  ctx.fillRect(3, 2, 26, 4);
  ctx.fillStyle = '#6f9080';
  ctx.fillRect(3, 6, 26, 1);

  // 深色像素 OLED 屏幕区
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(4, 9, 24, 18);
  ctx.fillStyle = '#334155';
  ctx.fillRect(4, 9, 24, 1);

  // 屏幕内青色像素状态点 + 24 度像素字
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(6, 12, 2, 2);
  ctx.fillRect(9, 12, 5, 1);
  drawBitmapText(ctx, '24', 7, 17, '#f8fafc', 1);
  // 摄氏度小像素圈
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(16, 17, 2, 2);
  ctx.fillStyle = '#22d3ee';
  ctx.fillRect(21, 16, 4, 6);
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(22, 17, 2, 4);

  // 中部触控槽像素刻度
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(5, 30, 22, 5);
  ctx.fillStyle = '#92b1a1';
  ctx.fillRect(6, 31, 13, 3);

  // 底部十字导航像素点位
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(15, 39, 2, 2);
  ctx.fillRect(15, 47, 2, 2);
  ctx.fillRect(10, 43, 2, 2);
  ctx.fillRect(20, 43, 2, 2);
  ctx.fillStyle = '#64748b';
  ctx.fillRect(14, 42, 4, 4);

  return makeNearestTexture(canvas);
}

/**
 * 2. 《网上天商 · 天津商业大学 3D 校园地图》暗紫霓虹街机版像素底图 (144x96 纯像素 NearestFilter)
 */
export function createCampusMapPixelTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 144;
  canvas.height = 96;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;

  // 深紫暗夜数字孪生底板
  ctx.fillStyle = '#0d0b1a';
  ctx.fillRect(0, 0, 144, 96);

  // 园区微暗绿蓝体素地块
  ctx.fillStyle = '#151830';
  ctx.fillRect(8, 16, 56, 70);
  ctx.fillRect(70, 18, 64, 66);

  // 全息网格点阵
  ctx.fillStyle = '#24294d';
  for (let y = 16; y < 86; y += 6) {
    for (let x = 8; x < 136; x += 6) {
      ctx.fillRect(x, y, 1, 1);
    }
  }

  // 霓虹双色校园主干道路网（品红动脉 + 电青支路，呼应暗紫霓虹街机配色！）
  ctx.fillStyle = '#312e59';
  for (const ry of [28, 52, 74]) {
    ctx.fillRect(6, ry, 132, 3);
  }
  for (const rx of [36, 68, 102, 126]) {
    ctx.fillRect(rx, 14, 3, 74);
  }

  // 霓虹品红与电光青像素流光路网高光
  ctx.fillStyle = '#f43f5e';
  ctx.fillRect(8, 53, 62, 1);
  ctx.fillRect(69, 28, 1, 26);
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(70, 29, 64, 1);
  ctx.fillRect(103, 29, 1, 46);
  ctx.fillRect(37, 53, 1, 23);

  // 顶部像素标题栏 TUC 3D
  ctx.fillStyle = '#191330';
  ctx.fillRect(8, 5, 44, 7);
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(8, 5, 2, 7);
  drawBitmapText(ctx, 'TUC 3D', 13, 6, '#38bdf8', 1);

  // 东门霓虹红标
  ctx.fillStyle = '#f43f5e';
  ctx.fillRect(131, 49, 5, 5);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(133, 51, 1, 1);

  return makeNearestTexture(canvas);
}

export interface PickleballScreenAnimator {
  texture: THREE.CanvasTexture;
  update: (timeSec: number) => void;
}

/**
 * 3. 《破界匹克球 PADDLE SHIFT 3D》160x90 纯正 16-bit 像素实时对打屏幕动画
 */
export function createPickleballScreenAnimator(): PickleballScreenAnimator {
  const W = 160;
  const H = 90;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;
  const texture = makeNearestTexture(canvas);

  let lastFrameStep = -1;

  const update = (rawTimeSec: number) => {
    const timeSec = Math.max(0, rawTimeSec);
    // 锁定 20fps 经典像素帧率感，且大幅节省纹理上传开销
    const step = Math.floor(timeSec * 20);
    if (step === lastFrameStep) return;
    lastFrameStep = step;

    // 1. 暗夜赛场看台（避免纯白天空在暗紫霓虹房间内触发过曝炫光，契合演示图 C 显示器质感！）
    ctx.fillStyle = '#141e38';
    ctx.fillRect(0, 0, W, 18);
    ctx.fillStyle = '#1b284a';
    ctx.fillRect(0, 18, W, 10);

    // 像素看台阶梯 + 欢呼像素小观众
    ctx.fillStyle = '#1e3a8a';
    ctx.fillRect(8, 20, 144, 14);
    ctx.fillStyle = '#2563eb';
    ctx.fillRect(12, 23, 136, 3);
    ctx.fillRect(10, 28, 140, 3);

    const crowdColors = ['#facc15', '#fb7185', '#38bdf8', '#4ade80', '#e2e8f0'];
    for (let i = 0; i < 22; i++) {
      const cx = 16 + i * 6;
      const bounce = (i + Math.floor(step / 4)) % 3 === 0 ? -1 : 0;
      ctx.fillStyle = crowdColors[i % crowdColors.length];
      ctx.fillRect(cx, 20 + (i % 2) * 5 + bounce, 2, 3);
    }

    // 赛场深青绿专业围地（亮度克制，不炸 Bloom）
    ctx.fillStyle = '#1e4d40';
    ctx.fillRect(0, 34, W, H - 34);
    ctx.fillStyle = '#184035';
    for (let y = 36; y < H; y += 6) {
      ctx.fillRect(0, y, W, 2);
    }

    // 顶部像素计分牌
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(42, 3, 76, 11);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(43, 4, 74, 1);
    drawBitmapText(ctx, 'PADDLE 11:09', 47, 6, '#f8fafc', 1);

    // 2. 整数扫描线透视蓝色球场 + 橙色非截击厨房区 (NVZ)
    fillPixelTrapezoid(ctx, 40, 81, 36, 124, 14, 146, '#2563eb');
    fillPixelTrapezoid(ctx, 40, 81, 65, 95, 59, 101, '#f97316');

    // 球场白色像素边线
    drawPixelLine(ctx, 36, 40, 124, 40, '#ffffff');
    drawPixelLine(ctx, 14, 81, 146, 81, '#ffffff');
    drawPixelLine(ctx, 36, 40, 14, 81, '#ffffff');
    drawPixelLine(ctx, 124, 40, 146, 81, '#ffffff');
    drawPixelLine(ctx, 65, 40, 59, 81, '#ffffff');
    drawPixelLine(ctx, 95, 40, 101, 81, '#ffffff');
    drawPixelLine(ctx, 30, 60, 62, 60, '#ffffff');
    drawPixelLine(ctx, 98, 60, 130, 60, '#ffffff');

    // 中央立体像素球网
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(79, 36, 2, 47);
    ctx.fillStyle = '#e2e8f0';
    for (let y = 37; y <= 81; y += 2) {
      ctx.fillRect(80, y, 1, 1);
    }

    // 3. 左右 16-bit 像素球员跑动挥拍与荧光球弧线对拉
    const cycle = (timeSec * 1.45) % 2;
    const u = cycle < 1 ? cycle : 2 - cycle;
    const leftZ = Math.round(54 + Math.sin(timeSec * 2.2) * 10);
    const rightZ = Math.round(62 + Math.cos(timeSec * 2.0) * 10);

    const drawPixelPlayer = (px: number, py: number, shirt: string, paddle: string, dir: 1 | -1) => {
      // 像素阴影
      ctx.fillStyle = 'rgba(15,23,42,0.35)';
      ctx.fillRect(px - 3, py + 1, 7, 2);
      // 双腿
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(px - 2, py - 2, 2, 3);
      ctx.fillRect(px + 1, py - 2, 2, 3);
      // 球衣
      ctx.fillStyle = shirt;
      ctx.fillRect(px - 3, py - 8, 7, 6);
      // 头部 + 发带
      ctx.fillStyle = '#fde2c8';
      ctx.fillRect(px - 2, py - 13, 5, 5);
      ctx.fillStyle = '#18181b';
      ctx.fillRect(px - 2, py - 14, 5, 2);
      ctx.fillStyle = paddle;
      ctx.fillRect(px - 2, py - 12, 5, 1);
      // 像素匹克球拍
      const swing = dir === 1 ? (cycle < 0.25 ? 2 : 0) : cycle > 0.75 && cycle < 1.25 ? -2 : 0;
      ctx.fillStyle = paddle;
      ctx.fillRect(px + dir * 5 + swing, py - 9, 4, 4);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(px + dir * 4, py - 7, 2, 1);
    };

    drawPixelPlayer(34, leftZ, '#10b981', '#fde047', 1);
    drawPixelPlayer(124, rightZ, '#f43f5e', '#38bdf8', -1);

    // 荧光黄像素匹克球与残影
    const bx = Math.round(39 + (119 - 39) * u);
    const groundY = Math.round(leftZ + (rightZ - leftZ) * u - 5);
    const arc = Math.round(Math.sin(u * Math.PI) * 16);
    const by = groundY - arc;

    // 球影
    ctx.fillStyle = 'rgba(15,23,42,0.35)';
    ctx.fillRect(bx - 1, groundY + 2, 3, 2);
    // 像素残影
    const trailDir = cycle < 1 ? -1 : 1;
    ctx.fillStyle = 'rgba(190,242,100,0.55)';
    ctx.fillRect(bx + trailDir * 4, by + 1, 2, 2);
    ctx.fillRect(bx + trailDir * 7, by + 2, 1, 1);
    // 球体 (3x3 纯像素块)
    ctx.fillStyle = '#a3e635';
    ctx.fillRect(bx - 1, by - 1, 3, 3);
    ctx.fillStyle = '#fefce8';
    ctx.fillRect(bx - 1, by - 1, 1, 1);

    texture.needsUpdate = true;
  };

  update(0);
  return { texture, update };
}

export interface IsleBlancGalleryAnimator {
  texture: THREE.CanvasTexture;
  update: (timeSec: number) => void;
}

// 4x4 Bayer 像素有序抖动矩阵，用于实现纯正复古像素切画过渡
const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

/**
 * 4. 《白屿收藏馆 · ISLE BLANC》104x76 像素艺术馆藏画框（复刻真实馆藏：镜头微缩植物园 / 威尼斯湿壁拱廊 / 古典星盘）
 */
export function createIsleBlancGalleryAnimator(): IsleBlancGalleryAnimator {
  const W = 104;
  const H = 76;

  // 预渲染 3 幅 104x76 纯像素馆藏画作离屏帧
  const slides: HTMLCanvasElement[] = [0, 1, 2].map((idx) => {
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const g = c.getContext('2d')!;
    g.imageSmoothingEnabled = false;

    // 米白古典卡纸衬边 (Passe-partout)
    g.fillStyle = '#f6f1e7';
    g.fillRect(0, 0, W, H);
    g.fillStyle = '#dfd5c3';
    g.fillRect(7, 6, W - 14, H - 18);

    if (idx === 0) {
      // NO.01 古董旁轴镜头里的微型云雾植物园（对应白屿收藏馆首件藏品！）
      g.fillStyle = '#232629';
      g.fillRect(9, 8, W - 18, H - 22);

      // 镜头金属黑金筒身剖面
      g.fillStyle = '#3f444a';
      g.fillRect(24, 22, 56, 28);
      // 黄铜对焦环
      g.fillStyle = '#c8a256';
      g.fillRect(28, 21, 7, 30);
      g.fillRect(66, 23, 6, 26);
      g.fillStyle = '#e8c97a';
      g.fillRect(29, 22, 3, 10);
      g.fillRect(67, 24, 3, 9);
      // 镜头玻璃前组反光
      g.fillStyle = '#64748b';
      g.fillRect(20, 24, 5, 24);
      g.fillStyle = '#cbd5e1';
      g.fillRect(21, 26, 2, 9);

      // 剖开腔体内的暖金微缩植物园与螺旋梯
      g.fillStyle = '#1b2e1e';
      g.fillRect(38, 25, 25, 22);
      g.fillStyle = '#3f6212';
      g.fillRect(40, 35, 21, 11);
      g.fillStyle = '#65a30d';
      g.fillRect(41, 33, 7, 8);
      g.fillRect(52, 31, 9, 10);
      g.fillStyle = '#a3e635';
      g.fillRect(43, 35, 3, 3);
      g.fillStyle = '#fbbf24';
      g.fillRect(48, 27, 3, 3);
      g.fillRect(54, 29, 2, 2);
      g.fillStyle = '#fef3c7';
      g.fillRect(49, 28, 1, 1);
      // 微缩黄铜螺旋梯像素点
      g.fillStyle = '#d4af37';
      for (let sy = 29; sy <= 43; sy += 3) {
        g.fillRect(47 + (sy % 2) * 2, sy, 4, 1);
      }
    } else if (idx === 1) {
      // NO.12 威尼斯湿壁古典拱廊与柏树庭院
      g.fillStyle = '#e7decb';
      g.fillRect(9, 8, W - 18, H - 22);
      // 湿壁斑驳像素点
      g.fillStyle = '#d6c8ae';
      for (let y = 10; y < 52; y += 5) {
        for (let x = 12; x < 90; x += 9) {
          g.fillRect(x, y, 3, 2);
        }
      }
      // 像素拱门天光
      g.fillStyle = '#93c5fd';
      g.fillRect(34, 18, 36, 34);
      g.fillStyle = '#bfdbfe';
      g.fillRect(38, 14, 28, 6);
      // 丝柏树像素剪影
      g.fillStyle = '#365314';
      g.fillRect(41, 26, 6, 24);
      g.fillRect(42, 22, 4, 4);
      g.fillRect(58, 29, 5, 21);
      // 白石雕塑台
      g.fillStyle = '#f8fafc';
      g.fillRect(49, 36, 7, 16);
      g.fillStyle = '#eab308';
      g.fillRect(51, 31, 3, 4);
    } else {
      // NO.24 博物古今：深蓝天鹅绒黄金星盘
      g.fillStyle = '#172554';
      g.fillRect(9, 8, W - 18, H - 22);
      // 黄金星盘像素同心环
      g.fillStyle = '#d4af37';
      g.fillRect(38, 16, 28, 2);
      g.fillRect(38, 48, 28, 2);
      g.fillRect(36, 18, 2, 30);
      g.fillRect(66, 18, 2, 30);
      g.fillStyle = '#facc15';
      g.fillRect(44, 23, 16, 2);
      g.fillRect(44, 41, 16, 2);
      g.fillRect(42, 25, 2, 16);
      g.fillRect(60, 25, 2, 16);
      // 中心恒星与星点
      g.fillStyle = '#fef08a';
      g.fillRect(50, 31, 4, 4);
      g.fillRect(20, 16, 2, 2);
      g.fillRect(80, 22, 2, 2);
      g.fillRect(24, 44, 1, 1);
      g.fillRect(78, 42, 2, 2);
    }

    // 底部博物馆铭牌像素字 ISLE BLANC
    drawBitmapText(g, `ISLE BLANC 0${idx + 1}`, 21, H - 9, '#57534e', 1);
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
    const period = 4.2;
    const total = timeSec / period;
    const idx = Math.floor(total) % slides.length;
    const nextIdx = (idx + 1) % slides.length;
    const local = total - Math.floor(total);
    // 仅在末尾 18% 时间执行 16 级 Bayer 像素有序抖动切画，其余时间完全静止零开销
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
