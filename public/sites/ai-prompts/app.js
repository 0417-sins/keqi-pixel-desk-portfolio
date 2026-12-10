const CATEGORIES = [
  '全部',
  '商业产品渲染',
  '棚拍光影人像',
  '建筑空间概念',
  '电影胶片风',
  '质感材质词元',
];

const TOKEN_GROUPS = [
  {
    id: 'subject',
    title: '主体与构图（Subject & Framing）',
    tokens: [
      { label: '极简智能硬件悬浮展示', value: 'minimalist smart hardware product floating on clean studio plinth' },
      { label: '东方美学陶瓷茶器静物', value: 'refined ceramic tea vessel still life on dark stone desk' },
      { label: '青年设计师棚拍半身肖像', value: 'editorial upper-body portrait of a young industrial designer' },
      { label: '现代滨水艺术馆建筑外观', value: 'contemporary waterfront art pavilion exterior architecture' },
      { label: '对称中心构图', value: 'balanced symmetrical composition' },
      { label: '低角度微仰拍', value: 'subtle low-angle perspective' },
      { label: '高角度俯视平面网格', value: 'clean top-down flat lay grid composition' },
    ],
  },
  {
    id: 'lighting',
    title: '光影与氛围（Lighting & Mood）',
    tokens: [
      { label: '丁达尔斜射体积光', value: 'volumetric Tyndall light beams slicing through dust motes' },
      { label: '柔光环形轮廓主光', value: 'soft diffused key light with crisp rim light' },
      { label: '冷暖双色撞色边缘光', value: 'cool cyan and warm amber dual-tone edge lighting' },
      { label: '黄金时刻斜阳逆光', value: 'golden hour warm diagonal sunlight' },
      { label: '明暗高对比影棚光', value: 'high-contrast chiaroscuro studio lighting' },
      { label: '高透静谧散射天光', value: 'serene overcast skylight with gentle ambient shadows' },
    ],
  },
  {
    id: 'lens',
    title: '镜头与景别（Lens & Camera）',
    tokens: [
      { label: '35mm 纪实人文焦段', value: 'shot on 35mm prime lens' },
      { label: '85mm 浅景深人像', value: '85mm f/1.4 shallow depth of field, creamy bokeh' },
      { label: '100mm 微距材质特写', value: '100mm macro lens capturing micro-surface craftsmanship' },
      { label: '24mm 建筑移轴透视', value: '24mm tilt-shift architectural photography, crisp verticals' },
      { label: '动态瞬时抓拍', value: 'candid motion freeze shutter speed' },
    ],
  },
  {
    id: 'material',
    title: '质感与工艺（Material & Craft）',
    tokens: [
      { label: '哑光磨砂玻璃', value: 'frosted matte translucent glass with soft refraction' },
      { label: '拉丝古铜金属', value: 'brushed antique bronze with fine anisotropic highlights' },
      { label: '阳极氧化铝材', value: 'anodized matte aluminum chamfered edges' },
      { label: '宣纸水墨晕染', value: 'xuan paper fiber texture with subtle ink-wash gradient' },
      { label: '莫兰迪哑光釉陶', value: 'Morandi sage matte ceramic glaze' },
      { label: '提花云锦织物纹理', value: 'jacquard silk brocade fine woven textile detail' },
    ],
  },
  {
    id: 'render',
    title: '渲染与胶片调性（Render & Film）',
    tokens: [
      { label: 'Octane Studio 物理渲染', value: 'Octane Render physically based studio shaders, 8K' },
      { label: '富士胶卷颗粒质感', value: 'Fujifilm Pro 400H film stock, natural organic grain' },
      { label: '柯达电影感暖调', value: 'Kodak Portra cinematic color grading' },
      { label: 'HDR 高动态光影细节', value: 'HDR high dynamic range, ultra-detailed micro-textures' },
      { label: '克制低饱和高级灰调', value: 'restrained desaturated editorial palette' },
    ],
  },
];

