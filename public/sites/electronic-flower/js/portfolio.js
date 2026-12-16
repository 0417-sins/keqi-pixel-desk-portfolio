/**
 * 息生 E-FLOWER · 极简工业设计个人作品集交互引擎
 * 零外部依赖、零模块化跨域限制，100% 原生兼容 file:/// 双击直开与 HTTP 静态服务
 */

(function () {
  'use strict';

  // =========================================================================
  // 1. 同机位实拍级动态标本状态表 (1:1 绑定 pf_01 ~ pf_09 全出血影棚底图)
  // =========================================================================
  var SPECIMEN_STATES = {
    datum: {
      navKey: 'datum',
      frame: 'base',
      align: 'left',
      eyebrow: '03  ·  INTERACTIVE SPECIMEN  /  01 DATUM',
      title: '俯岚基准：平静在场的自然垂首',
      desc: '有效睡眠时长达个人设定目标，且处于饮水提醒间隔内。苍青银绒花莛保持 28° 天生俯岚微垂，8 片冰川蓝微褶丝瓣维持 55% 杯状半开，48 根泥金群蕊随静息心率做 9.5 秒一轮的轻柔呼吸。',
      angle: '28°',
      angleSub: '花莛俯角 · 自然基准',
      petal: '55%',
      petalSub: '丝瓣开度 · 杯状半开',
      light: '2400K',
      lightSub: '群蕊节律 · 9.5s / 轮',
      actionLabel: '演绎久坐单次 +8° 轻点头与走动暖光  →',
      whisper: '亦可直接轻点右侧画面中的羽裂真叶或古铜茶席',
      glowPos: { left: '59.1%', top: '43.7%', cycleSec: 9.5, baseAlpha: 0.46 },
      leafSpot: { show: true, left: '50.3%', top: '71.1%', cue: false, text: '轻触真叶 · 亮起金脉调息' },
      coasterSpot: { show: true, left: '83.3%', top: '80.6%', cue: false, text: '古铜茶席 · 饮茶日常感应' }
    },

    sleep: {
      navKey: 'sleep',
      frame: 'sleep',
      align: 'left',
      eyebrow: '03  ·  INTERACTIVE SPECIMEN  /  02 SLEEP REFLECTION',
      title: '垂岚宿息：昨夜睡短，清晨静默深垂',
      desc: '清晨同步手表最近一次有效睡眠记录低于个人设定目标。柔韧花莛由 28° 顺滑下弯至 42° 持续深垂蓄养姿态，不弹低分警告，以温和低眉提醒今日放缓节奏，直至下一次新的有效睡眠记录更新。',
      angle: '42°',
      angleSub: '花莛俯角 · 持续深垂蓄养',
      petal: '55%',
      petalSub: '丝瓣开度 · 杯状半开',
      light: '2350K',
      lightSub: '群蕊节律 · 温和共情',
      actionLabel: '推演叠加日间饮水提醒（进入并发态）  →',
      whisper: '持续深垂稳态与久坐单次 2.8 秒轻点头在时间维度上一眼可辨',
      glowPos: { left: '73.5%', top: '49.3%', cycleSec: 9.2, baseAlpha: 0.44 },
      leafSpot: { show: true, left: '50.3%', top: '71.1%', cue: false, text: '轻触真叶 · 开启一分钟调息' },
      coasterSpot: { show: true, left: '83.3%', top: '80.6%', cue: false, text: '古铜茶席 · 落盏确认饮水' }
    },

    water: {
      navKey: 'water',
      frame: 'water',
      align: 'left',
      eyebrow: '03  ·  INTERACTIVE SPECIMEN  /  03 HYDRATION RITUAL',
      title: '润物回春：丝瓣微垂待泽，茶席承露',
      desc: '设定提醒时段内，距上次确认喝水达到个人间隔：花莛维持原角度不变，6 片冰蓝内瓣松弛垂软至 20% 并暂停瓣片微动（心率呼吸由泥金群蕊延续）。饮茶后茶盏落座古铜感应茶垫，即可无感唤醒丝瓣回春。',
      angle: '28°',
      angleSub: '花莛俯角 · 维持不变',
      petal: '20%',
      petalSub: '丝瓣开度 · 垂软锁止微动',
      light: '2450K',
      lightSub: '古铜茶垫 · 感应落盏回春',
      actionLabel: '轻点确认已喝水（唤醒丝瓣回展至 55%）  →',
      whisper: '支持古铜茶席落盏与手机 App「已喝水」双通道重置饮水计时',
      glowPos: { left: '72.1%', top: '48.0%', cycleSec: 8.8, baseAlpha: 0.46 },
      leafSpot: { show: true, left: '50.0%', top: '65.5%', cue: false, text: '轻触真叶 · 开启一分钟调息' },
      coasterSpot: { show: true, left: '83.8%', top: '78.5%', cue: true, text: '点击茶席 · 确认饮水回春' }
    },

    superposition: {
      navKey: 'superposition',
      frame: 'superposition',
      align: 'left',
      eyebrow: '03  ·  INTERACTIVE SPECIMEN  /  04 SUPERPOSITION',
      title: '三轴并发：42° 睡眠深垂与 20% 垂瓣并存',
      desc: '昨夜睡眠偏短使花莛持续深垂 42°，上午伏案达饮水间隔令内瓣同步松垂至 20%，泥金群蕊继续按实时心率呼吸。请点击右侧古铜茶席垫（或下方确认链），验证单一行为独立复位。',
      angle: '42°',
      angleSub: '花莛俯角 · 睡眠深垂并存',
      petal: '20%',
      petalSub: '丝瓣开度 · 待饮松垂',
      light: '2450K',
      lightSub: '茶垫微光 · 待落盏确认',
      actionLabel: '落盏确认饮水（验证蓝瓣独立回展）  →',
      whisper: '请直接点击右侧发光古铜茶席垫，观察花瓣回展而花莛保持 42° 深垂',
      glowPos: { left: '73.5%', top: '49.3%', cycleSec: 7.8, baseAlpha: 0.52 },
      leafSpot: { show: true, left: '50.3%', top: '71.1%', cue: false, text: '轻触真叶 · 开启一分钟调息' },
      coasterSpot: { show: true, left: '83.3%', top: '80.6%', cue: true, text: '点击落盏 · 独立复位饮水提醒' }
    },

    reset: {
      navKey: 'superposition',
      frame: 'reset',
      align: 'left',
      eyebrow: '03  ·  INTERACTIVE SPECIMEN  /  04 INDEPENDENT RESET',
      title: '落盏独立回展：丝瓣舒展，花莛仍维持 42° 深垂',
      desc: '清透琥珀茶盏落座古铜感应茶垫，饮水计时独立重置：6 片冰川蓝丝褶花瓣饱满回展至 55% 并恢复呼吸微动；而苍青花莛依然诚实保持 42° 睡眠深垂——睡眠姿态仅随新的有效睡眠记录更新。',
      angle: '42°',
      angleSub: '花莛俯角 · 严格保持深垂',
      petal: '55%',
      petalSub: '丝瓣开度 · 独立饱满回展',
      light: '2600K',
      lightSub: '群蕊暖光 · 饮水已确认',
      actionLabel: '还原至落盏前并发态再次对比  ↺',
      whisper: '已验证正交独立销账：确认喝水仅解除垂瓣，绝不误清睡眠姿态',
      glowPos: { left: '73.5%', top: '49.3%', cycleSec: 7.8, baseAlpha: 0.60 },
      leafSpot: { show: true, left: '50.3%', top: '71.1%', cue: false, text: '轻触真叶 · 开启一分钟调息' },
      coasterSpot: { show: true, left: '83.3%', top: '73.6%', cue: false, text: '茶盏已落座 · 饮水计时已重置' }
    },

    mindful: {
      navKey: 'mindful',
      frame: 'touch',
      align: 'right',
      eyebrow: '03  ·  INTERACTIVE SPECIMEN  /  05 MINDFUL RESONANCE',
      title: '抚叶金脉：一分钟视触同频静心呼吸',
      desc: '指尖轻抚基生羽裂真叶（或在 App 开启），叶片内悄然亮起纤细纳米银金色导光叶脉纹并传递温润压电微脉搏；花冠与泥金群蕊切入「4 秒微张渐亮 · 6 秒微敛淡下」引导节律，一分钟后自动接回心率呼吸。',
      angle: '28°',
      angleSub: '引导节律 · 4s 舒 / 6s 敛',
      petal: '60%',
      petalSub: '自由跟随 · 不做考核评分',
      light: '2750K',
      lightSub: '正念调息 · 剩余 60s',
      actionLabel: '结束一分钟调息，平滑接回心率呼吸  →',
      whisper: '纳米银导光叶脉已点亮 · 正在运行 10 秒 / 轮柔缓引导呼吸',
      glowPos: { left: '53.8%', top: '46.5%', cycleSec: 10.0, baseAlpha: 0.65 },
      leafSpot: { show: false, left: '28.0%', top: '68.0%', cue: false, text: '' },
      coasterSpot: { show: false, left: '67.0%', top: '89.0%', cue: false, text: '' }
    },

    nocturne: {
      navKey: 'nocturne',
      frame: 'bud',
      align: 'left',
      eyebrow: '03  ·  INTERACTIVE SPECIMEN  /  06 NOCTURNE CLOSING',
      title: '归寂成苞：就寝时刻的静谧收花仪式',
      desc: '到达个人设定的睡前就寝时间（或长按主真叶），8 片冰川蓝丝褶花瓣在 15 秒内缓缓向内抱拢收合为 8% 幽蓝花苞，内蕴 2000K 暖珀余晖渐隐熄灭，锁定 P0 安静模式整夜暂停一切饮水与起身提醒。',
      angle: '28°',
      angleSub: '夜间归寂 · P0 安静模式',
      petal: '8%',
      petalSub: '丝瓣开度 · 幽蓝合苞守护',
      light: '2000K',
      lightSub: '琥珀余晖 · 渐隐至全熄',
      actionLabel: '模拟次日清晨同步睡眠记录苏醒  →',
      whisper: '安静模式期间屏蔽一切动作与光效打扰，守护纯粹无光睡眠环境',
      glowPos: { left: '57.2%', top: '44.1%', cycleSec: 13.0, baseAlpha: 0.28 },
      leafSpot: { show: true, left: '50.3%', top: '71.1%', cue: false, text: '长按真叶 · 唤醒退出安静模式' },
      coasterSpot: { show: false, left: '83.3%', top: '80.6%', cue: false, text: '' }
    }
  };

  // =========================================================================
  // 2. 四态蓝牙断连优雅降级说明文案
  // =========================================================================
  var DEGRADE_COPY = {
    waiting:
      '清晨尚未收到当日手表睡眠记录时，花莛保持 28° 自然俯岚中性姿态，绝不误判为睡眠不足；手机 App 分离清晰标注「等待同步」与上次更新时间。',
    disconnected:
      '用户佩戴手表短暂离开书斋导致蓝牙断连时，器物平稳保留最近一次有效花莛姿态与呼吸节奏，绝不闪烁报错或突兀归零。',
    expired:
      '超过设定有效时限仍未获取到新生理记录时，花姿经无感阻尼平滑回归 28° 默认俯岚姿态与 10.0 秒 / 轮默认柔缓呼吸。',
    recovered:
      '重新建立连接并获取最新有效记录后，记忆肌腱与泥金群蕊经 8 秒 S 型阻尼曲线丝滑过渡至目标状态，保持草木生长般的自然可信。'
  };

  // =========================================================================
  // 3. 三色珍稀名花家族说明 (Mag-Root)
  // =========================================================================
  var TRIO_SPECIES = {
    meconopsis: {
      left: '27.5%',
      top: '58.5%',
      tint: 'rgba(107, 166, 214, 0.18)',
      note: '「俯岚 · 冰川蓝绿绒蒿」—— 旗舰默认花株。28° 天生微俯苍青花莛搭配 0.35mm 冰蓝微褶八瓣与 48 根 2400K 泥金群蕊，完整承载睡眠、饮水、久坐、心率与抚叶全维共情。'
    },
    platycodon: {
      left: '50.3%',
      top: '55.5%',
      tint: 'rgba(154, 128, 214, 0.18)',
      note: '「暮钟 · 暮山紫桔梗」—— 深度心流花株。NFC 识别后自动切换为 11 秒 / 轮沉静悠长琥珀蕊芯呼吸与更克制的单次微俯幅度，契合长时阅读与静思书斋。'
    },
    sasanqua: {
      left: '73.3%',
      top: '56.2%',
      tint: 'rgba(226, 120, 108, 0.18)',
      note: '「醉霞 · 胭脂红茶梅」—— 夜阑安神花株。十八瓣宋韵珊瑚绯红层叠花冠透射 2100K 温暖晚霞金蕊微光，契合冬夜伴读、睡前冥想与卧室温暖助眠。'
    }
  };

  // =========================================================================
  // 4. 一日五个静谧共生时刻切片
  // =========================================================================
  var DAY_MOMENTS = [
    '08:00 晨醒宿息 —— 来到书案前，手机自动同步手表昨夜有效睡眠记录。若睡眠偏短，苍青花莛已静静弯垂至 42° 温和低眉共情，不发一声催促。',
    '10:40 饮茶回春 —— 伏案达个人饮水间隔，6 片冰蓝丝褶内瓣松弛垂软至 20%；饮罢清茶随手将茶盏放回古铜茶垫，蓝瓣饱满舒展回春，花莛仍诚实维持 42° 深垂。',
    '14:30 起身颔首 —— 午后持续静坐，花莛趁专注间隙如山风拂过般轻点一次头（+8° / 2.8 秒回位）；起身走动归座时，泥金群蕊柔和亮起 2600K 暖光回应。',
    '16:30 抚叶调息 —— 忙碌中心率升高，群蕊呼吸微快；伸手轻抚基生羽裂真叶，金色叶脉悄然浮现并传递温润微脉搏，陪伴一分钟 4 秒微张、6 秒微敛的深呼吸。',
    '22:30 入夜成苞 —— 到达设定的睡前时刻，八片冰川蓝微褶花瓣在 15 秒内抱拢收合为 8% 幽蓝花苞，2000K 暖珀微光渐隐熄灭，锁定安静模式整夜静默守护。'
  ];

  // =========================================================================
  // 5. 初始化与状态切换控制
  // =========================================================================
  function initPortfolio() {
    var currentStateKey = 'datum';
    var mindfulStartMs = 0;
    var nodTimeout = null;

    var frames = document.querySelectorAll('.specimen-frame');
    var stateLinks = document.querySelectorAll('.state-link[data-state]');
    var narrativeWrap = document.getElementById('specimenNarrativeWrap');
    var sideGuard = document.getElementById('specimenSideGuard');
    var textBlock = document.querySelector('.specimen-text-block');
    var specimenLayers = document.getElementById('specimenLayers');
    var coreGlow = document.getElementById('floralCoreGlow');

    var elEyebrow = document.getElementById('specimenEyebrow');
    var elTitle = document.getElementById('specimenTitle');
    var elDesc = document.getElementById('specimenDesc');
    var elAngle = document.getElementById('readoutAngle');
    var elAngleSub = document.getElementById('readoutAngleSub');
    var elPetal = document.getElementById('readoutPetal');
    var elPetalSub = document.getElementById('readoutPetalSub');
    var elLight = document.getElementById('readoutLight');
    var elLightSub = document.getElementById('readoutLightSub');
    var btnPrimaryAction = document.getElementById('specimenPrimaryAction');
    var elWhisper = document.getElementById('specimenWhisper');

    var hotspotLeaf = document.getElementById('hotspotLeaf');
    var hotspotLeafCaption = document.getElementById('hotspotLeafCaption');
    var hotspotCoaster = document.getElementById('hotspotCoaster');
    var hotspotCoasterCaption = document.getElementById('hotspotCoasterCaption');

    function ensureSpecimenFrameLoaded(frameKey) {
      for (var i = 0; i < frames.length; i++) {
        if (frames[i].getAttribute('data-frame') === frameKey) {
          frames[i].classList.add('is-bg-ready');
          break;
        }
      }
    }

    function applySpecimenState(stateKey) {
      var cfg = SPECIMEN_STATES[stateKey];
      if (!cfg) return;

      ensureSpecimenFrameLoaded(cfg.frame);

      currentStateKey = stateKey;
      if (stateKey === 'mindful') {
        mindfulStartMs = performance.now();
      }

      // 1. 900ms 电影级光学交叉叠化
      for (var i = 0; i < frames.length; i++) {
        var f = frames[i];
        f.classList.toggle('active', f.getAttribute('data-frame') === cfg.frame);
      }

      // 2. 底部极简无框切换细栏高亮
      for (var j = 0; j < stateLinks.length; j++) {
        var link = stateLinks[j];
        link.classList.toggle('active', link.getAttribute('data-state') === cfg.navKey);
      }

      // 3. 花心呼吸微光层对位
      if (coreGlow) {
        coreGlow.style.left = cfg.glowPos.left;
        coreGlow.style.top = cfg.glowPos.top;
      }

      // 4. 原位空心微光触点对位
      if (hotspotLeaf) {
        hotspotLeaf.classList.toggle('hidden-spot', !cfg.leafSpot.show);
        hotspotLeaf.classList.toggle('highlight-cue', !!cfg.leafSpot.cue);
        hotspotLeaf.style.left = cfg.leafSpot.left;
        hotspotLeaf.style.top = cfg.leafSpot.top;
        if (hotspotLeafCaption) hotspotLeafCaption.textContent = cfg.leafSpot.text;
      }
      if (hotspotCoaster) {
        hotspotCoaster.classList.toggle('hidden-spot', !cfg.coasterSpot.show);
        hotspotCoaster.classList.toggle('highlight-cue', !!cfg.coasterSpot.cue);
        hotspotCoaster.style.left = cfg.coasterSpot.left;
        hotspotCoaster.style.top = cfg.coasterSpot.top;
        if (hotspotCoasterCaption) hotspotCoasterCaption.textContent = cfg.coasterSpot.text;
      }

      // 5. 负空间文字优雅淡入与左/右自适应避让 (05 抚叶态左侧有手，自动移至右侧纯净负空间!)
      if (textBlock) textBlock.classList.add('fading');

      setTimeout(function () {
        if (narrativeWrap) {
          narrativeWrap.classList.toggle('align-left', cfg.align === 'left');
          narrativeWrap.classList.toggle('align-right', cfg.align === 'right');
        }
        if (sideGuard) {
          sideGuard.classList.toggle('guard-right', cfg.align === 'right');
        }

        if (elEyebrow) elEyebrow.textContent = cfg.eyebrow;
        if (elTitle) elTitle.textContent = cfg.title;
        if (elDesc) elDesc.textContent = cfg.desc;
        if (elAngle) elAngle.textContent = cfg.angle;
        if (elAngleSub) elAngleSub.textContent = cfg.angleSub;
        if (elPetal) elPetal.textContent = cfg.petal;
        if (elPetalSub) elPetalSub.textContent = cfg.petalSub;
        if (elLight) elLight.textContent = cfg.light;
        if (elLightSub) elLightSub.textContent = cfg.lightSub;
        if (btnPrimaryAction) btnPrimaryAction.textContent = cfg.actionLabel;
        if (elWhisper) elWhisper.textContent = cfg.whisper;

        if (textBlock) textBlock.classList.remove('fading');
      }, 170);
    }

    // 绑定底部 6 个无框状态切换项（悬停/触摸即提前预热目标帧）
    for (var k = 0; k < stateLinks.length; k++) {
      (function (btn) {
        var stKey = btn.getAttribute('data-state');
        btn.addEventListener('pointerenter', function () {
          var cfg = SPECIMEN_STATES[stKey];
          if (cfg) ensureSpecimenFrameLoaded(cfg.frame);
          if (stKey === 'superposition') ensureSpecimenFrameLoaded('reset');
        });
        btn.addEventListener('click', function () {
          applySpecimenState(stKey);
        });
      })(stateLinks[k]);
    }

    // 演绎久坐单次 +8° 轻点头 (2.8s) 与走动 2600K 泥金柔光回应
    function triggerGentleNodDemo() {
      if (nodTimeout) clearTimeout(nodTimeout);
      if (specimenLayers) specimenLayers.classList.add('gentle-nod');
      if (elAngle) elAngle.textContent = '36°';
      if (elAngleSub) elAngleSub.textContent = '山风颔首 · 单次 +8° (2.8s)';
      if (elWhisper) {
        elWhisper.textContent = '手表持续记录静坐 → 银绒花莛轻点一次头，正在平滑回位至 28°...';
      }

      nodTimeout = setTimeout(function () {
        if (specimenLayers) specimenLayers.classList.remove('gentle-nod');
        if (currentStateKey !== 'datum') return;
        if (elAngle) elAngle.textContent = '28°';
        if (elAngleSub) elAngleSub.textContent = '已平滑回位 · 走动柔光肯定';
        if (elLight) elLight.textContent = '2600K';
        if (elLightSub) elLightSub.textContent = '走动归来 · 群蕊暖光回应';
        if (elWhisper) {
          elWhisper.textContent = '手表随后记录到起身走动 → 48 根泥金群蕊柔和亮起一轮 2600K 暖光予以肯定';
        }
      }, 2200);
    }

    // 负空间主微动作链响应
    if (btnPrimaryAction) {
      btnPrimaryAction.addEventListener('click', function () {
        if (currentStateKey === 'datum') {
          triggerGentleNodDemo();
        } else if (currentStateKey === 'sleep') {
          applySpecimenState('superposition');
        } else if (currentStateKey === 'water') {
          applySpecimenState('datum');
          setTimeout(function () {
            if (elWhisper) {
              elWhisper.textContent = '已确认喝水 · 6 片冰蓝丝褶花瓣饱满回展至 55%，饮水计时已重置';
            }
          }, 220);
        } else if (currentStateKey === 'superposition') {
          applySpecimenState('reset');
        } else if (currentStateKey === 'reset') {
          applySpecimenState('superposition');
        } else if (currentStateKey === 'mindful') {
          applySpecimenState('datum');
        } else if (currentStateKey === 'nocturne') {
          applySpecimenState('datum');
        }
      });
    }

    // 实拍照片原位触点 A：点击真实羽裂真叶 -> 抚叶金脉 (或从 P0 合苞唤醒)
    if (hotspotLeaf) {
      hotspotLeaf.addEventListener('click', function () {
        if (currentStateKey === 'nocturne') {
          applySpecimenState('datum');
        } else {
          applySpecimenState('mindful');
        }
      });
    }

    // 实拍照片原位触点 B：点击真实古铜茶席垫 -> 落盏确认饮水独立回春
    if (hotspotCoaster) {
      hotspotCoaster.addEventListener('click', function () {
        if (currentStateKey === 'superposition') {
          applySpecimenState('reset');
        } else if (currentStateKey === 'water') {
          applySpecimenState('datum');
          setTimeout(function () {
            if (elWhisper) {
              elWhisper.textContent = '茶盏落座古铜茶垫 · 冰蓝丝瓣已饱满回展至 55%，饮水计时重置';
            }
          }, 220);
        } else {
          applySpecimenState('superposition');
        }
      });
    }

    // =========================================================================
    // 6. 真实花心有机微光呼吸循环 & 60s 抚叶调息无框文字节律
    // =========================================================================
    function tickAmbientBreathing(now) {
      requestAnimationFrame(tickAmbientBreathing);
      var cfg = SPECIMEN_STATES[currentStateKey];
      if (!cfg || !coreGlow) return;

      if (currentStateKey === 'mindful') {
        var elapsedSec = (now - mindfulStartMs) / 1000;
        if (elapsedSec >= 60) {
          applySpecimenState('datum');
          return;
        }
        var remain = Math.max(1, Math.ceil(60 - elapsedSec));
        var phase = elapsedSec % 10.0;
        var isInhale = phase < 4.0;
        var wave = isInhale
          ? 0.5 - 0.5 * Math.cos((phase / 4.0) * Math.PI)
          : 0.5 + 0.5 * Math.cos(((phase - 4.0) / 6.0) * Math.PI);

        var op = 0.24 + wave * 0.56;
        var sc = 0.92 + wave * 0.18;
        coreGlow.style.opacity = op.toFixed(3);
        coreGlow.style.transform = 'translate(-50%, -50%) scale(' + sc.toFixed(3) + ')';

        if (elLightSub) {
          elLightSub.textContent = (isInhale ? '吸气微张 (4s)' : '呼气微敛 (6s)') + ' · 余 ' + remain + 's';
        }
        if (elPetal) {
          elPetal.textContent = Math.round(52 + wave * 12) + '%';
        }
        if (elLight) {
          elLight.textContent = Math.round(2100 + wave * 700) + 'K';
        }
      } else if (currentStateKey === 'nocturne') {
        // 睡前合苞余晖极微弱渐隐守护
        var nightWave = 0.5 + 0.5 * Math.sin((now / 1000) * ((Math.PI * 2) / 13.0));
        coreGlow.style.opacity = (0.08 + nightWave * 0.16).toFixed(3);
        coreGlow.style.transform = 'translate(-50%, -50%) scale(0.76)';
      } else {
        var cycle = cfg.glowPos.cycleSec || 9.5;
        var w = 0.5 + 0.5 * Math.sin((now / 1000) * ((Math.PI * 2) / cycle));
        var alpha = (cfg.glowPos.baseAlpha * 0.45) + w * (cfg.glowPos.baseAlpha * 0.72);
        var scale = 0.94 + w * 0.12;
        coreGlow.style.opacity = alpha.toFixed(3);
        coreGlow.style.transform = 'translate(-50%, -50%) scale(' + scale.toFixed(3) + ')';
      }
    }
    requestAnimationFrame(tickAmbientBreathing);

    // =========================================================================
    // 7. Section 05 · 四态蓝牙断连优雅降级无框切换
    // =========================================================================
    var degradeTabs = document.querySelectorAll('.degrade-tab[data-degrade]');
    var degradeDetailText = document.getElementById('degradeDetailText');

    for (var d = 0; d < degradeTabs.length; d++) {
      (function (tab) {
        tab.addEventListener('click', function () {
          var key = tab.getAttribute('data-degrade');
          for (var m = 0; m < degradeTabs.length; m++) {
            degradeTabs[m].classList.toggle('active', degradeTabs[m] === tab);
          }
          if (degradeDetailText && DEGRADE_COPY[key]) {
            degradeDetailText.textContent = DEGRADE_COPY[key];
          }
        });
      })(degradeTabs[d]);
    }

    // =========================================================================
    // 8. Section 06 · 一器三花 Mag-Root 系列聚焦说明
    // =========================================================================
    var trioBtns = document.querySelectorAll('.trio-caption-col[data-species]');
    var seriesActiveNote = document.getElementById('seriesActiveNote');
    var trioAmbientSpot = document.getElementById('trioAmbientSpot');

    function selectTrioSpecies(spKey) {
      var info = TRIO_SPECIES[spKey];
      if (!info) return;
      for (var i = 0; i < trioBtns.length; i++) {
        trioBtns[i].classList.toggle('active', trioBtns[i].getAttribute('data-species') === spKey);
      }
      if (seriesActiveNote) {
        seriesActiveNote.textContent = info.note;
      }
      if (trioAmbientSpot) {
        trioAmbientSpot.style.left = info.left;
        trioAmbientSpot.style.top = info.top;
        trioAmbientSpot.style.background =
          'radial-gradient(circle, ' + info.tint + ' 0%, rgba(13, 16, 20, 0) 72%)';
      }
    }

    for (var s = 0; s < trioBtns.length; s++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          selectTrioSpecies(btn.getAttribute('data-species'));
        });
        btn.addEventListener('mouseenter', function () {
          selectTrioSpecies(btn.getAttribute('data-species'));
        });
      })(trioBtns[s]);
    }

    // =========================================================================
    // 9. Section 07 · 一日五个静谧共生时刻刻尺
    // =========================================================================
    var dayTicks = document.querySelectorAll('.day-tick[data-moment]');
    var dayMomentProse = document.getElementById('dayMomentProse');

    for (var t = 0; t < dayTicks.length; t++) {
      (function (tick) {
        tick.addEventListener('click', function () {
          var idx = parseInt(tick.getAttribute('data-moment'), 10);
          for (var n = 0; n < dayTicks.length; n++) {
            dayTicks[n].classList.toggle('active', dayTicks[n] === tick);
          }
          if (dayMomentProse && DAY_MOMENTS[idx]) {
            dayMomentProse.textContent = DAY_MOMENTS[idx];
          }
        });
      })(dayTicks[t]);
    }

    // =========================================================================
    // 10. 首屏优先按需加载 + 空闲渐进预热 + 滚动渐现与顶栏锚点自动同步
    // =========================================================================
    var lazyBackdrops = document.querySelectorAll(
      '.bg-philosophy, .bg-craft, .bg-atelier, .bg-series, .bg-closing'
    );

    function revealLazyTargetsNow() {
      for (var i = 0; i < lazyBackdrops.length; i++) {
        lazyBackdrops[i].classList.add('is-bg-ready');
      }
      for (var j = 0; j < frames.length; j++) {
        frames[j].classList.add('is-bg-ready');
      }
    }

    if ('IntersectionObserver' in window) {
      var bgObserver = new IntersectionObserver(
        function (entries) {
          for (var i = 0; i < entries.length; i++) {
            if (!entries[i].isIntersecting) continue;
            var el = entries[i].target;
            el.classList.add('is-bg-ready');
            bgObserver.unobserve(el);
          }
        },
        { rootMargin: '700px 0px 700px 0px', threshold: 0.01 }
      );
      for (var b = 0; b < lazyBackdrops.length; b++) {
        bgObserver.observe(lazyBackdrops[b]);
      }
    } else {
      revealLazyTargetsNow();
    }

    // 首屏完全就绪后，按单张串行节流静默预热其余轻量化 WebP（绝不并发争抢用户正在浏览或点击的目标图带宽）
    function scheduleBackgroundWarmup() {
      var queue = [];
      for (var i = 0; i < lazyBackdrops.length; i++) queue.push(lazyBackdrops[i]);
      for (var j = 0; j < frames.length; j++) {
        if (frames[j].getAttribute('data-frame') !== 'base') {
          queue.push(frames[j]);
        }
      }
      var idx = 0;
      function pumpNext() {
        if (idx >= queue.length) return;
        queue[idx].classList.add('is-bg-ready');
        idx++;
        setTimeout(pumpNext, 260);
      }
      setTimeout(pumpNext, 500);
    }
    if (document.readyState === 'complete') {
      scheduleBackgroundWarmup();
    } else {
      window.addEventListener('load', scheduleBackgroundWarmup, { once: true });
    }

    var revealEls = document.querySelectorAll('.reveal-up');
    if ('IntersectionObserver' in window) {
      var revealObserver = new IntersectionObserver(
        function (entries) {
          for (var i = 0; i < entries.length; i++) {
            if (entries[i].isIntersecting) {
              entries[i].target.classList.add('is-visible');
              revealObserver.unobserve(entries[i].target);
            }
          }
        },
        { threshold: 0.04, rootMargin: '0px 0px 80px 0px' }
      );
      for (var r = 0; r < revealEls.length; r++) {
        var rect = revealEls[r].getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96) {
          revealEls[r].classList.add('is-visible');
        } else {
          revealObserver.observe(revealEls[r]);
        }
      }

      var navLinks = document.querySelectorAll('.atelier-link[data-nav]');
      var trackedSections = document.querySelectorAll('section[data-section]');
      var navObserver = new IntersectionObserver(
        function (entries) {
          for (var i = 0; i < entries.length; i++) {
            if (entries[i].isIntersecting) {
              var id = entries[i].target.getAttribute('data-section');
              for (var n = 0; n < navLinks.length; n++) {
                navLinks[n].classList.toggle('active', navLinks[n].getAttribute('data-nav') === id);
              }
            }
          }
        },
        { rootMargin: '-38% 0px -48% 0px', threshold: 0.01 }
      );
      for (var z = 0; z < trackedSections.length; z++) {
        navObserver.observe(trackedSections[z]);
      }
    } else {
      for (var q = 0; q < revealEls.length; q++) {
        revealEls[q].classList.add('is-visible');
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPortfolio);
  } else {
    initPortfolio();
  }
})();
