import { useState, type FormEvent } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  List,
  BookOpen,
  RotateCcw,
  BookMarked,
  X,
} from 'lucide-react';
import type { DiaryIndexItem } from '../types/diary';

interface DiaryControlsProps {
  currentPage: number;
  totalPages: number;
  currentSpread: number;
  isPortraitMobile: boolean;
  indexItems: DiaryIndexItem[];
  showReaderOverlay: boolean;
  onPrev: () => void;
  onNext: () => void;
  onJumpToPage: (pageNumber: number) => void;
  onCloseDiary: () => void;
  onResetCamera: () => void;
  onToggleReaderOverlay: () => void;
}

export function DiaryControls({
  currentPage,
  totalPages,
  currentSpread,
  isPortraitMobile,
  indexItems,
  showReaderOverlay,
  onPrev,
  onNext,
  onJumpToPage,
  onCloseDiary,
  onResetCamera,
  onToggleReaderOverlay,
}: DiaryControlsProps) {
  const [showJump, setShowJump] = useState(false);
  const [showToc, setShowToc] = useState(false);
  const [jumpInput, setJumpInput] = useState('');

  // Compute human-friendly page label
  let pageLabel = `Page ${currentPage} of ${totalPages}`;
  if (!isPortraitMobile && totalPages > 1) {
    if (currentSpread === 0) {
      pageLabel = `Page 1 of ${totalPages}`;
    } else {
      const leftNum = currentSpread * 2;
      const rightNum = leftNum + 1;
      pageLabel =
        rightNum <= totalPages
          ? `Pages ${leftNum}–${rightNum} of ${totalPages}`
          : `Page ${leftNum} of ${totalPages}`;
    }
  }

  const canGoPrev = isPortraitMobile ? currentPage > 1 : currentSpread > 0;
  const canGoNext = isPortraitMobile
    ? currentPage < totalPages
    : currentSpread * 2 + 1 < totalPages;

  const handleJumpSubmit = (e: FormEvent) => {
    e.preventDefault();
    const num = Number.parseInt(jumpInput, 10);
    if (!Number.isNaN(num)) {
      const clamped = Math.max(1, Math.min(totalPages, num));
      onJumpToPage(clamped);
    }
    setShowJump(false);
    setJumpInput('');
  };

  return (
    <div className="controls-layer">
      {/* Contents popover */}
      {showToc && (
        <div className="popover-panel toc-panel" role="dialog" aria-label="Contents">
          <div className="popover-header">
            <span>Contents</span>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setShowToc(false)}
              aria-label="Close contents"
            >
              <X size={15} />
            </button>
          </div>
          <ul className="toc-list">
            {indexItems.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className="toc-item"
                  onClick={() => {
                    onJumpToPage(item.startPage);
                    setShowToc(false);
                  }}
                >
                  <span className="toc-item__title">{item.label}</span>
                  <span className="toc-item__page">p. {item.startPage}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Jump-to-page popover */}
      {showJump && (
        <form
          className="popover-panel jump-panel"
          onSubmit={handleJumpSubmit}
          aria-label="Jump to page"
        >
          <label htmlFor="jump-page-input" className="jump-label">
            Go to page (1–{totalPages})
          </label>
          <div className="jump-row">
            <input
              id="jump-page-input"
              type="number"
              min={1}
              max={totalPages}
              value={jumpInput}
              placeholder={String(currentPage)}
              onChange={(e) => setJumpInput(e.target.value)}
              autoFocus
            />
            <button type="submit" className="gold-btn gold-btn--small">
              Go
            </button>
          </div>
        </form>
      )}

      <nav className="diary-dock" aria-label="Diary navigation">
        <button
          type="button"
          className="dock-btn"
          onClick={onPrev}
          disabled={!canGoPrev}
          aria-label="Previous page"
          title="Previous page"
        >
          <ChevronLeft size={18} strokeWidth={1.75} />
        </button>

        <button
          type="button"
          className="dock-counter"
          onClick={() => {
            setShowJump((v) => !v);
            setShowToc(false);
          }}
          aria-label="Jump to a specific page"
          title="Click to jump to a page"
        >
          {pageLabel}
        </button>

        <button
          type="button"
          className="dock-btn"
          onClick={onNext}
          disabled={!canGoNext}
          aria-label="Next page"
          title="Next page"
        >
          <ChevronRight size={18} strokeWidth={1.75} />
        </button>

        <span className="dock-divider" aria-hidden="true" />

        <button
          type="button"
          className={`dock-btn ${showToc ? 'dock-btn--active' : ''}`}
          onClick={() => {
            setShowToc((v) => !v);
            setShowJump(false);
          }}
          aria-label="Contents"
          title="Contents"
        >
          <List size={16} strokeWidth={1.75} />
        </button>

        <button
          type="button"
          className={`dock-btn ${showReaderOverlay ? 'dock-btn--active' : ''}`}
          onClick={onToggleReaderOverlay}
          aria-label="Toggle accessible reading view"
          title={showReaderOverlay ? 'Return to 3D view' : 'Flat reading view'}
        >
          <BookOpen size={16} strokeWidth={1.75} />
        </button>

        <button
          type="button"
          className="dock-btn"
          onClick={onResetCamera}
          aria-label="Reset camera view"
          title="Center view"
        >
          <RotateCcw size={15} strokeWidth={1.75} />
        </button>

        <button
          type="button"
          className="dock-btn"
          onClick={onCloseDiary}
          aria-label="Close diary"
          title="Close diary"
        >
          <BookMarked size={16} strokeWidth={1.75} />
        </button>
      </nav>
    </div>
  );
}
