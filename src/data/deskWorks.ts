/**
 * ============================================================================
 * 🎒 你的 5 个真实作品 & 个人自我介绍配置清单（唯一需要改的文件！）
 * ============================================================================
 */

export type WorkId =
  | 'pickleball'
  | 'smart-remote'
  | 'electronic-flower'
  | 'digital-twin'
  | 'ai-prompts';

/**
 * 作品打开方式：
 * - 'in-site':  直接在主站内切换到全屏沉浸浏览页（自动暂停底层 3D 书桌释放显卡、支持一键返回书桌与一键全屏）
 * - 'external': 单独新窗口跳转到独立网站
 */
export type WorkOpenMode = 'in-site' | 'external';

export interface DeskWorkItem {
  id: WorkId;
  title: string;
  shortLabel: string;
  objectName: string;
  category: string;
  tagline: string;
  highlights: string[];
  openMode: WorkOpenMode;
  url: string;
  suggestedLocalPath: string;
  accentColor: string;
}

export const DESK_WORKS: DeskWorkItem[] = [
  {
    id: 'pickleball',
    title: '破界匹克球 · PADDLE SHIFT 3D',
    shortLabel: '破界匹克球',
    objectName: '书桌 3D 超宽显示器',
    category: '3D SPORTS WEB GAME',
    tagline: '1:1 标准米制赛场与 1/120s 确定性物理内核的 3D 潮玩机甲匹克球竞技游戏',
    highlights: [
      '重力、空气阻力、马格努斯自旋与连续扫掠 CCD 真实物理球路',
      '四台原创零撞色悬浮机甲与专属科技球拍、炽阳红土大满贯馆',
      '内置大师杯巡回赛、试炼塔与实时物理轨迹调试实验室',
    ],
    openMode: 'in-site',
    url: './sites/pickleball/index.html',
    suggestedLocalPath: './sites/pickleball/index.html',
    accentColor: '#14B8A6',
  },
  {
    id: 'smart-remote',
    title: 'REMOD V5.0 · 模块化智能遥控器',
    shortLabel: 'REMOD 遥控器',
    objectName: '立式 NFC 充电座与遥控器',
    category: 'INDUSTRIAL & INTERACTION DESIGN',
    tagline: '一台为家庭共享而生的模块化遥控器：磁吸换模块、进房落座即变场景',
    highlights: [
      '0.10mm 齐缝磁吸模块定制台（自由拼装 1×1 旋钮、2×1 长滑块与 2×2 大键）',
      '客厅/卧室/厨房 NFC 场景底座识别，顶部模块图标与隐藏显示带瞬时同步',
      '45° 三档侧滑键物理拆装交互与内部双分体锁舌结构可视化',
    ],
    openMode: 'in-site',
    url: './sites/smart-remote/index.html',
    suggestedLocalPath: './sites/smart-remote/index.html',
    accentColor: '#6E9A86',
  },
  {
    id: 'electronic-flower',
    title: 'E-FLOWER 息生 · 俯岚',
    shortLabel: '息生电子花',
    objectName: '黑陶茶席与冰川蓝绿绒蒿',
    category: 'BIONIC COMPANION & HARDWARE',
    tagline: '取喜马拉雅冰川蓝大花绿绒蒿微俯之姿，与智能穿戴及东方茶席联动的情感化仿生器物',
    highlights: [
      '同机位哈苏级光学交叉叠化呈现睡眠深垂、缺水垂瓣、抚叶金脉与睡前合苞六态',
      '双腔黑陶椭圆底座：左腔流石 Mag-Root 磁吸换株，右腔古铜茶席落盏复位',
      '正交多通道并发叠加定理与 2400K 群蕊心率呼吸微光',
    ],
    openMode: 'in-site',
    url: './sites/electronic-flower/index.html',
    suggestedLocalPath: './sites/electronic-flower/index.html',
    accentColor: '#4B8BE6',
  },
  {
    id: 'digital-twin',
    title: '网上天商 · 天津商业大学 3D 校园地图',
    shortLabel: '天商 3D 地图',
    objectName: '墙面 3D 立体沙盘校图',
    category: '3D DIGITAL TWIN & OPEN WORLD',
    tagline: '1,400 亩 1:1 米制实景尺度、104+ 栋建筑与五大水系的 3D 动态校园漫游导览系统',
    highlights: [
      '完整还原北湖/南湖双子湖、青年湖、91 号新图书馆与全校官方编号建筑群',
      '支持 WASD 角色漫游、骑乘校园小电驴、高空鸟瞰沙盘与全校电子总导图',
      '24 小时实时天光云影与晴雨瑞雪天气模拟（仅 0.78MB 纯程序化极速加载）',
    ],
    openMode: 'in-site',
    url: './sites/digital-twin/index.html',
    suggestedLocalPath: './sites/digital-twin/index.html',
    accentColor: '#3B82F6',
  },
  {
    id: 'ai-prompts',
    title: '白屿收藏馆 · ISLE BLANC',
    shortLabel: '白屿收藏馆',
    objectName: '鎏金古典艺术画框',
    category: 'AIGC ART ARCHIVE & PROMPTS',
    tagline: '置身手绘古典艺术壁画展厅的私人视觉收藏馆：五大展厅 30 件原创 AI 藏品与二创指南',
    highlights: [
      '收录五大主题展厅共 30 件高概念原创 AI 视觉艺术藏品',
      '内置三套可切换古典手绘艺术壁画展墙与离线合成展厅环境配乐',
      '每件藏品均配备完整结构化提示词拆解与一键复制交互式二创指南',
    ],
    openMode: 'in-site',
    url: './sites/ai-prompts/index.html',
    suggestedLocalPath: './sites/ai-prompts/index.html',
    accentColor: '#B58448',
  },
];

