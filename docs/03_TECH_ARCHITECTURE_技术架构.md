# 03 — 技术架构说明：Keqi's Pixel Desk

## 1. 模块分层
- **`src/data/deskWorks.ts`**：单一数据真相源，集中管理 5 个作品的标题、简介、链接与主角自我介绍文案。
- **`src/core/`**（纯 TypeScript，100% 可单测）：
  - `linkManager.ts`：URL 安全协议校验（放行 `http:` / `https:` / `./` / `/`，拦截 `javascript:` 与 `data:`）、自定义测试链接持久化（`localStorage`）。
  - `characterState.ts`：主角 4 态动画状态机（`idle-back`、`turning-to-front`、`greeting-front`、`turning-to-back`）。
  - `pixelAudio.ts`：零外部资产 Web Audio 8-bit 复古合成音效引擎。
- **`src/pixel/`**（`320 × 180` 实时像素引擎）：
  - `palette.ts`：清晨/黄昏/夜晚三套像素色板。
  - `hitTest.ts`：7 大热区坐标定义、客户端像素到逻辑像素坐标换算、前景优先命中判定。
  - `pixelUtils.ts`：整数像素绘制原语与离屏精灵 `1px` 纯白发光轮廓自动生成算法（`blitSpriteWithOutline`）。
  - `drawRoom.ts`：房间背景、飘云像素窗、光影层、原木大书桌与暖光台灯/马克杯。
  - `drawItems.ts`：5 件作品离屏精细像素精灵与专属微动画。
  - `drawCharacter.ts`：背坐/转身/正面挥手像素创作者精灵绘制。
- **`src/components/`**（React UI 壳层）：
  - `PixelDeskStage.tsx`：全视口自适应 `16:9` 像素舞台、指针交互与跳转调度。
  - `HoverBubble.tsx`：像素风悬停对话气泡（自动防视口越界）。
  - `CreatorDialog.tsx`：经典 RPG 打字机自我介绍对话框（内置像素头像展示）。
  - `WorkPortalModal.tsx`：作品待接入预览卡与即时测试链接管理器。
  - `DeskHudOverlay.tsx`：极简顶部像素工具条与底部 6 项双向联动探索栏。
