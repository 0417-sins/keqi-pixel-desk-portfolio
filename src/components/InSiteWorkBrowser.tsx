import { useEffect, useRef, useState } from 'react';
import { DESK_WORKS, type DeskWorkItem, type WorkId } from '../data/deskWorks';

interface InSiteWorkBrowserProps {
  work: DeskWorkItem;
  url: string;
  effectiveUrls: Partial<Record<WorkId, string | null>>;
  onBackToDesk: () => void;
  onSwitchWork: (work: DeskWorkItem) => void;
  onOpenExternal: (work: DeskWorkItem, url: string) => void;
}

/**
 * 主站内全屏沉浸作品浏览页（适用于除匹克球外的 4 个作品）：
 * - 顶部独立 46px 紧凑像素导航条（不遮挡子页面自身左上角 Logo/按钮）
 * - 支持一键「← 返回像素书桌」、站内 4 作品横向快切、随时单独打开 3D 匹克球游戏网站，以及浏览器后退键
 */
export function InSiteWorkBrowser({
  work,
  url,
  effectiveUrls,
  onBackToDesk,
  onSwitchWork,
  onOpenExternal,
}: InSiteWorkBrowserProps) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
  }, [work.id, url]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onBackToDesk();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onBackToDesk]);

  const inSiteWorks = DESK_WORKS.filter((item) => item.openMode === 'in-site');
  const externalWorks = DESK_WORKS.filter((item) => item.openMode === 'external');

  return (
    <section
      className="insite-browser-shell"
      data-testid="insite-work-browser"
      aria-label={`${work.title} 站内浏览页`}
    >
      <header className="insite-browser-bar">
        <div className="insite-bar-left">
          <button
            type="button"
            className="pixel-btn pixel-btn--primary insite-back-btn"
            data-testid="insite-back-desk-btn"
            onClick={onBackToDesk}
          >
            ← 返回像素书桌
          </button>

          <div className="insite-active-title">
            <span
              className="dock-item-dot"
              style={{ backgroundColor: work.accentColor }}
              aria-hidden="true"
            />
            <strong>{work.title}</strong>
            <span className="insite-active-obj">（{work.objectName}）</span>
          </div>
        </div>

        <nav className="insite-bar-tabs" aria-label="站内作品快速切换">
          {inSiteWorks.map((item) => {
            const isCurrent = item.id === work.id;
            return (
              <button
                key={item.id}
                type="button"
                data-testid={`insite-tab-${item.id}`}
                aria-current={isCurrent ? 'page' : undefined}
                className={`insite-tab-btn ${isCurrent ? 'is-current' : ''}`}
                onClick={() => {
                  if (!isCurrent) onSwitchWork(item);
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

          {externalWorks.map((ext) => {
            const extUrl = effectiveUrls[ext.id];
            if (!extUrl) return null;
            return (
              <button
                key={ext.id}
                type="button"
                data-testid={`insite-ext-${ext.id}`}
                className="insite-tab-btn insite-tab-btn--external"
                onClick={() => onOpenExternal(ext, extUrl)}
                title="单独打开大型 3D 游戏独立网站"
              >
                <span>🏓 {ext.shortLabel}</span>
                <span>↗</span>
              </button>
            );
          })}
        </nav>

        <div className="insite-bar-right">
          <button
            type="button"
            className="pixel-btn insite-ext-open-btn"
            data-testid="insite-open-external-btn"
            onClick={() => onOpenExternal(work, url)}
          >
            新窗口全屏 ↗
          </button>
        </div>
      </header>

      <div className="insite-browser-viewport">
        {loading && (
          <div className="insite-loading-banner" role="status" aria-live="polite">
            正在载入「{work.title}」交互页面……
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
            try {
              iframeRef.current?.contentWindow?.focus();
            } catch {
              // 忽略跨域焦点限制
            }
          }}
        />
      </div>
    </section>
  );
}
