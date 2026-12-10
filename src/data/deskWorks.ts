/**
 * ============================================================================
 * 🎒 你的 5 个独立作品网站 & 个人自我介绍配置清单（唯一需要改的文件！）
 * ============================================================================
 *
 * 使用说明（超级简单，3 步搞定）：
 * 1. 把下面每个作品里的 `url: ''` 改成你对应的网站地址，例如：
 *    - 已经部署上线：url: 'https://your-pickleball-game.vercel.app'
 *    - 正在电脑本地跑：url: 'http://localhost:3001'
 *    - 打包放进了 public/sites/ 文件夹：url: './sites/pickleball/index.html'
 * 2. 保存本文件后，刷新网页，点击书桌上对应的物品就会直接跳转打开那个独立网站！
 * 3. 在下方 CREATOR_PROFILE 里可以随时修改主角转过身后的自我介绍台词与联系方式。
 */

export type WorkId =
  | 'pickleball'
  | 'smart-remote'
  | 'electronic-flower'
  | 'digital-twin'
  | 'ai-prompts';

/**
 * 作品打开方式：
 * - 'external': 单独新窗口跳转到独立网站（适用于体积最大的 3D 匹克球游戏）
 * - 'in-site':  直接在主站内切换到全屏作品浏览页（带顶部一键返回像素书桌与作品切换栏）
 */
export type WorkOpenMode = 'external' | 'in-site';

export interface DeskWorkItem {
  /** 内部唯一标识（请勿修改） */
  id: WorkId;
  /** 作品正式标题 */
  title: string;
  /** 底部快捷栏短名称 */
  shortLabel: string;
  /** 对应书桌/墙面上的像素物品名 */
  objectName: string;
  /** 作品类型标签 */
  category: string;
  /** 悬停气泡展示的一句话简介 */
  tagline: string;
  /** 作品亮点（未配置链接时在弹窗里展示给面试官） */
  highlights: string[];
  /** 点击后的打开方式：独立新窗口跳转 或 主站内全屏浏览页 */
  openMode: WorkOpenMode;
  /**
   * 作品网页地址：
   * - 留空 '' 时：点击物品会弹出像素风作品简介与「临时链接试跳框」
   * - 填写后：按 openMode 自动在主站内打开浏览页或单独跳转独立网站
   */
  url: string;
  /** 推荐放入本地静态网站的参考路径提示 */
  suggestedLocalPath: string;
  /** 卡片主题点缀色 */
  accentColor: string;
}

export const DESK_WORKS: DeskWorkItem[] = [
  {
    id: 'pickleball',
    title: '匹克球网页游戏',
    shortLabel: '匹克球',
    objectName: '书桌像素电脑',
    category: 'PLAYABLE WEB GAME',
    tagline: '打开电脑马上开打！轻量爽快的网页端匹克球竞技交互游戏',
    highlights: [
      '实时球路物理反弹与击球手感反馈',
      '清爽明快的独立游戏视觉界面与计分系统',
      '浏览器即开即玩，无需安装客户端',
    ],
    openMode: 'external',
    url: './sites/pickleball/index.html',
    suggestedLocalPath: './sites/pickleball/index.html',
    accentColor: '#38B2AC',
  },
  {
    id: 'smart-remote',
    title: '智能遥控器交互设计',
    shortLabel: '遥控器',
    objectName: '桌上智能遥控器',
    category: 'INDUSTRIAL & UI DESIGN',
    tagline: '工业产品造型与交互界面结合的智能遥控器体验站',
    highlights: [
      '从工业实体按键布局出发重构数字交互逻辑',
      '直觉化的状态灯效与反馈细节设计',
      '兼顾实体握持人体工学与多设备操控流程',
    ],
    openMode: 'in-site',
    url: './sites/smart-remote/index.html',
    suggestedLocalPath: './sites/smart-remote/index.html',
    accentColor: '#FF6B35',
  },
  {
    id: 'electronic-flower',
    title: '电子花互动装置',
    shortLabel: '电子花',
    objectName: '发光电子花盆栽',
    category: 'INTERACTIVE ART & HARDWARE',
    tagline: '会呼吸、会回应触碰的情感化数字电子花朵',
    highlights: [
      '将温润自然植物形态与柔和光电交互融为一体',
      '富有生命感的律动光效与情绪陪伴表达',
      '探索工业设计与创意编程结合的实验作品',
    ],
    openMode: 'in-site',
    url: './sites/electronic-flower/index.html',
    suggestedLocalPath: './sites/electronic-flower/index.html',
    accentColor: '#F472B6',
  },
  {
    id: 'digital-twin',
    title: '数字孪生学习空间',
    shortLabel: '学校地图',
    objectName: '墙上像素学校地图',
    category: 'DIGITAL TWIN & EDTECH',
    tagline: '把真实校园空间搬进浏览器，沉浸式数字孪生探索与学习',
    highlights: [
      '基于真实校园地图构建的数字化空间信息映射',
      '将枯燥知识点转化为可视、可漫游的互动场景',
      '面向未来空间计算与教育场景的交互原型验证',
    ],
    openMode: 'in-site',
    url: './sites/digital-twin/index.html',
    suggestedLocalPath: './sites/digital-twin/index.html',
    accentColor: '#3B82F6',
  },
  {
    id: 'ai-prompts',
    title: 'AI 生图提示词集',
    shortLabel: 'AI相框',
    objectName: '桌上像素相框',
    category: 'AIGC WORKFLOW & GALLERY',
    tagline: '经过实战打磨的 AI 视觉生成提示词库与风格控制手册',
    highlights: [
      '面向工业设计与概念视觉的高可控 Prompt 结构化模板',
      '包含材质、光影、构图与镜头语言的系统化拆解',
      '支持快速检索与复制，让 AIGC 稳定服务真实设计落地',
    ],
    openMode: 'in-site',
    url: './sites/ai-prompts/index.html',
    suggestedLocalPath: './sites/ai-prompts/index.html',
    accentColor: '#F59E0B',
  },
];

export interface CreatorProfile {
  name: string;
  englishName: string;
  roleBadge: string;
  portraitSrc: string;
  /** 点击主角转身挥手后，RPG 对话框逐页展示的自我介绍台词 */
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
  roleBadge: '工业设计 × 交互产品 × AI 创意开发',
  portraitSrc: './assets/creator-portrait.jpg',
  dialoguePages: [
    {
      speakerMood: '挥手打招呼中 👋',
      text: '嗨，你好！欢迎来到我的像素书桌！我是彭克琪（Keqi），一名喜欢把「工业设计思维」和「网页交互开发」玩在一起的跨界创作者。',
    },
    {
      speakerMood: '热情介绍中 ✨',
      text: '你面前这张书桌和墙上摆着我亲手做的 5 个网页作品：电脑里是匹克球游戏，桌上有智能遥控器、电子花和 AI 生图提示词相框，墙上是校园数字孪生学习地图！',
    },
    {
      speakerMood: '期待交流 💬',
      text: '点击桌上的像素电脑会单独打开 3D 匹克球游戏网站畅玩；点击遥控器、电子花、墙上学校地图或相框，则直接在主站切换到对应浏览页，随时一键返回书桌！点右上角小窗还能切昼夜光线哦～',
    },
  ],
  skills: ['工业产品设计', '交互原型', '网页游戏开发', '数字孪生', 'AIGC 视觉工作流'],
  contactHint: '欢迎通过作品集页脚或简历内的邮箱与微信联系交流，期待与您探讨工业设计、前端交互与 AIGC 创意落地。',
};
