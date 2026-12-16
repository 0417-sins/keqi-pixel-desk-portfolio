import { useEffect, useRef, useState } from 'react';
import { DESK_WORKS, type DeskWorkItem, type WorkId } from '../data/deskWorks';

interface InSiteWorkBrowserProps {
  work: DeskWorkItem;
  url: string;
  transitionActive?: boolean;
  effectiveUrls: Partial<Record<WorkId, string | null>>;
  onBackToDesk: () => void;
  onSwitchWork: (work: DeskWorkItem) => void;
  onOpenExternal: (work: DeskWorkItem, url: string) => void;
}

/**
 * 主站内全屏沉浸作品浏览视图（支持全部 5 个作品零卡顿浏览）：
 * - 打开期间主站 3D 书桌自动冻结暂停（0% 后台 GPU 占用），返回书桌时卸载子页释放显存
 * - 支持「⛶ 沉浸全屏」（收起顶部导航条，100vw×100vh 纯净畅玩匹克球/孪生数字校园/白屿收藏馆）
 * - 支持顶部 5 个作品一键横切，以及「新窗口打开 ↗」
 */
export function InSiteWorkBrowser({
  work,
  url,
  transitionActive = false,
  effectiveUrls,
  onBackToDesk,
  onSwitchWork,
  onOpenExternal,
}: InSiteWorkBrowserProps) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [loading, setLoading] = useState(true);
  const [slowHint, setSlowHint] = useState(false);
  const [immersiveFull, setImmersiveFull] = useState(false);

  useEffect(() => {
    setLoading(true);
    setSlowHint(false);
  }, [work.id, url]);

  // 同源子站 DOM 已交互可渲染时提前结束「正在载入」提示，避免被长页次级资源拖慢；超时 5s 给出新窗口直开兜底
  useEffect(() => {
    if (!loading) return;
    const slowTimer = window.setTimeout(() => setSlowHint(true), 5000);
    const pollId = window.setInterval(() => {
      try {
        const doc = iframeRef.current?.contentDocument;
        if (
          doc &&
          doc.location?.href &&
          doc.location.href !== 'about:blank' &&
          (doc.readyState === 'interactive' || doc.readyState === 'complete') &&
          (doc.body?.childElementCount ?? 0) > 0
        ) {
          setLoading(false);
        }
      } catch {
        // 跨域 iframe 仅依赖 onLoad 回调
      }
    }, 180);
    return () => {
      window.clearTimeout(slowTimer);
      window.clearInterval(pollId);
    };
  }, [loading, work.id, url]);

  // 仅在过场遮罩完全结束后才将键盘焦点移入子站 iframe，避免过场后半段按 Escape 被后台预载的 iframe 吞噬
  useEffect(() => {
    if (!loading && !transitionActive) {
      try {
        iframeRef.current?.contentWindow?.focus();
      } catch {
        // 忽略跨域焦点限制
      }
    }
  }, [loading, transitionActive]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !e.defaultPrevented) {
        if (immersiveFull) {
          setImmersiveFull(false);
        } else {
          onBackToDesk();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    let frameWin: Window | null = null;
    try {
      frameWin = iframeRef.current?.contentWindow ?? null;
      frameWin?.addEventListener('keydown', onKeyDown);
    } catch {
      frameWin = null;
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      try {
        frameWin?.removeEventListener('keydown', onKeyDown);
      } catch {
        // 忽略卸载后跨域/销毁异常
      }
    };
  }, [immersiveFull, loading, onBackToDesk]);

  return (
    <section
      className={`insite-browser-shell ${immersiveFull ? 'is-immersive' : ''}`}
      data-testid="insite-work-browser"
      aria-label={`${work.title} 站内浏览页`}
    >
      {!immersiveFull ? (
        <header className="insite-browser-bar">
          <div className="insite-bar-left">
            <button
              type="button"
              className="studio-btn studio-btn--primary insite-back-btn"
              data-testid="insite-back-desk-btn"
              onClick={onBackToDesk}
            >
              ← 返回 3D 书桌
            </button>

            <div className="insite-active-title">
              <span
                className="dock-item-dot"
                style={{ backgroundColor: work.accentColor }}
                aria-hidden="true"
              />
              <strong>{work.title}</strong>
            </div>
          </div>

          <nav className="insite-bar-tabs" aria-label="全部 5 个作品快速切换">
            {DESK_WORKS.map((item) => {
              const isCurrent = item.id === work.id;
              const itemUrl = effectiveUrls[item.id];
              if (!itemUrl) return null;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-testid={`insite-tab-${item.id}`}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`insite-tab-btn ${isCurrent ? 'is-current' : ''}`}
                  onClick={() => {
                    if (!isCurrent) {
                      if (item.openMode === 'external') {
                        onOpenExternal(item, itemUrl);
                      } else {
                        onSwitchWork(item);
                      }
                    }
                  }}
                >
                  <span
                    className="dock-item-dot"
                    style={{ backgroundColor: item.accentColor }}
                    aria-hidden="true"
                  />
                  <span>{item.shortLabel}</span>
                </button>
              );
            })}
          </nav>

          <div className="insite-bar-right">
            <button
              type="button"
              className="studio-btn"
              data-testid="insite-immersive-btn"
              onClick={() => setImmersiveFull(true)}
              title="收起顶部导航条，享受 100% 纯净全屏画面"
            >
              ⛶ 沉浸全屏
            </button>
            <button
              type="button"
              className="studio-btn"
              data-testid="insite-open-external-btn"
              onClick={() => onOpenExternal(work, url)}
            >
              新窗口打开 ↗
            </button>
          </div>
        </header>
      ) : (
        <div className="insite-floating-pill">
          <button
            type="button"
            className="studio-btn studio-btn--primary"
            data-testid="insite-floating-back-btn"
            onClick={onBackToDesk}
          >
            ← 返回 3D 书桌
          </button>
          <button
            type="button"
            className="studio-btn"
            data-testid="insite-exit-immersive-btn"
            onClick={() => setImmersiveFull(false)}
          >
            显示导航栏
          </button>
        </div>
      )}

      <div className="insite-browser-viewport">
        {loading && (
          <div className="insite-loading-banner" role="status" aria-live="polite">
            <span>正在载入「{work.title}」……</span>
            {slowHint && (
              <button
                type="button"
                className="insite-loading-action"
                onClick={() => onOpenExternal(work, url)}
              >
                网络较慢？新窗口直开 ↗
              </button>
            )}
          </div>
        )}
        <iframe
          key={`${work.id}::${url}`}
          ref={iframeRef}
          src={url}
          title={work.title}
          data-testid="insite-work-iframe"
          className="insite-browser-iframe"
          allow="fullscreen; clipboard-read; clipboard-write; autoplay"
          onLoad={() => {
            setLoading(false);
          }}
        />
      </div>
    </section>
  );
}