const PROMPT_CARDS = [
  {
    id: 'p-01',
    title: '模块化智能遥控器 · 工业概念棚拍',
    category: '商业产品渲染',
    lens: '100mm Macro · OC',
    swatch: 'linear-gradient(135deg, #0f172a 0%, #1e3a4c 55%, #92b1a1 100%)',
    desc: '突出纯白磨砂机身、鼠尾草绿磁吸模块与微弧倒角金属接触点，适合工业设计作品集主视觉。',
    tags: ['磨砂白壳体', '鼠尾草绿', 'Octane', '桌面棚拍'],
    tokens: [
      'minimalist smart hardware product floating on clean studio plinth',
      'soft diffused key light with crisp rim light',
      '100mm macro lens capturing micro-surface craftsmanship',
      'anodized matte aluminum chamfered edges',
      'Octane Render physically based studio shaders, 8K',
    ],
    prompt:
      'Minimalist modular smart remote controller resting upright on a rounded matte white NFC dock, Morandi sage green #92B1A1 magnetic top module, precision chamfered seams, soft diffused overhead studio key light with crisp rim reflection, 100mm macro product photography, Octane Render physically based materials, ultra-clean neutral background, 8K --ar 16:9',
  },
  {
    id: 'p-02',
    title: '悬浮双层磨砂玻璃声学器物',
    category: '商业产品渲染',
    lens: '85mm f/2.8 · Studio',
    swatch: 'linear-gradient(135deg, #162238 0%, #2b4c6f 60%, #7dd3fc 100%)',
    desc: '探索半透明磨砂玻璃与拉丝古铜的折射层叠，呈现温和而克制的硬件产品情绪。',
    tags: ['磨砂玻璃', '拉丝古铜', '折射高光', '极简工业'],
    tokens: [
      'minimalist smart hardware product floating on clean studio plinth',
      'high-contrast chiaroscuro studio lighting',
      'frosted matte translucent glass with soft refraction',
      'brushed antique bronze with fine anisotropic highlights',
      'Octane Render physically based studio shaders, 8K',
    ],
    prompt:
      'Industrial design concept acoustic sculpture crafted from frosted matte translucent glass and brushed antique bronze ring, floating slightly above a dark slate pedestal, soft cyan caustic refraction and warm edge highlight, 85mm studio product photography, physically accurate subsurface scattering, minimalist art direction --ar 4:5',
  },
  {
    id: 'p-03',
    title: '双腔黑陶与拉丝铜电子茶席静物',
    category: '商业产品渲染',
    lens: '85mm · Warm Atelier',
    swatch: 'linear-gradient(135deg, #1b1f24 0%, #3d3326 60%, #d8aa63 100%)',
    desc: '结合东方茶席秩序与桌面交互硬件，强调哑光黑陶颗粒与古铜感应圈的微光反射。',
    tags: ['哑光黑陶', '拉丝古铜', '东方静物', '暗调工坊'],
    tokens: [
      'balanced symmetrical composition',
      'golden hour warm diagonal sunlight',
      '100mm macro lens capturing micro-surface craftsmanship',
      'brushed antique bronze with fine anisotropic highlights',
      'restrained desaturated editorial palette',
    ],
    prompt:
      'Stadium-oval matte black ceramic dual-chamber planter and brushed bronze tea coaster on a warm walnut atelier desk, glacial blue botanical centerpiece with soft amber rim light, shallow depth of field, 85mm prime lens, serene industrial design portfolio photography --ar 16:9',
  },
  {
    id: 'p-04',
    title: '柔光环形主光 · 青年设计师肖像',
    category: '棚拍光影人像',
    lens: '85mm f/1.4 · Ring Key',
    swatch: 'linear-gradient(135deg, #1e1b4b 0%, #3b3e8c 55%, #60a5fa 100%)',
    desc: '整理自安全人像光影词元：强调立体鼻梁轮廓、眼神环形Catchlight与干净高级的莫兰迪背景。',
    tags: ['环形补光', '85mm人像', '轮廓边缘光', '自然神态'],
    tokens: [
      'editorial upper-body portrait of a young industrial designer',
      'soft diffused key light with crisp rim light',
      '85mm f/1.4 shallow depth of field, creamy bokeh',
      'restrained desaturated editorial palette',
    ],
    prompt:
      'Editorial upper-body portrait of a calm young creative designer wearing a structured charcoal linen overshirt, clean soft diffused key light creating gentle facial depth and crisp hair rim highlight, 85mm f/1.4 prime lens, creamy background bokeh, muted slate studio backdrop, natural authentic expression, 8K photography --ar 4:5',
  },
  {
    id: 'p-05',
    title: '冷暖双色霓虹边缘光 · 概念艺术肖像',
    category: '棚拍光影人像',
    lens: '50mm f/1.8 · Dual Tone',
    swatch: 'linear-gradient(135deg, #0f172a 0%, #0e7490 50%, #f59e0b 100%)',
    desc: '运用冷青与琥珀双色轮廓光分离人物与暗部背景，适合科技艺术与数字展览海报。',
    tags: ['冷暖撞色', '边缘轮廓光', '电影人像', '明暗对比'],
    tokens: [
      'editorial upper-body portrait of a young industrial designer',
      'cool cyan and warm amber dual-tone edge lighting',
      'high-contrast chiaroscuro studio lighting',
      'Kodak Portra cinematic color grading',
    ],
    prompt:
      'Cinematic studio portrait with split cool cyan key light on the left and warm amber rim light on the right, clean tailored minimalist jacket, subtle film halation, 50mm f/1.8 lens, deep matte obsidian background, crisp focus on eyes, high-craft editorial art photography --ar 4:5',
  },
  {
    id: 'p-06',
    title: '窗口自然斜阳 · 胶片抓拍肖像',
    category: '棚拍光影人像',
    lens: '35mm · Fujifilm',
    swatch: 'linear-gradient(135deg, #27221f 0%, #78593c 55%, #fde68a 100%)',
    desc: '保留原始词库中优质的 35mm 胶片抓拍与窗边斜阳质感，表现自然松弛的工作室氛围。',
    tags: ['35mm焦段', '窗边斜阳', '富士胶片', '生活纪实'],
    tokens: [
      'candid motion freeze shutter speed',
      'golden hour warm diagonal sunlight',
      'shot on 35mm prime lens',
      'Fujifilm Pro 400H film stock, natural organic grain',
    ],
    prompt:
      'Candid 35mm film portrait of an architect sketching by a sunlit studio window, warm diagonal afternoon sunbeams across wooden drafting table, Fujifilm Pro 400H organic grain, soft natural highlights, authentic relaxed atmosphere, shallow depth of field --ar 16:9',
  },
  {
    id: 'p-07',
    title: '清水混凝土与水院 · 滨水美术馆概念',
    category: '建筑空间概念',
    lens: '24mm Tilt-Shift',
    swatch: 'linear-gradient(135deg, #1e293b 0%, #334155 55%, #93c5fd 100%)',
    desc: '适用于数字孪生与空间规划视觉预览：强调水面倒影、几何挑檐与晨光天际线。',
    tags: ['清水混凝土', '移轴摄影', '水院倒影', '空间概念'],
    tokens: [
      'contemporary waterfront art pavilion exterior architecture',
      'serene overcast skylight with gentle ambient shadows',
      '24mm tilt-shift architectural photography, crisp verticals',
      'restrained desaturated editorial palette',
    ],
    prompt:
      'Contemporary minimalist waterfront art pavilion built with board-formed architectural concrete and warm cedar soffits, tranquil reflecting pool mirroring sky geometry, 24mm tilt-shift architectural photography, crisp vertical lines, soft morning skylight, balanced composition --ar 16:9',
  },
  {
    id: 'p-08',
    title: '校园中庭阳光走廊 · 丁达尔光柱',
    category: '建筑空间概念',
    lens: '24mm · Volumetric',
    swatch: 'linear-gradient(135deg, #172554 0%, #1d4ed8 52%, #bae6fd 100%)',
    desc: '为校园数字孪生与公共建筑漫游提供氛围参考，利用顶部格栅切割出秩序感体积光。',
    tags: ['丁达尔效应', '校园空间', '格栅光影', '大跨度中庭'],
    tokens: [
      'subtle low-angle perspective',
      'volumetric Tyndall light beams slicing through dust motes',
      '24mm tilt-shift architectural photography, crisp verticals',
      'HDR high dynamic range, ultra-detailed micro-textures',
    ],
    prompt:
      'Vast modern university library atrium with timber acoustic louvers and sculptural white spiral staircase, crisp volumetric Tyndall sunlight beams casting geometric shadows across terrazzo floor, 24mm wide architectural lens, serene academic atmosphere --ar 16:9',
  },
  {
    id: 'p-09',
    title: '山海日落剪影 · 电影宽银幕构图',
    category: '电影胶片风',
    lens: '35mm Anamorphic',
    swatch: 'linear-gradient(135deg, #2a1829 0%, #9a3412 52%, #fbbf24 100%)',
    desc: '经典电影宽高比与夕阳暖橙渐变，适合作为数字作品集的氛围分镜与背景视觉。',
    tags: ['夕阳剪影', '宽银幕', '柯达胶片', '空气透视'],
    tokens: [
      'balanced symmetrical composition',
      'golden hour warm diagonal sunlight',
      'shot on 35mm prime lens',
      'Kodak Portra cinematic color grading',
    ],
    prompt:
      'Cinematic wide anamorphic landscape overlooking misty coastal ridges at sunset, warm amber and indigo twilight gradient across calm sea horizon, subtle atmospheric haze, Kodak Vision3 500T film texture, quiet contemplative mood --ar 16:9',
  },
  {
    id: 'p-10',
    title: '雨夜街角橱窗 · 赛博微光反射',
    category: '电影胶片风',
    lens: '50mm · Wet Asphalt',
    swatch: 'linear-gradient(135deg, #090d16 0%, #164e63 55%, #34d399 100%)',
    desc: '提取雨后湿润地面反射与温暖橱窗灯带的层次对比，避免杂乱霓虹堆砌，保持克制电影感。',
    tags: ['雨夜反射', '电影构图', '微光氛围', '50mm'],
    tokens: [
      'subtle low-angle perspective',
      'cool cyan and warm amber dual-tone edge lighting',
      'Fujifilm Pro 400H film stock, natural organic grain',
      'HDR high dynamic range, ultra-detailed micro-textures',
    ],
    prompt:
      'Quiet rainy evening corner outside a warm design bookshop, wet cobblestone pavement reflecting soft amber window glow and distant cool teal streetlamps, 50mm cinematic street photography, rich shadow detail, subtle film grain --ar 16:9',
  },
  {
    id: 'p-11',
    title: '宣纸水墨晕染 · 东方矿彩山峦词元',
    category: '质感材质词元',
    lens: 'Flat Lay · Pigment',
    swatch: 'linear-gradient(135deg, #1c242b 0%, #3b5563 55%, #d6c7a9 100%)',
    desc: '从原始词库提炼的高雅国风媒介词元：水墨湿笔勾线、弥散渐变与宣纸纤维肌理。',
    tags: ['宣纸肌理', '水墨晕染', '矿彩点缀', '东方美学'],
    tokens: [
      'clean top-down flat lay grid composition',
      'serene overcast skylight with gentle ambient shadows',
      'xuan paper fiber texture with subtle ink-wash gradient',
      'restrained desaturated editorial palette',
    ],
    prompt:
      'Traditional Chinese ink-wash study on raw fibrous Xuan paper, crisp wet-brush calligraphy lines blended with mineral azurite blue and muted gold leaf flecks, soft diffused gradient bleed, tactile matte paper grain, high-resolution archival scan --ar 4:5',
  },
  {
    id: 'p-12',
    title: '高定提花云锦与欧根纱 · 织物微观',
    category: '质感材质词元',
    lens: '100mm Macro · Textile',
    swatch: 'linear-gradient(135deg, #1f2430 0%, #4b5563 50%, #cbd5e1 100%)',
    desc: '剥离人物主体，纯化出提花暗纹、丝绸垂坠与欧根纱半透光泽的材质参考组合。',
    tags: ['提花云锦', '织物微距', '丝绸光泽', 'CMF参考'],
    tokens: [
      'clean top-down flat lay grid composition',
      'soft diffused key light with crisp rim light',
      '100mm macro lens capturing micro-surface craftsmanship',
      'jacquard silk brocade fine woven textile detail',
    ],
    prompt:
      'Macro CMF material swatch study featuring layered translucent organza over intricate celadon-blue jacquard silk brocade with fine metallic thread embroidery, gentle directional side light revealing weave depth, 100mm macro lens, museum textile archive photography --ar 1:1',
  },
];

