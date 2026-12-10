/**
 * 整数像素绘图工具库 + 离屏精灵 1px 纯白像素发光外轮廓渲染器
 */

export function pxRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string
): void {
  ctx.fillStyle = color;
  ctx.fillRect(Math.floor(x), Math.floor(y), Math.floor(w), Math.floor(h));
}

export function pxPixel(ctx: CanvasRenderingContext2D, x: number, y: number, color: string): void {
  ctx.fillStyle = color;
  ctx.fillRect(Math.floor(x), Math.floor(y), 1, 1);
}

/** 绘制带 1px 外描边与左上内高光的标准像素矩形块 */
export function pxBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  outline: string,
  highlight?: string
): void {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const iw = Math.floor(w);
  const ih = Math.floor(h);
  pxRect(ctx, ix, iy, iw, ih, outline);
  if (iw > 2 && ih > 2) {
    pxRect(ctx, ix + 1, iy + 1, iw - 2, ih - 2, fill);
    if (highlight && iw > 3 && ih > 3) {
      pxRect(ctx, ix + 1, iy + 1, iw - 2, 1, highlight);
      pxRect(ctx, ix + 1, iy + 1, 1, ih - 2, highlight);
    }
  }
}

/** 切角像素圆角框（去掉 4 个角像素，更具精品像素游戏温润感） */
export function pxRoundedBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  outline: string,
  highlight?: string
): void {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const iw = Math.floor(w);
  const ih = Math.floor(h);
  pxRect(ctx, ix + 1, iy, iw - 2, ih, outline);
  pxRect(ctx, ix, iy + 1, iw, ih - 2, outline);
  if (iw > 2 && ih > 2) {
    pxRect(ctx, ix + 1, iy + 1, iw - 2, ih - 2, fill);
    if (highlight) {
      pxRect(ctx, ix + 2, iy + 1, iw - 4, 1, highlight);
      pxRect(ctx, ix + 1, iy + 2, 1, ih - 4, highlight);
    }
  }
}

/** 经典像素棋盘格抖动填充（营造柔和过渡光影与质感） */
export function pxDitherRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
  step = 2
): void {
  ctx.fillStyle = color;
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  for (let py = y0; py < y0 + h; py++) {
    for (let px = x0; px < x0 + w; px++) {
      if ((px + py) % step === 0) {
        ctx.fillRect(px, py, 1, 1);
      }
    }
  }
}

/** 复用离屏画布，自动给任意像素精灵套上 1 逻辑像素纯白发光轮廓（悬停交互核心视觉） */
let sharedSpriteCanvas: HTMLCanvasElement | null = null;
let sharedMaskCanvas: HTMLCanvasElement | null = null;

function ensureScratchCanvases(w: number, h: number): {
  spriteCanvas: HTMLCanvasElement;
  spriteCtx: CanvasRenderingContext2D;
  maskCanvas: HTMLCanvasElement;
  maskCtx: CanvasRenderingContext2D;
} | null {
  if (typeof document === 'undefined') return null;
  if (!sharedSpriteCanvas) sharedSpriteCanvas = document.createElement('canvas');
  if (!sharedMaskCanvas) sharedMaskCanvas = document.createElement('canvas');

  if (sharedSpriteCanvas.width < w || sharedSpriteCanvas.height < h) {
    sharedSpriteCanvas.width = Math.max(sharedSpriteCanvas.width, w);
    sharedSpriteCanvas.height = Math.max(sharedSpriteCanvas.height, h);
  }
  if (sharedMaskCanvas.width < w || sharedMaskCanvas.height < h) {
    sharedMaskCanvas.width = Math.max(sharedMaskCanvas.width, w);
    sharedMaskCanvas.height = Math.max(sharedMaskCanvas.height, h);
  }

  const spriteCtx = sharedSpriteCanvas.getContext('2d');
  const maskCtx = sharedMaskCanvas.getContext('2d');
  if (!spriteCtx || !maskCtx) return null;

  spriteCtx.imageSmoothingEnabled = false;
  maskCtx.imageSmoothingEnabled = false;
  spriteCtx.clearRect(0, 0, w, h);
  maskCtx.clearRect(0, 0, w, h);

  return {
    spriteCanvas: sharedSpriteCanvas,
    spriteCtx,
    maskCanvas: sharedMaskCanvas,
    maskCtx,
  };
}

/**
 * 渲染可悬停像素精灵：
 * - hovered=false：直接绘制
 * - hovered=true：生成 1px 纯白外轮廓并微微上浮 liftPx，带来地道独立游戏物件选中手感
 */
export function drawInteractiveSprite(
  destCtx: CanvasRenderingContext2D,
  destX: number,
  destY: number,
  spriteW: number,
  spriteH: number,
  hovered: boolean,
  outlineColor: string,
  liftPx: number,
  drawFn: (ctx: CanvasRenderingContext2D) => void
): void {
  const pad = 2;
  const bufW = spriteW + pad * 2;
  const bufH = spriteH + pad * 2;
  const scratch = ensureScratchCanvases(bufW, bufH);

  if (!scratch) {
    destCtx.save();
    destCtx.translate(Math.floor(destX), Math.floor(destY - (hovered ? liftPx : 0)));
    drawFn(destCtx);
    destCtx.restore();
    return;
  }

  const { spriteCanvas, spriteCtx, maskCanvas, maskCtx } = scratch;
  spriteCtx.save();
  spriteCtx.translate(pad, pad);
  drawFn(spriteCtx);
  spriteCtx.restore();

  const drawX = Math.floor(destX - pad);
  const drawY = Math.floor(destY - pad - (hovered ? liftPx : 0));

  if (hovered) {
    // 利用 source-in 生成纯白/高光剪影，再沿四邻域偏移 1px 绘制完美像素描边
    maskCtx.globalCompositeOperation = 'source-over';
    maskCtx.drawImage(spriteCanvas, 0, 0, bufW, bufH, 0, 0, bufW, bufH);
    maskCtx.globalCompositeOperation = 'source-in';
    maskCtx.fillStyle = outlineColor;
    maskCtx.fillRect(0, 0, bufW, bufH);
    maskCtx.globalCompositeOperation = 'source-over';

    const offsets = [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ];
    for (const [ox, oy] of offsets) {
      destCtx.drawImage(maskCanvas, 0, 0, bufW, bufH, drawX + ox, drawY + oy, bufW, bufH);
    }
  }

  destCtx.drawImage(spriteCanvas, 0, 0, bufW, bufH, drawX, drawY, bufW, bufH);
}
