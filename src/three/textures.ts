import * as THREE from 'three';

function configureColorTexture(tex: THREE.CanvasTexture): THREE.CanvasTexture {
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

/** 温润天然橡木细木纹贴图（供 3D 书桌台面、抽屉、挂架与地图木框使用） */
export function createWarmOakTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, '#DFAC77');
  grad.addColorStop(0.5, '#D39B63');
  grad.addColorStop(1, '#C98E56');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // 自然细腻木纹纤维条
  for (let i = 0; i < 180; i++) {
    const y = (i * 2.9) % 512;
    const alpha = 0.035 + (i % 5) * 0.012;
    ctx.fillStyle = i % 2 === 0 ? `rgba(116, 68, 28, ${alpha})` : `rgba(255, 232, 198, ${alpha})`;
    ctx.fillRect(0, y, 512, 1 + (i % 2));
  }
  // 柔和年轮弧纹
  ctx.strokeStyle = 'rgba(122, 72, 32, 0.07)';
  ctx.lineWidth = 2;
  for (let k = 0; k < 9; k++) {
    ctx.beginPath();
    ctx.moveTo(0, 42 + k * 54);
    ctx.bezierCurveTo(160, 28 + k * 54, 340, 58 + k * 54, 512, 40 + k * 54);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return configureColorTexture(tex);
}

/** 喜马拉雅冰川蓝大花绿绒蒿（息生 E-FLOWER）真实放射叶脉花瓣贴图 */
export function createMeconopsisPetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // 从花瓣基部深靛紫渐变至中部冰川天蓝再到边缘清透浅冰蓝
  const grad = ctx.createLinearGradient(128, 250, 128, 8);
  grad.addColorStop(0, '#28256B');
  grad.addColorStop(0.24, '#3955B8');
  grad.addColorStop(0.62, '#5DA9EB');
  grad.addColorStop(0.88, '#8CCAF8');
  grad.addColorStop(1, '#BCE3FF');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // 细腻丝绸纵向花瓣脉络（还原绿绒蒿皱绸质感）
  for (let i = -18; i <= 18; i++) {
    const xTop = 128 + i * 6.8;
    const xBot = 128 + i * 2.1;
    ctx.strokeStyle =
      i % 2 === 0 ? 'rgba(255, 255, 255, 0.16)' : 'rgba(30, 54, 130, 0.14)';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(xBot, 252);
    ctx.quadraticCurveTo((xBot + xTop) * 0.5, 126, xTop, 6);
    ctx.stroke();
  }

  return configureColorTexture(new THREE.CanvasTexture(canvas));
}

