import { useCallback, useEffect, useMemo, useState } from 'react';
import { CREATOR_PROFILE, DESK_WORKS, type DeskWorkItem, type WorkId } from './data/deskWorks';
import {
  clearCustomWorkUrl,
  loadCustomUrlMap,
  resolveEffectiveWorkUrl,
  saveCustomWorkUrl,
} from './core/linkManager';
import { formatInSiteWorkHash, parseInSiteWorkHash } from './core/inSiteRoute';
import {
  advanceDialoguePage,
  createInitialCharacterState,
  dismissCharacterGreeting,
  tickCharacterState,
  toggleCharacterGreeting,
} from './core/characterState';
import { pixelAudio } from './core/pixelAudio';
import { getNextTimeMode, ROOM_PALETTES, type RoomTimeMode } from './pixel/palette';
import type { SceneTargetId } from './pixel/hitTest';
import { PixelDeskStage } from './components/PixelDeskStage';
import { WorkPortalModal } from './components/WorkPortalModal';
import { InSiteWorkBrowser } from './components/InSiteWorkBrowser';

export function App() {
  const [timeMode, setTimeMode] = useState<RoomTimeMode>('morning');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [hoveredTarget, setHoveredTarget] = useState<SceneTargetId | null>(null);
  const [character, setCharacter] = useState(createInitialCharacterState);
  const [customUrls, setCustomUrls] = useState<Partial<Record<WorkId, string>>>(() =>
    loadCustomUrlMap()
  );
  const [activeInSiteWorkId, setActiveInSiteWorkId] = useState<WorkId | null>(() =>
    typeof window !== 'undefined' ? parseInSiteWorkHash(window.location.hash) : null
  );
  const [portalWork, setPortalWork] = useState<DeskWorkItem | null>(null);
  const [linksManagerOpen, setLinksManagerOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const effectiveUrls = useMemo(() => {
    const result: Partial<Record<WorkId, string | null>> = {};
    for (const work of DESK_WORKS) {
      result[work.id] = resolveEffectiveWorkUrl(work, customUrls);
    }
    return result;
  }, [customUrls]);

  // 同步浏览器前进/后退按钮与地址栏 #/work/<id> 路由
  useEffect(() => {
    const syncFromHash = () => {
      setActiveInSiteWorkId(parseInSiteWorkHash(window.location.hash));
    };
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, []);

  // 推进主角转身过渡帧状态机（仅在转身过渡态时开启轻量 rAF）
  useEffect(() => {
    if (character.phase !== 'turning-to-front' && character.phase !== 'turning-to-back') {
      return;
    }
    let rafId = 0;
    let lastMs = performance.now();
    const step = (nowMs: number) => {
      const dt = Math.min(60, nowMs - lastMs);
      lastMs = nowMs;
      setCharacter((prev) => tickCharacterState(prev, dt));
      rafId = window.requestAnimationFrame(step);
    };
    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [character.phase]);

  // Toast 自动消隐
  useEffect(() => {
    if (!toastMsg) return;
    const timer = window.setTimeout(() => setToastMsg(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMsg]);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
  }, []);

  /** 单独新窗口跳转到独立网站（默认用于体积最大的 3D 匹克球游戏，也供站内浏览页右上角「新窗口全屏」调用） */
  const handleOpenExternalUrl = useCallback(
    (work: DeskWorkItem, url: string) => {
      pixelAudio.playLaunchPortal();
      showToast(`正在打开独立网站：${work.title} ↗`);
      window.open(url, '_blank', 'noopener,noreferrer');
    },
    [showToast]
  );

  /** 直接在主站内切换到全屏作品浏览页（不跳出主站，支持浏览器后退键返回书桌） */
  const handleEnterInSiteWork = useCallback((work: DeskWorkItem) => {
    pixelAudio.playLaunchPortal();
    setPortalWork(null);
    setLinksManagerOpen(false);
    setHoveredTarget(null);
    const nextHash = formatInSiteWorkHash(work.id);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    setActiveInSiteWorkId(work.id);
  }, []);

  /** 从站内作品浏览页一键返回像素书桌 */
  const handleBackToDesk = useCallback(() => {
    pixelAudio.playCreatorReturn();
    if (window.location.hash.startsWith('#/work/')) {
      window.history.pushState(
        null,
        '',
        `${window.location.pathname}${window.location.search}`
      );
    }
    setActiveInSiteWorkId(null);
  }, []);

  /** 根据作品的 openMode 自动分流：匹克球独立跳转 vs 其余 4 项站内浏览 */
  const handleActivateWork = useCallback(
    (work: DeskWorkItem, url: string) => {
      if (work.openMode === 'external') {
        handleOpenExternalUrl(work, url);
      } else {
        handleEnterInSiteWork(work);
      }
    },
    [handleEnterInSiteWork, handleOpenExternalUrl]
  );

  const handleHoverChange = useCallback((next: SceneTargetId | null) => {
    setHoveredTarget(next);
    if (next) {
      pixelAudio.playHoverTick();
    }
  }, []);

  const handleSelectTarget = useCallback(
    (target: SceneTargetId) => {
      if (target === 'creator') {
        setPortalWork(null);
        setLinksManagerOpen(false);
        setCharacter((prev) => {
          const next = toggleCharacterGreeting(prev);
          if (next.phase === 'turning-to-front') {
            pixelAudio.playCreatorGreet();
          } else {
            pixelAudio.playCreatorReturn();
          }
          return next;
        });
        return;
      }

      if (target === 'window') {
        pixelAudio.playTimeSwitch();
        setTimeMode((prev) => {
          const next = getNextTimeMode(prev);
          showToast(`房间氛围切换为：${ROOM_PALETTES[next].emoji} ${ROOM_PALETTES[next].label}`);
          return next;
        });
        return;
      }

      const work = DESK_WORKS.find((w) => w.id === target);
      if (!work) return;
      const url = effectiveUrls[work.id];
      if (url) {
        handleActivateWork(work, url);
      } else {
        pixelAudio.playLaunchPortal();
        setCharacter((prev) => dismissCharacterGreeting(prev));
        setLinksManagerOpen(false);
        setPortalWork(work);
      }
    },
    [effectiveUrls, handleActivateWork, showToast]
  );

  const handleSaveCustomUrl = useCallback((id: WorkId, rawUrl: string): boolean => {
    const res = saveCustomWorkUrl(id, rawUrl);
    if (res.ok && res.url) {
      setCustomUrls((prev) => ({ ...prev, [id]: res.url as string }));
      return true;
    }
    return false;
  }, []);

  const handleClearCustomUrl = useCallback((id: WorkId) => {
    clearCustomWorkUrl(id);
    setCustomUrls((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }, []);

  const activeInSiteWork = useMemo(
    () =>
      activeInSiteWorkId
        ? DESK_WORKS.find((w) => w.id === activeInSiteWorkId && w.openMode === 'in-site') ?? null
        : null,
    [activeInSiteWorkId]
  );
  const activeInSiteUrl = activeInSiteWork ? effectiveUrls[activeInSiteWork.id] : null;

  const palette = ROOM_PALETTES[timeMode];

  return (
    <div className="pixel-app-shell" style={{ backgroundColor: palette.pageBg }}>
      {/* 顶部极简像素工具条 */}
      <header className="desk-topbar" aria-label="顶部工具条">
        <div className="desk-brand-group">
          <div className="pixel-badge-brand">
            <span className="brand-dot-led" aria-hidden="true" />
            <span>KEQI&apos;S PIXEL DESK</span>
          </div>
          <div className="desk-subtitle-pill">
            点击电脑单独打开 3D 匹克球网站 · 点击其余物品在站内浏览 · 点击背坐主角打招呼
          </div>
        </div>

        <div className="desk-topbar-actions">
          <button
            type="button"
            className="pixel-btn"
            data-testid="btn-time-toggle"
            onClick={() => handleSelectTarget('window')}
          >
            <span>{palette.emoji}</span>
            <span>{palette.label}</span>
          </button>

          <button
            type="button"
            className="pixel-btn"
            data-testid="btn-sound-toggle"
            aria-pressed={soundEnabled}
            onClick={() => {
              const next = !soundEnabled;
              setSoundEnabled(next);
              pixelAudio.setEnabled(next);
            }}
          >
            {soundEnabled ? '🔊 8-BIT 音效' : '🔇 静音'}
          </button>

          <button
            type="button"
            className="pixel-btn pixel-btn--mint"
            data-testid="btn-links-manager"
            onClick={() => {
              setPortalWork(null);
              setLinksManagerOpen(true);
            }}
          >
            ⚙ 网址配置
          </button>
        </div>
      </header>

      {/* 核心 320×180 清新像素游戏互动书桌舞台（站内浏览页激活时暂停后台绘制省电省显存） */}
      <PixelDeskStage
        paused={Boolean(activeInSiteWork && activeInSiteUrl)}
        timeMode={timeMode}
        characterPhase={character.phase}
        dialogueIndex={character.dialogueIndex}
        hoveredTarget={hoveredTarget}
        configuredUrls={effectiveUrls}
        onHoverTargetChange={handleHoverChange}
        onSelectTarget={handleSelectTarget}
        onNextDialogue={() => {
          pixelAudio.playDialogueNext();
          setCharacter((prev) =>
            advanceDialoguePage(prev, CREATOR_PROFILE.dialoguePages.length)
          );
        }}
        onDismissDialogue={() => {
          pixelAudio.playCreatorReturn();
          setCharacter((prev) => dismissCharacterGreeting(prev));
        }}
      />

      {/* 底部 6 项像素快捷索引条（↗ 表示单独跳转独立游戏站，→ 表示站内浏览页） */}
      <nav className="desk-bottom-dock" aria-label="书桌作品快捷导航">
        {DESK_WORKS.map((work) => {
          const hasUrl = Boolean(effectiveUrls[work.id]);
          const arrowSymbol = !hasUrl ? '·' : work.openMode === 'external' ? '↗' : '→';
          return (
            <button
              key={work.id}
              type="button"
              data-testid={`dock-${work.id}`}
              className={`dock-item-btn ${hoveredTarget === work.id ? 'is-highlighted' : ''}`}
              onMouseEnter={() => handleHoverChange(work.id)}
              onMouseLeave={() => setHoveredTarget(null)}
              onClick={() => handleSelectTarget(work.id)}
            >
              <span
                className="dock-item-dot"
                style={{ backgroundColor: work.accentColor }}
                aria-hidden="true"
              />
              <span>{work.shortLabel}</span>
              <span className="dock-item-status">{arrowSymbol}</span>
            </button>
          );
        })}

        <button
          type="button"
          data-testid="dock-creator"
          className={`dock-item-btn ${
            hoveredTarget === 'creator' || character.phase === 'greeting-front'
              ? 'is-highlighted'
              : ''
          }`}
          onMouseEnter={() => handleHoverChange('creator')}
          onMouseLeave={() => setHoveredTarget(null)}
          onClick={() => handleSelectTarget('creator')}
        >
          <span className="dock-item-dot" style={{ backgroundColor: '#DF3B36' }} aria-hidden="true" />
          <span>{character.phase === 'greeting-front' ? '挥手中 👋' : '打招呼'}</span>
        </button>
      </nav>

      {/* 站内全屏作品浏览页（遥控器、电子花、学校地图、AI相框） */}
      {activeInSiteWork && activeInSiteUrl && (
        <InSiteWorkBrowser
          work={activeInSiteWork}
          url={activeInSiteUrl}
          effectiveUrls={effectiveUrls}
          onBackToDesk={handleBackToDesk}
          onSwitchWork={handleEnterInSiteWork}
          onOpenExternal={handleOpenExternalUrl}
        />
      )}

      {/* 作品独立网站传送门卡 / 5 网址总览管理弹窗 */}
      <WorkPortalModal
        activeWork={portalWork}
        managerOpen={linksManagerOpen}
        effectiveUrls={effectiveUrls}
        onSaveUrl={handleSaveCustomUrl}
        onClearUrl={handleClearCustomUrl}
        onLaunchUrl={handleActivateWork}
        onClose={() => {
          setPortalWork(null);
          setLinksManagerOpen(false);
        }}
      />

      {toastMsg && (
        <div className="pixel-toast" role="status" aria-live="polite" data-testid="pixel-toast">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