const state = {
  activeCategory: '全部',
  searchQuery: '',
  selectedTokens: new Set([
    'minimalist smart hardware product floating on clean studio plinth',
    'soft diffused key light with crisp rim light',
    '100mm macro lens capturing micro-surface craftsmanship',
    'frosted matte translucent glass with soft refraction',
    'Octane Render physically based studio shaders, 8K',
  ]),
  aspectRatio: '--ar 16:9',
  customEdited: false,
};

const els = {
  totalCount: document.getElementById('totalCount'),
  visibleCount: document.getElementById('visibleCount'),
  catalogTotal: document.getElementById('catalogTotal'),
  searchInput: document.getElementById('searchInput'),
  clearSearchBtn: document.getElementById('clearSearchBtn'),
  quickTags: document.getElementById('quickTags'),
  tokenGroups: document.getElementById('tokenGroups'),
  selectedTokenCount: document.getElementById('selectedTokenCount'),
  builtPromptBox: document.getElementById('builtPromptBox'),
  randomComboBtn: document.getElementById('randomComboBtn'),
  resetBuilderBtn: document.getElementById('resetBuilderBtn'),
  copyBuiltBtn: document.getElementById('copyBuiltBtn'),
  categoryTabs: document.getElementById('categoryTabs'),
  promptGrid: document.getElementById('promptGrid'),
  emptyState: document.getElementById('emptyState'),
  resetAllFiltersBtn: document.getElementById('resetAllFiltersBtn'),
  toast: document.getElementById('toast'),
};