/** REMOD V5.0 模块化智能遥控器正面高精面板贴图（莫兰迪绿模块头 + 隐藏状态带 + 圆形 OK 键） */
export function createRemodPanelTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // 纯白细腻磨砂机身底色
  ctx.fillStyle = '#F7F8FA';
  ctx.fillRect(0, 0, 256, 512);

  // 上半部可换遥控头：莫兰迪鼠尾草绿 (#92B1A1) 外框
  ctx.fillStyle = '#96B4A5';
  ctx.beginPath();
  ctx.roundRect(14, 14, 228, 214, 28);
  ctx.fill();

  // 内部 2x2 模块舱槽底衬
  ctx.fillStyle = '#DFE9E4';
  ctx.beginPath();
  ctx.roundRect(26, 26, 204, 190, 20);
  ctx.fill();

  // 上排 2×1 长滑块模块（音量 35%）
  ctx.fillStyle = '#FAFBFC';
  ctx.beginPath();
  ctx.roundRect(30, 30, 196, 88, 16);
  ctx.fill();
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 3;
  // 扬声器小图标
  ctx.beginPath();
  ctx.moveTo(50, 68);
  ctx.lineTo(58, 68);
  ctx.lineTo(67, 59);
  ctx.lineTo(67, 83);
  ctx.lineTo(58, 74);
  ctx.lineTo(50, 74);
  ctx.closePath();
  ctx.stroke();
  ctx.fillStyle = '#64748B';
  ctx.font = 'bold 14px sans-serif';
  ctx.fillText('35%', 48, 104);
  // 滑槽
  ctx.fillStyle = '#CBD5E1';
  ctx.beginPath();
  ctx.roundRect(96, 70, 108, 6, 3);
  ctx.fill();
  ctx.fillStyle = '#5F9E89';
  ctx.beginPath();
  ctx.roundRect(96, 70, 44, 6, 3);
  ctx.fill();

  // 左下 1×1 方模块（音响/场景键）
  ctx.fillStyle = '#FAFBFC';
  ctx.beginPath();
  ctx.roundRect(30, 124, 95, 88, 16);
  ctx.fill();
  ctx.strokeStyle = '#1E293B';
  ctx.lineWidth = 3;
  ctx.strokeRect(64, 148, 26, 40);
  ctx.beginPath();
  ctx.arc(77, 160, 4, 0, Math.PI * 2);
  ctx.arc(77, 176, 6, 0, Math.PI * 2);
  ctx.stroke();

  // 右下 1×1 旋钮底盘与翠青刻度亮弧
  ctx.fillStyle = '#FAFBFC';
  ctx.beginPath();
  ctx.roundRect(131, 124, 95, 88, 16);
  ctx.fill();
  ctx.strokeStyle = '#10B981';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(178, 168, 28, -Math.PI * 0.75, Math.PI * 0.45);
  ctx.stroke();

  // 中部隐藏式显示带（Wi-Fi · 78% · 客厅图标 · 19:42）
  ctx.fillStyle = '#EEF1F5';
  ctx.beginPath();
  ctx.roundRect(32, 244, 192, 28, 8);
  ctx.fill();
  ctx.fillStyle = '#475569';
  ctx.font = '600 12px monospace';
  ctx.fillText('WiFi 78%   [LIVING]   19:42', 42, 262);

  // 下半部圆形 OK 方向键环
  ctx.fillStyle = '#F0F3F7';
  ctx.strokeStyle = '#D5DCE6';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(128, 352, 62, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(128, 352, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#334155';
  ctx.font = 'bold 16px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('OK', 128, 358);
  ctx.font = 'bold 14px sans-serif';
  ctx.fillText('▲', 128, 310);
  ctx.fillText('▼', 128, 403);
  ctx.fillText('◀', 82, 357);
  ctx.fillText('▶', 174, 357);

  // 返回键与电源键
  for (const [cy, label] of [
    [440, '↩'],
    [480, '⏻'],
  ] as const) {
    ctx.fillStyle = '#F1F4F8';
    ctx.beginPath();
    ctx.arc(128, cy, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#475569';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText(label, 128, cy + 5);
  }

  return configureColorTexture(new THREE.CanvasTexture(canvas));
}

/** 网上天商 · 天津商业大学 3D 校园沙盘底图纹理（配合上方真实 3D 凸起建筑块与镜面双子湖） */
export function createTucCampusMapTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 420;
  const ctx = canvas.getContext('2d')!;

  // 象牙米白建筑沙盘底板
  ctx.fillStyle = '#F7F4EC';
  ctx.fillRect(0, 0, 640, 420);

  // 细腻经纬测量网格
  ctx.strokeStyle = 'rgba(30, 58, 138, 0.07)';
  ctx.lineWidth = 1;
  for (let x = 32; x < 640; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 420);
    ctx.stroke();
  }
  for (let y = 32; y < 420; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(640, y);
    ctx.stroke();
  }

  // 校园生态绿地片区（还原天商平面轮廓）
  ctx.fillStyle = '#BCE5C5';
  ctx.beginPath();
  ctx.roundRect(44, 54, 186, 308, 26);
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(236, 44, 340, 326, 20);
  ctx.fill();

  // 校园主干道十字环网
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 12;
  ctx.beginPath();
  // 东西主轴（西门 -> 双子湖环岛 -> 主校门）
  ctx.moveTo(32, 224);
  ctx.lineTo(606, 224);
  // 南北中轴
  ctx.moveTo(234, 42);
  ctx.lineTo(234, 378);
  ctx.moveTo(368, 48);
  ctx.lineTo(368, 376);
  ctx.moveTo(494, 58);
  ctx.lineTo(494, 368);
  ctx.stroke();

  // 双子湖中央环岛广场
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(234, 224, 22, 0, Math.PI * 2);
  ctx.fill();

  // 左上角标题铭牌与东门主校门标注
  ctx.fillStyle = '#1E3A8A';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('天津商业大学 · 3D CAMPUS', 26, 32);
  ctx.fillStyle = '#DC2626';
  ctx.font = 'bold 14px sans-serif';
  ctx.fillText('主校门 ▶', 554, 214);

  return configureColorTexture(new THREE.CanvasTexture(canvas));
}

/** 实时动态显示器画面：《破界匹克球 · PADDLE SHIFT 3D》（炽阳红土大满贯馆 + 金拱顶 + 悬浮机甲对打） */
export interface DynamicScreenSurface {
  texture: THREE.CanvasTexture;
  update: (timeSec: number) => void;
}

