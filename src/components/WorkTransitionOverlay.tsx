import { useEffect, useRef } from 'react';
import type { DeskWorkItem } from '../data/deskWorks';

export interface WorkTransitionOverlayProps {
  work: DeskWorkItem | null;
  /** 动画推进到遮罩峰值（~620ms）时回调挂载底层子站点视图 */
  onMidpointCommit: () => void;
  /** 动画完全揭幕结束（~880ms）时回调卸载转场层 */
  onComplete: () => void;
  /** 按下 Escape 键中断过场并返回 3D 书桌 */
  onCancel?: () => void;
}

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

/**
 * 五大作品专属 16-bit 像素特效过场层 (320x180 纯正像素画布 + 独立主题转场)
 * 1. pickleball:        街机荧光匹克球高速旋转破屏扣杀 + 像素速度线冲击
 * 2. smart-remote:      磁吸模块咔哒锁定 + 莫兰迪绿/电光青同心像素方格红外脉冲波
 * 3. electronic-flower: 冰川蓝五瓣花冠舒展 + 2400K 暖金与冰蓝像素萤火花粉螺旋漫溢
 * 4. digital-twin:      全息等距三维网格 + 亮青/品红激光雷达横梁扫描体素建筑群
 * 5. ai-prompts:        古典鎏金像素画框推进 + 4x4 Bayer 像素有序抖动溶解入画
 */