let toastTimer = null;

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.classList.remove('show');
  }, 2200);
}

async function copyText(text, label = '已复制到剪贴板') {
  const clean = text.trim();
  if (!clean) {
    showToast('当前内容为空，请先选择词元');
    return;
  }
  try {
    await navigator.clipboard.writeText(clean);
    showToast(label);
  } catch {
    const temp = document.createElement('textarea');
    temp.value = clean;
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    temp.remove();
    showToast(label);
  }
}

function buildPromptText() {
  const parts = Array.from(state.selectedTokens);
  if (parts.length === 0) {
    return `clean editorial design visual, ultra-detailed ${state.aspectRatio}`;
  }
  return `${parts.join(', ')} ${state.aspectRatio}`;
}

function renderTokenGroups() {
  els.tokenGroups.innerHTML = '';
  TOKEN_GROUPS.forEach((group) => {
    const box = document.createElement('div');
    box.className = 'token-group';

    const title = document.createElement('div');
    title.className = 'token-group-title';
    title.textContent = group.title;
    box.appendChild(title);

    const list = document.createElement('div');
    list.className = 'token-list';

    group.tokens.forEach((token) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'token-chip' + (state.selectedTokens.has(token.value) ? ' active' : '');
      btn.textContent = token.label;
      btn.title = token.value;
      btn.addEventListener('click', () => {
        if (state.selectedTokens.has(token.value)) {
          state.selectedTokens.delete(token.value);
        } else {
          state.selectedTokens.add(token.value);
        }
        state.customEdited = false;
        syncWorkbench();
      });
      list.appendChild(btn);
    });

    box.appendChild(list);
    els.tokenGroups.appendChild(box);
  });
}

