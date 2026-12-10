import { useCallback, useEffect, useMemo, useState } from 'react';
import { DESK_WORKS, type DeskWorkItem, type WorkId } from './data/deskWorks';
import {
  clearCustomWorkUrl,
  loadCustomUrlMap,
  resolveEffectiveWorkUrl,
  saveCustomWorkUrl,
} from './core/linkManager';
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
import { CREATOR_PROFILE } from './data/deskWorks';

export function App() {
  const [timeMode, setTimeMode] = useState<RoomTimeMode>('morning');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [hoveredTarget, setHoveredTarget] = useState<SceneTargetId | null>(null);
  const [character, setCharacter] = useState(createInitialCharacterState);
  const [customUrls, setCustomUrls] = useState<Partial<Record<WorkId, string>>>(() =>
    loadCustomUrlMap()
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

  const handleLaunchWorkUrl = useCallback(
    (work: DeskWorkItem, url: string) => {
      pixelAudio.playLaunchPortal();
      showToast(`正在前往独立网站：${work.title} ↗`);
      window.open(url, '_blank', 'noopener,noreferrer');
    },
    [showToast]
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

      // 5 件核心作品物件：已填网址直接新标签页跳转独立网站；未填则弹出像素传送门卡
      const work = DESK_WORKS.find((w) => w.id === target);
      if (!work) return;
      const url = effectiveUrls[work.id];
      if (url) {
        handleLaunchWorkUrl(work, url);
      } else {
        pixelAudio.playLaunchPortal();
        setCharacter((prev) => dismissCharacterGreeting(prev));
        setLinksManagerOpen(false);
        setPortalWork(work);
      }
    },
    [effectiveUrls, handleLaunchWorkUrl, showToast]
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
            点击桌上与墙上的物品直达独立作品网站 · 点击背坐主角转身打招呼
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

      {/* 核心 320×180 清新像素游戏互动书桌舞台 */}
      <PixelDeskStage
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

      {/* 底部 6 项像素快捷索引条（悬停与桌面像素物件双向高亮联动，面试官零迷路） */}
      <nav className="desk-bottom-dock" aria-label="书桌作品快捷导航">
        {DESK_WORKS.map((work) => {
          const hasUrl = Boolean(effectiveUrls[work.id]);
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
              <span className="dock-item-status">{hasUrl ? '↗' : '·'}</span>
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

      {/* 作品独立网站传送门卡 / 5 网址总览管理弹窗 */}
      <WorkPortalModal
        activeWork={portalWork}
        managerOpen={linksManagerOpen}
        effectiveUrls={effectiveUrls}
        onSaveUrl={handleSaveCustomUrl}
        onClearUrl={handleClearCustomUrl}
        onLaunchUrl={handleLaunchWorkUrl}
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