export interface CreatorProfile {
  name: string;
  englishName: string;
  roleBadge: string;
  portraitSrc: string;
  dialoguePages: {
    speakerMood: string;
    text: string;
  }[];
  skills: string[];
  contactHint: string;
}

export const CREATOR_PROFILE: CreatorProfile = {
  name: '彭克琪',
  englishName: 'KEQI',
  roleBadge: '工业设计 × 3D 交互开发 × AIGC 视觉创作',
  portraitSrc: './assets/creator-portrait.jpg',
  dialoguePages: [
    {
      speakerMood: '转身挥手打招呼 👋',
      text: '嗨，你好！欢迎来到我的 3D 创意书桌！我是彭克琪（Keqi），一名专注于把「工业产品设计」「实时 3D 网页交互」与「AI 视觉工作流」融为一体的创作者。',
    },
    {
      speakerMood: '介绍桌上 5 件作品 ✨',
      text: '你可以按住鼠标在书桌正面四周自由旋转视角！电脑里是《破界匹克球 3D》，桌上摆着《REMOD V5.0 模块化遥控器》《息生·冰川蓝绿绒蒿》和《白屿收藏馆》画框，墙上是《天津商业大学 3D 校园沙盘》。',
    },
    {
      speakerMood: '零卡顿沉浸体验 💬',
      text: '直接点击任意 3D 物品，就能在站内无遮挡全屏试玩对应作品（底层 3D 书桌会自动休眠让出全部显卡性能，丝滑不卡顿），随时一键返回书桌。点右侧窗户还能切换清晨、黄昏和星空台灯氛围！',
    },
  ],
  skills: ['工业产品造型 & 结构', 'Three.js / Web3D 交互', '网页物理游戏开发', '校园数字孪生', 'AIGC 策展与提示词工程'],
  contactHint: '欢迎在浏览各作品后通过简历邮箱或微信与我联系交流，期待与您共创兼具工业美感与硬核交互的产品。',
};
