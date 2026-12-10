import { useEffect, useState } from 'react';
import { DESK_WORKS, type DeskWorkItem, type WorkId } from '../data/deskWorks';
import { normalizeSafeUrl } from '../core/linkManager';

interface WorkPortalModalProps {
  activeWork: DeskWorkItem | null;
  managerOpen: boolean;
  effectiveUrls: Partial<Record<WorkId, string | null>>;
  onSaveUrl: (id: WorkId, rawUrl: string) => boolean;
  onClearUrl: (id: WorkId) => void;
  onLaunchUrl: (work: DeskWorkItem, url: string) => void;
  onClose: () => void;
}

/**
 * 作品独立网站接入就绪卡 & 全部 5 个网站链接一键配置面板
 * - 当某作品还没填真实 URL 时，点击桌面物件会弹出本卡片展示项目介绍并允许现场粘贴网址立即试跳
 * - 点击顶栏「网址配置」可一次为全部 5 个作品配置本地或公网链接
 */
export function WorkPortalModal({
  activeWork,
  managerOpen,
  effectiveUrls,
  onSaveUrl,
  onClearUrl,
  onLaunchUrl,
  onClose,
}: WorkPortalModalProps) {
  const [singleInput, setSingleInput] = useState('');
  const [singleError, setSingleError] = useState('');
  const [batchDrafts, setBatchDrafts] = useState<Record<string, string>>({});
  const [batchNotice, setBatchNotice] = useState('');

  useEffect(() => {
    if (activeWork) {
      setSingleInput(effectiveUrls[activeWork.id] ?? '');
      setSingleError('');
    }
  }, [activeWork, effectiveUrls]);

  useEffect(() => {
    if (managerOpen) {
      const init: Record<string, string> = {};
      for (const w of DESK_WORKS) {
        init[w.id] = effectiveUrls[w.id] ?? '';
      }
      setBatchDrafts(init);
      setBatchNotice('');
    }
  }, [managerOpen, effectiveUrls]);

  if (!activeWork && !managerOpen) return null;

  const handleSaveAndGo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeWork) return;
    const safe = normalizeSafeUrl(singleInput);
    if (!safe) {
      setSingleError('请输入有效网址，如 http://localhost:3001、https://... 或 ./sites/.../index.html');
      return;
    }
    const ok = onSaveUrl(activeWork.id, safe);
    if (ok) {
      setSingleError('');
      onLaunchUrl(activeWork, safe);
      onClose();
    }
  };

  return (
    <div
      className="pixel-modal-backdrop"
      data-testid="work-portal-modal"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div className="pixel-modal-window" onClick={(e) => e.stopPropagation()}>
        <div className="pixel-modal-titlebar">
          <span className="pixel-modal-titletext">
            {managerOpen
              ? '⚙ 5 个独立作品网站链接配置面板'
              : `▶ ${activeWork?.title} · 独立网站传送门`}
          </span>
          <button
            type="button"
            className="pixel-modal-close"
            aria-label="关闭弹窗"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <div className="pixel-modal-content">
          {!managerOpen && activeWork ? (
            <>
              <div className="portal-meta-row">
                <span className="portal-cat-badge" style={{ backgroundColor: activeWork.accentColor }}>
                  {activeWork.category}
                </span>
                <span className="portal-obj-badge">对应桌面物件：{activeWork.objectName}</span>
              </div>

              <p className="portal-tagline">{activeWork.tagline}</p>

              <ul className="portal-highlights">
                {activeWork.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <form className="portal-url-panel" onSubmit={handleSaveAndGo}>
                <label className="portal-url-label" htmlFor="portal-url-input">
                  填入这个作品的网址（本地网址或线上网址都行），保存后以后点击桌上物件就会直接跳转：
                </label>
                <div className="portal-url-row">
                  <input
                    id="portal-url-input"
                    data-testid="portal-url-input"
                    type="text"
                    className="pixel-input"
                    placeholder={`例如 http://localhost:3001 或 ${activeWork.suggestedLocalPath}`}
                    value={singleInput}
                    onChange={(e) => {
                      setSingleInput(e.target.value);
                      setSingleError('');
                    }}
                  />
                  <button
                    type="submit"
                    className="pixel-btn pixel-btn--primary"
                    data-testid="portal-save-go-btn"
                  >
                    保存并跳转 ↗
                  </button>
                </div>
                {singleError && <p className="portal-error-note">{singleError}</p>}
                <p className="portal-hint-note">
                  永久发给面试官前，只需把链接同步写进项目文件 <code>src/data/deskWorks.ts</code> 中对应项的{' '}
                  <code>url</code> 字段即可。
                </p>
              </form>
            </>
          ) : (
            <div className="links-manager-list">
              <p className="portal-hint-note" style={{ marginTop: 0, marginBottom: 4 }}>
                在这里填好任意作品的本地或公网地址并点「保存」，以后点击书桌上的对应物品就会直接新标签页打开独立网站！
              </p>
              {DESK_WORKS.map((work) => {
                const draft = batchDrafts[work.id] ?? '';
                const activeUrl = effectiveUrls[work.id];
                return (
                  <div key={work.id} className="links-manager-card">
                    <div className="links-manager-top">
                      <span>
                        {work.title}（{work.objectName}）
                      </span>
                      <span
                        className="portal-cat-badge"
                        style={{ backgroundColor: activeUrl ? '#10B981' : '#94A3B8' }}
                      >
                        {activeUrl ? '已绑定直跳' : '待填入'}
                      </span>
                    </div>
                    <div className="portal-url-row">
                      <input
                        type="text"
                        className="pixel-input"
                        placeholder={work.suggestedLocalPath}
                        value={draft}
                        onChange={(e) =>
                          setBatchDrafts((prev) => ({ ...prev, [work.id]: e.target.value }))
                        }
                      />
                      <button
                        type="button"
                        className="pixel-btn pixel-btn--mint"
                        onClick={() => {
                          if (!draft.trim()) {
                            onClearUrl(work.id);
                            setBatchNotice(`已清除「${work.title}」的本地临时链接`);
                            return;
                          }
                          const ok = onSaveUrl(work.id, draft);
                          setBatchNotice(
                            ok
                              ? `已保存「${work.title}」，现在点桌上物件即可直接跳转！`
                              : `「${work.title}」网址格式无效，请检查是否以 http://、https:// 或 ./ 开头`
                          );
                        }}
                      >
                        保存
                      </button>
                      {activeUrl && (
                        <button
                          type="button"
                          className="pixel-btn pixel-btn--primary"
                          onClick={() => onLaunchUrl(work, activeUrl)}
                        >
                          试跳 ↗
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
              {batchNotice && (
                <p style={{ margin: '4px 0 0', fontSize: 12, fontWeight: 700, color: '#0f766e' }}>
                  ✓ {batchNotice}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
