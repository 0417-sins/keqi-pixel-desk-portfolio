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
import { SpatialDeskStage } from './components/SpatialDeskStage';
import { CreatorDialog } from './components/CreatorDialog';
import { WorkPortalModal } from './components/WorkPortalModal';
import { InSiteWorkBrowser } from './components/InSiteWorkBrowser';
import { WorkTransitionOverlay } from './components/WorkTransitionOverlay';

export function App() {
  const [timeMode, setTimeMode] = useState<RoomTimeMode>('morning');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [hoveredTarget, setHoveredTarget] = useState<SceneTargetId | null>(null);
  const [character, setCharacter] = useState(createInitialCharacterState);
  const [orbitMoved, setOrbitMoved] = useState(false);
  const [resetOrbitNonce, setResetOrbitNonce] = useState(0);
  const [customUrls, setCustomUrls] = useState<Partial<Record<WorkId, string>>>(() =>
    loadCustomUrlMap()
  );
  const [activeInSiteWorkId, setActiveInSiteWorkId] = useState<WorkId | null>(() =>
    typeof window !== 'undefined' ? parseInSiteWorkHash(window.location.hash) : null
  );
  const [transitionWork, setTransitionWork] = useState<DeskWorkItem | null>(null);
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

  // 同步浏览器前进/后退与地址栏 #/work/<id> 路由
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

  // 推进主角 180° 转身过渡状态机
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

  const handleOpenExternalUrl = useCallback(
    (work: DeskWorkItem, url: string) => {
      pixelAudio.playLaunchPortal();
      showToast(`正在新窗口打开：${work.title} ↗`);
      window.open(url, '_blank', 'noopener,noreferrer');
    },
    [showToast]
  );

  /** 在过场动画遮罩峰值处真正切入目标站内作品页 */
  const commitInSiteNavigation = useCallback((work: DeskWorkItem) => {
    const nextHash = formatInSiteWorkHash(work.id);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    setActiveInSiteWorkId(work.id);
  }, []);

  /** 启动指定作品的专属 3D 推镜 + 16-bit 像素特效过场跳转！ */
  const handleLaunchWorkWithTransition = useCallback((work: DeskWorkItem) => {
    pixelAudio.playWorkTransition(work.id);
    setPortalWork(null);
    setLinksManagerOpen(false);
    setHoveredTarget(null);
    setCharacter((prev) => dismissCharacterGreeting(prev));
    setTransitionWork(work);
  }, []);

  const handleBackToDesk = useCallback(() => {
    pixelAudio.playCreatorReturn();
    setTransitionWork(null);
    if (window.location.hash.startsWith('#/work/')) {
      window.history.pushState(
        null,
        '',
        `${window.location.pathname}${window.location.search}`
      );
    }
    setActiveInSiteWorkId(null);
  }, []);

  const handleActivateWork = useCallback(
    (work: DeskWorkItem, url: string) => {
      if (work.openMode === 'external') {
        handleOpenExternalUrl(work, url);
      } else {
        handleLaunchWorkWithTransition(work);
      }
    },
    [handleLaunchWorkWithTransition, handleOpenExternalUrl]
  );

  const handleHoverChange = useCallback((next: SceneTargetId | null) => {
    setHoveredTarget(next);
    if (next) {
      pixelAudio.playHoverTick();
    }
  }, []);

  const handleSelectTarget = useCallback(
    (target: SceneTargetId) => {
      if (transitionWork) return;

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
          showToast(`暗黑霓虹光影已切换为：${ROOM_PALETTES[next].emoji} ${ROOM_PALETTES[next].label}`);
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
    [effectiveUrls, handleActivateWork, showToast, transitionWork]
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
    <div
      className="spatial-app-shell"
      style={{
        background: `radial-gradient(circle at 50% 45%, ${palette.pageBg} 0%, ${palette.pageBgOuter} 100%)`,
      }}
    >
      {/* 顶部暗紫霓虹街机硬朗像素 HUD 栏 */}
      <header className="desk-topbar" aria-label="顶部工具条">
        <div className="desk-brand-group">
          <div className="studio-brand-pill">
            <span className="brand-dot-led" aria-hidden="true" />
            <span>KEQI // VOXEL DESK OS</span>
          </div>
          <div className="desk-subtitle-pill">
            正面四周拖拽旋转 · 点击 3D 像素物品触发专属过场 · 点击主角转身对话
          </div>
        </div>

        <div className="desk-topbar-actions">
          {orbitMoved && (
            <button
              type="button"
              className="studio-btn"
              data-testid="btn-orbit-reset"
              onClick={() => setResetOrbitNonce((n) => n + 1)}
            >
              ↺ 复位正面视角
            </button>
          )}

          <button
            type="button"
            className="studio-btn"
            data-testid="btn-time-toggle"
            onClick={() => handleSelectTarget('window')}
          >
            <span>{palette.emoji}</span>
            <span>{palette.label}</span>
          </button>

          <button
            type="button"
            className="studio-btn"
            data-testid="btn-sound-toggle"
            aria-pressed={soundEnabled}
            onClick={() => {
              const next = !soundEnabled;
              setSoundEnabled(next);
              pixelAudio.setEnabled(next);
            }}
          >
            {soundEnabled ? '🔊 音效' : '🔇 静音'}
          </button>

          <button
            type="button"
            className="studio-btn studio-btn--mint"
            data-testid="btn-links-manager"
            onClick={() => {
              setPortalWork(null);
              setLinksManagerOpen(true);
            }}
          >
            ⚙ 链接管理
          </button>
        </div>
      </header>

      {/* 核心精细立体体素 HD-2D 暗黑霓虹书桌舞台 */}
      <SpatialDeskStage
        paused={Boolean(activeInSiteWork && activeInSiteUrl)}
        focusWorkId={transitionWork?.id ?? null}
        resetOrbitNonce={resetOrbitNonce}
        timeMode={timeMode}
        characterPhase={character.phase}
        hoveredTarget={hoveredTarget}
        configuredUrls={effectiveUrls}
        onHoverTargetChange={handleHoverChange}
        onSelectTarget={handleSelectTarget}
        onOrbitMovedChange={setOrbitMoved}
      />

      {/* 主角转身挥手弹出的暗黑街机像素 RPG 对话框（置于根层叠上下文，移动端绝不被底栏遮挡按钮！） */}
      <CreatorDialog
        visible={character.phase === 'greeting-front' && !transitionWork && !activeInSiteWork}
        pageIndex={character.dialogueIndex}
        onNext={() => {
          pixelAudio.playDialogueNext();
          setCharacter((prev) =>
            advanceDialoguePage(prev, CREATOR_PROFILE.dialoguePages.length)
          );
        }}
        onClose={() => {
          pixelAudio.playCreatorReturn();
          setCharacter((prev) => dismissCharacterGreeting(prev));
        }}
      />

      {/* 底部暗黑街机像素 RPG 快捷物品栏 */}
      <nav className="desk-bottom-dock" aria-label="书桌作品快捷导航">
        {DESK_WORKS.map((work, idx) => {
          const hasUrl = Boolean(effectiveUrls[work.id]);
          const arrowSymbol = !hasUrl ? '·' : work.openMode === 'external' ? '↗' : '▶';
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
              <span className="dock-slot-num">0{idx + 1}</span>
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
          <span className="dock-slot-num">NPC</span>
          <span className="dock-item-dot" style={{ backgroundColor: '#F43F5E' }} aria-hidden="true" />
          <span>{character.phase === 'greeting-front' ? '挥手中 👋' : '认识我'}</span>
        </button>
      </nav>

      {/* 主站内零卡顿全屏作品浏览视图 */}
      {activeInSiteWork && activeInSiteUrl && (
        <InSiteWorkBrowser
          work={activeInSiteWork}
          url={activeInSiteUrl}
          transitionActive={Boolean(transitionWork)}
          effectiveUrls={effectiveUrls}
          onBackToDesk={handleBackToDesk}
          onSwitchWork={handleLaunchWorkWithTransition}
          onOpenExternal={handleOpenExternalUrl}
        />
      )}

      {/* 五大作品专属 16-bit 像素特效过场层 */}
      <WorkTransitionOverlay
        work={transitionWork}
        onMidpointCommit={() => {
          if (transitionWork) {
            commitInSiteNavigation(transitionWork);
          }
        }}
        onComplete={() => setTransitionWork(null)}
        onCancel={handleBackToDesk}
      />

      {/* 链接自定义管理暗黑像素弹窗 */}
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
