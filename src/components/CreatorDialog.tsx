import { useEffect, useState } from 'react';
import { CREATOR_PROFILE } from '../data/deskWorks';

interface CreatorDialogProps {
  visible: boolean;
  pageIndex: number;
  onNext: () => void;
  onClose: () => void;
}

/**
 * 点击主角转身挥手后弹出的经典清新像素 RPG 自我介绍对话框
 * - 左侧嵌入专属像素半身肖像（参考用户形象生成）
 * - 右侧逐字打字机呈现 3 页自我介绍与技能徽章
 */
export function CreatorDialog({ visible, pageIndex, onNext, onClose }: CreatorDialogProps) {
  const pages = CREATOR_PROFILE.dialoguePages;
  const activePage = pages[pageIndex] ?? pages[0];
  const [typedLen, setTypedLen] = useState(0);

  useEffect(() => {
    if (!visible) {
      setTypedLen(0);
      return;
    }
    setTypedLen(0);
    const fullLen = activePage.text.length;
    const timer = window.setInterval(() => {
      setTypedLen((prev) => {
        if (prev >= fullLen) {
          window.clearInterval(timer);
          return fullLen;
        }
        return prev + 2;
      });
    }, 24);
    return () => window.clearInterval(timer);
  }, [visible, pageIndex, activePage.text]);

  if (!visible) return null;

  const isFinished = typedLen >= activePage.text.length;
  const isLastPage = pageIndex + 1 >= pages.length;

  return (
    <div className="creator-rpg-overlay" data-testid="creator-rpg-dialog" role="dialog" aria-label="创作者自我介绍">
      <div className="creator-rpg-box">
        <div className="creator-portrait-frame">
          <img
            src={CREATOR_PROFILE.portraitSrc}
            alt={`${CREATOR_PROFILE.name} 像素风正面肖像`}
            className="creator-portrait-img"
            loading="eager"
          />
        </div>

        <div className="creator-rpg-body">
          <div>
            <div className="creator-rpg-header">
              <div className="creator-name-tag">
                <span>
                  {CREATOR_PROFILE.name} · {CREATOR_PROFILE.englishName}
                </span>
                <span className="creator-mood-pill">{activePage.speakerMood}</span>
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-muted)' }}>
                {CREATOR_PROFILE.roleBadge}
              </span>
            </div>

            <p className="creator-dialogue-text">
              {activePage.text.slice(0, typedLen)}
              {!isFinished && <span aria-hidden="true">▌</span>}
            </p>

            {pageIndex === 1 && (
              <div className="creator-skills-row">
                {CREATOR_PROFILE.skills.map((skill) => (
                  <span key={skill} className="creator-skill-chip">
                    {skill}
                  </span>
                ))}
              </div>
            )}

            {isLastPage && CREATOR_PROFILE.contactHint && (
              <p className="creator-contact-hint">{CREATOR_PROFILE.contactHint}</p>
            )}
          </div>

          <div className="creator-rpg-footer">
            <div className="creator-page-dots" aria-label={`第 ${pageIndex + 1} 页，共 ${pages.length} 页`}>
              {pages.map((_, idx) => (
                <span
                  key={idx}
                  className={`creator-page-dot ${idx === pageIndex ? 'is-active' : ''}`}
                />
              ))}
            </div>

            <div className="creator-rpg-actions">
              <button type="button" className="pixel-btn" onClick={onClose} data-testid="creator-close-btn">
                转回工作 ↺
              </button>
              <button
                type="button"
                className="pixel-btn pixel-btn--primary"
                data-testid="creator-next-btn"
                onClick={() => {
                  if (!isFinished) {
                    setTypedLen(activePage.text.length);
                  } else {
                    onNext();
                  }
                }}
              >
                {!isFinished ? '显示全部' : isLastPage ? '完成认识 ✓' : '下一句 ▶'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