export function WorkTransitionOverlay({
  work,
  onMidpointCommit,
  onComplete,
  onCancel,
}: WorkTransitionOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const callbacksRef = useRef({ onMidpointCommit, onComplete, onCancel });
  callbacksRef.current = { onMidpointCommit, onComplete, onCancel };

  useEffect(() => {
    if (!work) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 升级至 640x360 精细 HD-2D 像素分辨率（告别粗大色块，契合样式 2 精细像素质感！）
    const W = 640;
    const H = 360;
    canvas.width = W;
    canvas.height = H;
    ctx.imageSmoothingEnabled = false;

    const TOTAL_MS = 880;
    const COMMIT_AT = 0.7; // 616ms 处底层挂载目标作品，后 30% 像素揭幕露出作品
    const startMs = performance.now();
    let committed = false;
    let rafId = 0;

    // 预生成确定性粒子池（用于息生萤火花粉、匹克球速度线等）
    const particles = Array.from({ length: 120 }, (_, i) => ({
      angle: (i * 2.39996) % (Math.PI * 2),
      speed: 0.35 + ((i * 37) % 100) / 95,
      size: (i % 3) + 1,
      alt: i % 3 === 0,
      phase: (i * 0.41) % (Math.PI * 2),
    }));

    const finishNow = () => {
      window.cancelAnimationFrame(rafId);
      if (!committed) {
        committed = true;
        callbacksRef.current.onMidpointCommit();
      }
      callbacksRef.current.onComplete();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        window.cancelAnimationFrame(rafId);
        if (callbacksRef.current.onCancel) {
          callbacksRef.current.onCancel();
        } else {
          callbacksRef.current.onComplete();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown, true);

    const drawPixelCircle = (cx: number, cy: number, rad: number, color: string) => {
      ctx.fillStyle = color;
      const r = Math.round(rad);
      const r2 = r * r;
      for (let dy = -r; dy <= r; dy++) {
        const span = Math.floor(Math.sqrt(Math.max(0, r2 - dy * dy)));
        ctx.fillRect(Math.round(cx - span), Math.round(cy + dy), span * 2 + 1, 1);
      }
    };

    const drawBayerCurtain = (coverage01: number, hexDark: string, hexAccent?: string) => {
      const step = Math.floor(Math.max(0, Math.min(1, coverage01)) * 17);
      if (step <= 0) return;
      const cell = 4;
      const cols = Math.ceil(W / cell);
      const rows = Math.ceil(H / cell);
      for (let gy = 0; gy < rows; gy++) {
        const brow = BAYER_4X4[gy & 3];
        for (let gx = 0; gx < cols; gx++) {
          const thresh = brow[gx & 3];
          if (thresh < step) {
            ctx.fillStyle = hexAccent && thresh === step - 1 ? hexAccent : hexDark;
            ctx.fillRect(gx * cell, gy * cell, cell, cell);
          }
        }
      }
    };

    const renderFrame = (nowMs: number) => {
      const p = Math.min(1, (nowMs - startMs) / TOTAL_MS);
      if (p >= COMMIT_AT && !committed) {
        committed = true;
        callbacksRef.current.onMidpointCommit();
      }

      ctx.clearRect(0, 0, W, H);

      const isReveal = p >= COMMIT_AT;
      const buildT = Math.min(1, p / COMMIT_AT); // 0..1 聚能遮蔽阶段
      const revealT = isReveal ? (p - COMMIT_AT) / (1 - COMMIT_AT) : 0; // 0..1 揭幕阶段

      const cx = W / 2;
      const cy = H / 2;

      if (work.id === 'pickleball') {
        // ============ ① 破界匹克球：像素荧光球高速旋转破屏扣杀 + 街机冲击闪光 ============
        if (!isReveal) {
          // 暗紫赛场能量底遮罩渐深
          drawBayerCurtain(buildT * 0.92, '#0d091c', '#1d4ed8');

          // 四周放射像素速度线
          for (let i = 0; i < 36; i++) {
            const ptk = particles[i];
            const r0 = 18 + buildT * 30 * ptk.speed;
            const r1 = r0 + 26 + buildT * 85 * ptk.speed;
            ctx.fillStyle = ptk.alt ? '#f97316' : '#38bdf8';
            for (let s = r0; s <= r1; s += 3) {
              const px = Math.round(cx + Math.cos(ptk.angle) * s);
              const py = Math.round(cy + Math.sin(ptk.angle) * s);
              ctx.fillRect(px, py, 2, 2);
            }
          }

          // 迎面急速放大的多孔荧光像素匹克球！
          const ballR = 4 + Math.pow(buildT, 2.2) * 145;
          drawPixelCircle(cx, cy, ballR + 3, '#38bdf8');
          drawPixelCircle(cx, cy, ballR, '#bef264');
          // 旋转的球面像素圆孔
          const rot = buildT * 7;
          for (let h = 0; h < 7; h++) {
            const ha = rot + (h / 7) * Math.PI * 2;
            const hr = ballR * (h === 0 ? 0.12 : 0.54);
            drawPixelCircle(
              cx + Math.cos(ha) * hr,
              cy + Math.sin(ha) * hr,
              Math.max(1, ballR * 0.12),
              '#4d7c0f'
            );
          }

          if (buildT > 0.82) {
            drawBayerCurtain((buildT - 0.82) / 0.18, '#0f172a', '#bef264');
          }
        } else {
          // 像素百叶窗向两侧极速拉开揭出 3D 球场
          drawBayerCurtain(1 - revealT, '#0f172a', '#38bdf8');
        }
      } else if (work.id === 'smart-remote') {
        // ============ ② REMOD V5.0：磁吸咔哒锁定 + 同心方格红外像素脉冲波 ============
        const cell = 8;
        const cols = W / cell;
        const rows = H / cell;
        const maxDist = Math.hypot(cols / 2, rows / 2);

        for (let gy = 0; gy < rows; gy++) {
          for (let gx = 0; gx < cols; gx++) {
            const dist = Math.hypot(gx - cols / 2 + 0.5, gy - rows / 2 + 0.5) / maxDist;
            if (!isReveal) {
              const front = buildT * 1.25;
              if (dist <= front) {
                const waveBand = Math.abs(dist - front);
                if (waveBand < 0.09) {
                  ctx.fillStyle = '#38bdf8'; // 脉冲前沿电青高亮环
                } else if (waveBand < 0.18) {
                  ctx.fillStyle = '#92b1a1'; // 莫兰迪鼠尾草绿次环
                } else {
                  ctx.fillStyle = (gx + gy) % 2 === 0 ? '#0f1526' : '#131b2e';
                }
                ctx.fillRect(gx * cell, gy * cell, cell - 1, cell - 1);
                ctx.fillStyle = '#090d16';
                ctx.fillRect(gx * cell + cell - 1, gy * cell, 1, cell);
                ctx.fillRect(gx * cell, gy * cell + cell - 1, cell, 1);
              }
            } else {
              // 从中心向外退散揭幕
              if (dist > revealT * 1.18) {
                ctx.fillStyle = Math.abs(dist - revealT * 1.18) < 0.09 ? '#92b1a1' : '#0f1526';
                ctx.fillRect(gx * cell, gy * cell, cell, cell);
              }
            }
          }
        }
      } else if (work.id === 'electronic-flower') {
        // ============ ③ 息生电子花：冰川蓝花冠舒展 + 暖金/冰蓝像素萤火花粉漫溢 ============
        if (!isReveal) {
          drawBayerCurtain(buildT * 0.96, '#0b1021', '#1e3a5f');

          // 中央绽放的五瓣冰川蓝像素花纹章
          for (let k = 0; k < 5; k++) {
            const a = (k / 5) * Math.PI * 2 + buildT * 0.9;
            const pr = 10 + buildT * 42;
            drawPixelCircle(
              cx + Math.cos(a) * pr * 0.55,
              cy + Math.sin(a) * pr * 0.55,
              8 + buildT * 22,
              k % 2 === 0 ? '#38bdf8' : '#7dd3fc'
            );
          }
          drawPixelCircle(cx, cy, 5 + buildT * 12, '#fde047');

          // 120 颗螺旋升腾的发光方形像素萤火花粉
          for (let i = 0; i < particles.length; i++) {
            const pt = particles[i];
            const rad = (buildT * 185 * pt.speed) % 190;
            const swirl = pt.angle + buildT * 2.4 * (pt.alt ? 1 : -1);
            const px = Math.round(cx + Math.cos(swirl) * rad);
            const py = Math.round(cy + Math.sin(swirl) * rad * 0.68 - buildT * 24 * pt.speed);
            const sz = pt.size + (buildT > 0.6 ? 2 : 0);
            ctx.fillStyle = pt.alt ? '#fde047' : i % 2 === 0 ? '#7dd3fc' : '#e0f2fe';
            ctx.fillRect(px, py, sz, sz);
          }
        } else {
          drawBayerCurtain(1 - revealT, '#0b1021', '#7dd3fc');
        }
      } else if (work.id === 'digital-twin') {
        // ============ ④ 孪生数字校园：全息激光雷达体素扫描俯冲转场 ============
        if (!isReveal) {
          drawBayerCurtain(Math.min(1, buildT * 1.15), '#080e1c', '#0284c7');

          // 等距全息像素经纬网格
          ctx.fillStyle = 'rgba(56,189,248,0.28)';
          for (let x = 0; x < W; x += 16) ctx.fillRect(x, 0, 1, Math.round(H * buildT));
          for (let y = 0; y < H * buildT; y += 12) ctx.fillRect(0, y, W, 1);

          // 自上而下高速扫过的全息激光雷达横梁 (LiDAR Scan Beam)
          const scanY = Math.round(buildT * H);
          ctx.fillStyle = '#38bdf8';
          ctx.fillRect(0, scanY, W, 3);
          ctx.fillStyle = '#f43f5e';
          ctx.fillRect(0, Math.max(0, scanY - 2), W, 1);

          // 扫描线扫过之处点亮的体素建筑线框块
          for (let b = 0; b < 18; b++) {
            const bx = 18 + (b % 6) * 50;
            const by = 22 + Math.floor(b / 6) * 48;
            if (by < scanY) {
              ctx.fillStyle = b % 4 === 0 ? '#f43f5e' : '#38bdf8';
              ctx.fillRect(bx, by, 26, 16);
              ctx.fillStyle = '#0c192e';
              ctx.fillRect(bx + 2, by + 2, 22, 12);
            }
          }
        } else {
          // 上下数字闸门向南北开启露出 3D 校园
          const halfOpen = Math.round(revealT * (H / 2));
          ctx.fillStyle = '#080e1c';
          ctx.fillRect(0, 0, W, Math.max(0, H / 2 - halfOpen));
          ctx.fillRect(0, H / 2 + halfOpen, W, Math.max(0, H / 2 - halfOpen));
          ctx.fillStyle = '#38bdf8';
          if (H / 2 - halfOpen > 1) {
            ctx.fillRect(0, H / 2 - halfOpen - 2, W, 2);
            ctx.fillRect(0, H / 2 + halfOpen, W, 2);
          }
        }
      } else {
        // ============ ⑤ 白屿收藏馆 ISLE BLANC：古典鎏金画框推进 + Bayer 抖动入画 ============
        if (!isReveal) {
          // 经典复古 RPG 4x4 Bayer 双重鎏金像素抖动溶解
          drawBayerCurtain(buildT, '#161210', '#d4af37');

          // 向镜头推进放大的古典鎏金像素画框
          const fw = Math.round(44 + Math.pow(buildT, 1.8) * 280);
          const fh = Math.round(32 + Math.pow(buildT, 1.8) * 160);
          const fx = Math.round(cx - fw / 2);
          const fy = Math.round(cy - fh / 2);
          ctx.fillStyle = '#d4af37';
          ctx.fillRect(fx, fy, fw, 4);
          ctx.fillRect(fx, fy + fh - 4, fw, 4);
          ctx.fillRect(fx, fy, 4, fh);
          ctx.fillRect(fx + fw - 4, fy, 4, fh);
          ctx.fillStyle = '#fef08a';
          ctx.fillRect(fx, fy, 6, 6);
          ctx.fillRect(fx + fw - 6, fy, 6, 6);
          ctx.fillRect(fx, fy + fh - 6, 6, 6);
          ctx.fillRect(fx + fw - 6, fy + fh - 6, 6, 6);
        } else {
          drawBayerCurtain(1 - revealT, '#161210', '#d4af37');
        }
      }

      if (p < 1) {
        rafId = window.requestAnimationFrame(renderFrame);
      } else {
        finishNow();
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, [work]);

  if (!work) return null;

  return (
    <div
      className="work-transition-layer"
      data-testid="work-transition-overlay"
      aria-live="polite"
    >
      <canvas ref={canvasRef} className="work-transition-canvas" />
      <div className="work-transition-banner">
        <span
          className="work-transition-dot"
          style={{ backgroundColor: work.accentColor }}
          aria-hidden="true"
        />
        <span className="work-transition-title">ENTERING // {work.shortLabel}</span>
      </div>
    </div>
  );
}