function syncWorkbench() {
  renderTokenGroups();
  els.selectedTokenCount.textContent = String(state.selectedTokens.size);
  if (!state.customEdited) {
    els.builtPromptBox.value = buildPromptText();
  }
  document.querySelectorAll('.ratio-chip').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.ratio === state.aspectRatio);
  });
}

function renderCategoryTabs() {
  els.categoryTabs.innerHTML = '';
  CATEGORIES.forEach((cat) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.role = 'tab';
    btn.className = 'cat-tab' + (state.activeCategory === cat ? ' active' : '');
    btn.textContent = cat;
    btn.setAttribute('aria-selected', state.activeCategory === cat ? 'true' : 'false');
    btn.addEventListener('click', () => {
      state.activeCategory = cat;
      renderCategoryTabs();
      renderCards();
    });
    els.categoryTabs.appendChild(btn);
  });
}

function getFilteredCards() {
  const q = state.searchQuery.trim().toLowerCase();
  return PROMPT_CARDS.filter((card) => {
    const matchCat = state.activeCategory === '全部' || card.category === state.activeCategory;
    if (!matchCat) return false;
    if (!q) return true;
    const haystack = [
      card.title,
      card.category,
      card.lens,
      card.desc,
      card.prompt,
      ...card.tags,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

function renderCards() {
  const filtered = getFilteredCards();
  els.visibleCount.textContent = String(filtered.length);
  els.catalogTotal.textContent = String(PROMPT_CARDS.length);
  els.totalCount.textContent = String(PROMPT_CARDS.length);

  els.promptGrid.innerHTML = '';
  if (filtered.length === 0) {
    els.emptyState.classList.remove('hidden');
    return;
  }
  els.emptyState.classList.add('hidden');

  filtered.forEach((card) => {
    const article = document.createElement('article');
    article.className = 'prompt-card';

    const swatch = document.createElement('div');
    swatch.className = 'card-swatch';
    swatch.style.background = card.swatch;
    swatch.innerHTML = `<span class="swatch-cat">${card.category}</span><span class="swatch-lens">${card.lens}</span>`;

    const title = document.createElement('h3');
    title.className = 'card-title';
    title.textContent = card.title;

    const desc = document.createElement('p');
    desc.className = 'card-desc';
    desc.textContent = card.desc;

    const preview = document.createElement('div');
    preview.className = 'card-prompt-preview';
    preview.textContent = card.prompt;

    const tags = document.createElement('div');
    tags.className = 'card-tags';
    card.tags.forEach((t) => {
      const span = document.createElement('span');
      span.className = 'card-tag';
      span.textContent = `# ${t}`;
      tags.appendChild(span);
    });

    const actions = document.createElement('div');
    actions.className = 'card-actions';

    const loadBtn = document.createElement('button');
    loadBtn.type = 'button';
    loadBtn.className = 'btn btn-ghost';
    loadBtn.textContent = '载入拼装台';
    loadBtn.addEventListener('click', () => {
      state.selectedTokens = new Set(card.tokens);
      state.customEdited = true;
      els.builtPromptBox.value = card.prompt;
      syncWorkbench();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showToast(`已载入「${card.title}」到拼装台`);
    });

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'btn btn-primary';
    copyBtn.textContent = '复制 Prompt';
    copyBtn.addEventListener('click', () => {
      copyText(card.prompt, `已复制「${card.title}」Prompt`);
    });

    actions.append(loadBtn, copyBtn);
    article.append(swatch, title, desc, preview, tags, actions);
    els.promptGrid.appendChild(article);
  });
}

function bindEvents() {
  els.searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    els.clearSearchBtn.classList.toggle('hidden', state.searchQuery.length === 0);
    renderCards();
  });

  els.clearSearchBtn.addEventListener('click', () => {
    state.searchQuery = '';
    els.searchInput.value = '';
    els.clearSearchBtn.classList.add('hidden');
    renderCards();
  });

  els.quickTags.addEventListener('click', (e) => {
    const btn = e.target.closest('.quick-tag');
    if (!btn) return;
    const q = btn.dataset.query || '';
    state.searchQuery = q;
    els.searchInput.value = q;
    els.clearSearchBtn.classList.toggle('hidden', q.length === 0);
    renderCards();
  });

  document.querySelectorAll('.ratio-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.aspectRatio = btn.dataset.ratio || '--ar 16:9';
      state.customEdited = false;
      syncWorkbench();
    });
  });

  els.builtPromptBox.addEventListener('input', () => {
    state.customEdited = true;
  });

  els.randomComboBtn.addEventListener('click', () => {
    const next = new Set();
    TOKEN_GROUPS.forEach((group) => {
      const pick = group.tokens[Math.floor(Math.random() * group.tokens.length)];
      if (pick) next.add(pick.value);
    });
    state.selectedTokens = next;
    state.customEdited = false;
    syncWorkbench();
    showToast('已随机抽取一组跨维度灵感词元');
  });

  els.resetBuilderBtn.addEventListener('click', () => {
    state.selectedTokens.clear();
    state.customEdited = false;
    syncWorkbench();
    showToast('已清空已选词元');
  });

  els.copyBuiltBtn.addEventListener('click', () => {
    copyText(els.builtPromptBox.value, '已复制组合 Prompt 到剪贴板');
  });

  els.resetAllFiltersBtn.addEventListener('click', () => {
    state.activeCategory = '全部';
    state.searchQuery = '';
    els.searchInput.value = '';
    els.clearSearchBtn.classList.add('hidden');
    renderCategoryTabs();
    renderCards();
  });
}

function init() {
  syncWorkbench();
  renderCategoryTabs();
  renderCards();
  bindEvents();
}

init();