export function createPickleballDynamicScreen(): DynamicScreenSurface {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 288;
  const ctx = canvas.getContext('2d')!;
  const texture = configureColorTexture(new THREE.CanvasTexture(canvas));

  const update = (timeSec: number) => {
    // 1. 阳光清透浅冰蓝天空与赛场环景
    const sky = ctx.createLinearGradient(0, 0, 0, 150);
    sky.addColorStop(0, '#7DD3FC');
    sky.addColorStop(1, '#E0F7FA');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 512, 130);

    // 远景阳光草坪看台
    ctx.fillStyle = '#9AE6B4';
    ctx.fillRect(0, 114, 512, 174);

    // 炽阳红土大满贯馆标志性黄金双拱顶
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.arc(160, 126, 118, Math.PI * 1.08, Math.PI * 1.88);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(352, 126, 118, Math.PI * 1.12, Math.PI * 1.92);
    ctx.stroke();
    ctx.strokeStyle = '#FDE68A';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(160, 126, 118, Math.PI * 1.08, Math.PI * 1.88);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(352, 126, 118, Math.PI * 1.12, Math.PI * 1.92);
    ctx.stroke();

    // 2. 3D 透视梯形皇家蓝外场 (#1E40AF -> #2563EB)
    ctx.fillStyle = '#2563EB';
    ctx.beginPath();
    ctx.moveTo(104, 118);
    ctx.lineTo(408, 118);
    ctx.lineTo(476, 266);
    ctx.lineTo(36, 266);
    ctx.closePath();
    ctx.fill();

    // 3D 透视内赛场（皇家蓝发球区 + 珊瑚红土 Kitchen 非截击区）
    ctx.fillStyle = '#3B82F6';
    ctx.beginPath();
    ctx.moveTo(138, 134);
    ctx.lineTo(374, 134);
    ctx.lineTo(426, 248);
    ctx.lineTo(86, 248);
    ctx.closePath();
    ctx.fill();

    // 中央罗兰加洛斯红土/珊瑚橙 Kitchen 区
    ctx.fillStyle = '#EA580C';
    ctx.beginPath();
    ctx.moveTo(216, 134);
    ctx.lineTo(296, 134);
    ctx.lineTo(312, 248);
    ctx.lineTo(200, 248);
    ctx.closePath();
    ctx.fill();

    // 球场白色标准边线与中线
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(138, 134);
    ctx.lineTo(374, 134);
    ctx.lineTo(426, 248);
    ctx.lineTo(86, 248);
    ctx.closePath();
    ctx.moveTo(112, 191);
    ctx.lineTo(206, 191);
    ctx.moveTo(306, 191);
    ctx.lineTo(400, 191);
    ctx.stroke();

    // 立体半透明球网
    ctx.fillStyle = 'rgba(15, 23, 42, 0.55)';
    ctx.fillRect(253, 122, 6, 132);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(254, 120, 4, 132);

    // 3. 左右悬浮科幻机甲球员实时挥拍对打
    const cycle = (timeSec * 0.92) % 2;
    const p = cycle < 1 ? cycle : 2 - cycle;
    const leftY = 184 + Math.sin(timeSec * 2.6) * 26;
    const rightY = 184 + Math.cos(timeSec * 2.6) * 26;

    // 左侧：翠影·疾风号（翡翠绿 #00C864 + 太阳金 #FFB000）
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath();
    ctx.ellipse(130, leftY + 18, 13, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#00C864';
    ctx.beginPath();
    ctx.roundRect(120, leftY - 12, 20, 26, 8);
    ctx.fill();
    ctx.fillStyle = '#FFB000';
    ctx.beginPath();
    ctx.arc(130, leftY - 18, 10, 0, Math.PI * 2);
    ctx.fill();
    // 翠刃球拍
    ctx.fillStyle = '#10B981';
    ctx.strokeStyle = '#FBBF24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(146, leftY - 4, 7, 10, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 右侧：零号·白星（纯白 + 电光钴蓝）
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath();
    ctx.ellipse(382, rightY + 18, 13, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#F8FAFC';
    ctx.beginPath();
    ctx.roundRect(372, rightY - 12, 20, 26, 8);
    ctx.fill();
    ctx.fillStyle = '#2563EB';
    ctx.beginPath();
    ctx.arc(382, rightY - 18, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#38BDF8';
    ctx.beginPath();
    ctx.ellipse(366, rightY - 4, 7, 10, -0.3, 0, Math.PI * 2);
    ctx.fill();

    // 4. 实时抛物线飞行的荧光青柠匹克球 + 气动弧线尾迹
    const ballX = 148 + p * 216;
    const arcLift = Math.sin(p * Math.PI) * 42;
    const groundY = leftY * (1 - p) + rightY * p;
    const ballY = groundY - arcLift;

    ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
    ctx.beginPath();
    ctx.ellipse(ballX, groundY + 12, 7, 3, 0, 0, Math.PI * 2);
    ctx.fill();

    // 尾迹光晕
    const glow = ctx.createRadialGradient(ballX, ballY, 2, ballX, ballY, 16);
    glow.addColorStop(0, '#EEFF41');
    glow.addColorStop(0.5, 'rgba(217, 255, 62, 0.55)');
    glow.addColorStop(1, 'rgba(217, 255, 62, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(ballX, ballY, 16, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#D9FF3E';
    ctx.strokeStyle = '#0E2452';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(ballX, ballY, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 5. 顶部清透浅彩玻璃记分牌 HUD
    ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
    ctx.strokeStyle = '#0E2452';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(146, 14, 220, 32, 16);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0E2452';
    ctx.font = '900 13px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('PADDLE SHIFT 3D  ·  10 : 09', 256, 35);

    texture.needsUpdate = true;
  };

  update(0);
  return { texture, update };
}

/** 《白屿收藏馆 · ISLE BLANC》鎏金古典画框内的动态手绘壁画展厅微缩画心 */
export function createIsleBlancDynamicCanvas(): DynamicScreenSurface {
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 288;
  const ctx = canvas.getContext('2d')!;
  const texture = configureColorTexture(new THREE.CanvasTexture(canvas));

  const drawSlide = (idx: number) => {
    if (idx === 0) {
      // 展厅 I：古典穹顶壁画与白屿石雕光影
      const g = ctx.createLinearGradient(0, 0, 384, 288);
      g.addColorStop(0, '#EAE2D3');
      g.addColorStop(0.5, '#D5C7B2');
      g.addColorStop(1, '#9E8568');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 384, 288);

      // 古典拱券与暖金天光
      ctx.fillStyle = 'rgba(255, 248, 232, 0.78)';
      ctx.beginPath();
      ctx.arc(192, 148, 86, Math.PI, 0);
      ctx.lineTo(278, 248);
      ctx.lineTo(106, 248);
      ctx.closePath();
      ctx.fill();

      // 蓝金壁画天穹与白屿雕塑剪影
      const sky = ctx.createRadialGradient(192, 128, 12, 192, 138, 84);
      sky.addColorStop(0, '#FFF6DF');
      sky.addColorStop(0.55, '#8EB4D0');
      sky.addColorStop(1, '#4C6B8A');
      ctx.fillStyle = sky;
      ctx.beginPath();
      ctx.arc(192, 148, 72, Math.PI, 0);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#FAF6EE';
      ctx.beginPath();
      ctx.arc(192, 152, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(172, 176, 40, 56);
    } else if (idx === 1) {
      // 展厅 II：鎏金植物标本与浮空云屿
      const g = ctx.createLinearGradient(0, 0, 0, 288);
      g.addColorStop(0, '#D8E3E7');
      g.addColorStop(0.6, '#EDE6D8');
      g.addColorStop(1, '#C5B49A');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 384, 288);

      ctx.fillStyle = '#FAF5EB';
      ctx.beginPath();
      ctx.ellipse(192, 138, 92, 34, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#946D3E';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(192, 138, 58, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#946D3E';
      ctx.beginPath();
      ctx.arc(192, 138, 14, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // 展厅 III：文艺复兴星盘与深海静物
      const g = ctx.createLinearGradient(0, 0, 384, 288);
      g.addColorStop(0, '#232B3E');
      g.addColorStop(0.6, '#3B4C6B');
      g.addColorStop(1, '#7A6348');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 384, 288);

      ctx.strokeStyle = '#E5C389';
      ctx.lineWidth = 2.4;
      for (const r of [34, 58, 82]) {
        ctx.beginPath();
        ctx.arc(192, 136, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = '#FFF3D1';
      ctx.beginPath();
      ctx.arc(192, 136, 12, 0, Math.PI * 2);
      ctx.fill();
    }

    // 羊皮纸卡纸内衬与白屿收藏馆金字铭文
    ctx.strokeStyle = '#FAF6EE';
    ctx.lineWidth = 22;
    ctx.strokeRect(11, 11, 362, 266);
    ctx.strokeStyle = '#946D3E';
    ctx.lineWidth = 2;
    ctx.strokeRect(24, 24, 336, 240);

    ctx.fillStyle = 'rgba(252, 249, 244, 0.92)';
    ctx.fillRect(92, 224, 200, 28);
    ctx.fillStyle = '#1C1916';
    ctx.font = '600 13px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('ISLE BLANC · 白屿收藏馆', 192, 243);
  };

  let lastSlide = -1;
  const update = (timeSec: number) => {
    const idx = Math.floor(timeSec / 3.8) % 3;
    if (idx !== lastSlide) {
      lastSlide = idx;
      drawSlide(idx);
      texture.needsUpdate = true;
    }
  };

  update(0);
  return { texture, update };
}
