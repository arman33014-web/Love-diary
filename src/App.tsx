import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PenLine, BookOpenText } from 'lucide-react';
import { diaryContent as sourceDiaryContent } from './data/diaryContent';
import type { DiaryContent } from './types/diary';
import {
  getSpreadForPage,
  getTotalSpreads,
  paginateDiary,
} from './utils/paginateDiary';
import {
  clearSavedDiaryContent,
  loadSavedDiaryContent,
  saveDiaryContent,
} from './utils/storage';
import { DiaryCanvas, type DiaryCanvasHandle } from './components/DiaryCanvas';
import { DiaryControls } from './components/DiaryControls';
import { MusicControl } from './components/MusicControl';
import { ContentEditor } from './components/ContentEditor';
import { AccessibleReaderModal } from './components/AccessibleReaderModal';
import { ErrorBoundary } from './components/ErrorBoundary';

function useIsPortraitMobile(): boolean {
  const [isPortrait, setIsPortrait] = useState(
    () => typeof window !== 'undefined' && window.innerWidth / Math.max(1, window.innerHeight) < 0.88
  );

  useEffect(() => {
    const handleResize = () => {
      setIsPortrait(window.innerWidth / Math.max(1, window.innerHeight) < 0.88);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return isPortrait;
}

export function App() {
  const initialState = useMemo(
    () => loadSavedDiaryContent(sourceDiaryContent),
    []
  );

  const [content, setContent] = useState<DiaryContent>(initialState.content);
  const [isCustomized, setIsCustomized] = useState<boolean>(initialState.isCustomized);
  const [contentRevision, setContentRevision] = useState<number>(1);
  const [fontTick, setFontTick] = useState<number>(0);

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isEditorOpen, setIsEditorOpen] = useState<boolean>(false);
  const [showReaderOverlay, setShowReaderOverlay] = useState<boolean>(false);

  const isPortraitMobile = useIsPortraitMobile();
  const canvasRef = useRef<DiaryCanvasHandle | null>(null);

  // Re-measure text once webfonts finish loading for crisp print precision
  useEffect(() => {
    if (typeof document === 'undefined' || !('fonts' in document)) return;
    let active = true;
    document.fonts.ready.then(() => {
      if (active) {
        setFontTick((n) => n + 1);
        setContentRevision((r) => r + 1);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  // Dynamically paginate unlimited entries & paragraphs
  const pagination = useMemo(() => {
    void fontTick;
    return paginateDiary(content);
  }, [content, fontTick]);

  const { pages, totalPages, index: indexItems, totalWords } = pagination;
  const totalSpreads = getTotalSpreads(totalPages);

  // Clamp current page safely whenever content shrinks/changes
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(Math.max(1, totalPages));
    }
  }, [currentPage, totalPages]);

  const currentSpread = useMemo(
    () => Math.min(totalSpreads - 1, getSpreadForPage(currentPage)),
    [currentPage, totalSpreads]
  );

  // On portrait phones, focus the camera cleanly on the active left or right page
  const focusSide: 'both' | 'left' | 'right' = useMemo(() => {
    if (!isPortraitMobile) return 'both';
    if (currentPage <= 1) return 'right';
    return currentPage % 2 === 0 ? 'left' : 'right';
  }, [isPortraitMobile, currentPage]);

  const handleOpenDiary = useCallback(() => {
    setIsOpen(true);
  }, []);

  const handleCloseDiary = useCallback(() => {
    setShowReaderOverlay(false);
    setIsOpen(false);
  }, []);

  const handleJumpToPage = useCallback(
    (pageNumber: number) => {
      const clamped = Math.max(1, Math.min(totalPages, pageNumber));
      setCurrentPage(clamped);
      if (!isOpen) setIsOpen(true);
    },
    [totalPages, isOpen]
  );

  const handlePrev = useCallback(() => {
    if (!isOpen) return;
    if (isPortraitMobile || showReaderOverlay) {
      setCurrentPage((p) => Math.max(1, p - 1));
    } else {
      const prevSpread = Math.max(0, currentSpread - 1);
      setCurrentPage(prevSpread === 0 ? 1 : prevSpread * 2);
    }
  }, [isOpen, isPortraitMobile, showReaderOverlay, currentSpread]);

  const handleNext = useCallback(() => {
    if (!isOpen) {
      setIsOpen(true);
      return;
    }
    if (isPortraitMobile || showReaderOverlay) {
      setCurrentPage((p) => Math.min(totalPages, p + 1));
    } else {
      const nextSpread = Math.min(totalSpreads - 1, currentSpread + 1);
      setCurrentPage(nextSpread === 0 ? 1 : Math.min(totalPages, nextSpread * 2));
    }
  }, [isOpen, isPortraitMobile, showReaderOverlay, currentSpread, totalSpreads, totalPages]);

  const handlePageZoneClick = useCallback(
    (direction: 'prev' | 'next') => {
      if (direction === 'prev') handlePrev();
      else handleNext();
    },
    [handlePrev, handleNext]
  );

  const handleContentChange = useCallback((next: DiaryContent) => {
    setContent(next);
    setIsCustomized(true);
    setContentRevision((r) => r + 1);
    saveDiaryContent(next);
  }, []);

  const handleResetContent = useCallback(() => {
    clearSavedDiaryContent();
    setContent(sourceDiaryContent);
    setIsCustomized(false);
    setContentRevision((r) => r + 1);
    setCurrentPage(1);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if (event.key === 'Escape') {
        if (isEditorOpen) {
          setIsEditorOpen(false);
        } else if (showReaderOverlay) {
          setShowReaderOverlay(false);
        } else if (isOpen) {
          handleCloseDiary();
        }
        return;
      }

      if (isTyping || isEditorOpen) return;

      if (event.key === 'ArrowRight' || event.key === 'PageDown') {
        event.preventDefault();
        handleNext();
      } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault();
        handlePrev();
      } else if (event.key === 'Home' && isOpen) {
        event.preventDefault();
        handleJumpToPage(1);
      } else if (event.key === 'End' && isOpen) {
        event.preventDefault();
        handleJumpToPage(totalPages);
      } else if (event.key === 'Enter' && !isOpen) {
        handleOpenDiary();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    isEditorOpen,
    showReaderOverlay,
    isOpen,
    handleNext,
    handlePrev,
    handleCloseDiary,
    handleOpenDiary,
    handleJumpToPage,
    totalPages,
  ]);

  const activeAccessiblePage = pages[Math.max(0, Math.min(pages.length - 1, currentPage - 1))];

  return (
    <main className={`diary-app ${isEditorOpen ? 'diary-app--editing' : ''}`}>
      {/* Subtle atmospheric radial vignette behind the 3D scene */}
      <div className="ambient-glow" aria-hidden="true" />

      {/* Top minimal chrome */}
      <header className="top-bar">
        <div className="brand-mark" aria-label={content.diaryTitle}>
          <span className="brand-mark__dot" aria-hidden="true" />
          <span className="brand-mark__text">{content.diaryTitle}</span>
        </div>

        <div className="top-bar__actions">
          <MusicControl config={content.musicConfiguration} />
          <button
            type="button"
            className={`hud-pill ${isEditorOpen ? 'hud-pill--active' : ''}`}
            onClick={() => setIsEditorOpen((v) => !v)}
            aria-expanded={isEditorOpen}
            aria-label="Edit diary content"
            title="Edit personal messages"
          >
            <PenLine size={15} strokeWidth={1.75} />
            <span className="hud-pill__label">Edit</span>
          </button>
        </div>
      </header>

      {/* Interactive 3D Diary Stage */}
      <section className="stage-area" aria-label="3D Diary Stage">
        <ErrorBoundary
          fallback={
            activeAccessiblePage ? (
              <AccessibleReaderModal
                page={activeAccessiblePage}
                totalPages={totalPages}
                onPrev={handlePrev}
                onNext={handleNext}
                onClose={() => {}}
              />
            ) : null
          }
        >
          <DiaryCanvas
            ref={canvasRef}
            diaryTitle={content.diaryTitle}
            pages={pages}
            contentRevision={contentRevision}
            isOpen={isOpen}
            currentSpread={currentSpread}
            focusSide={focusSide}
            onCoverClick={handleOpenDiary}
            onPageZoneClick={handlePageZoneClick}
            onTurnComplete={() => {}}
            onOpenStateComplete={() => {}}
          />
        </ErrorBoundary>
      </section>

      {/* Closed state opening prompt & button */}
      {!isOpen && (
        <div className="opening-overlay">
          <p className="opening-instruction">{content.openingInstruction}</p>
          <button
            type="button"
            className="open-diary-btn"
            onClick={handleOpenDiary}
          >
            <BookOpenText size={16} strokeWidth={1.6} />
            <span>Open Diary</span>
          </button>
        </div>
      )}

      {/* Open state navigation dock */}
      {isOpen && !showReaderOverlay && (
        <DiaryControls
          currentPage={currentPage}
          totalPages={totalPages}
          currentSpread={currentSpread}
          isPortraitMobile={isPortraitMobile}
          indexItems={indexItems}
          showReaderOverlay={showReaderOverlay}
          onPrev={handlePrev}
          onNext={handleNext}
          onJumpToPage={handleJumpToPage}
          onCloseDiary={handleCloseDiary}
          onResetCamera={() => canvasRef.current?.resetCamera()}
          onToggleReaderOverlay={() => setShowReaderOverlay((v) => !v)}
        />
      )}

      {/* Optional accessible flat cream reading view */}
      {isOpen && showReaderOverlay && activeAccessiblePage && (
        <AccessibleReaderModal
          page={activeAccessiblePage}
          totalPages={totalPages}
          onPrev={handlePrev}
          onNext={handleNext}
          onClose={() => setShowReaderOverlay(false)}
        />
      )}

      {/* Optional Content Editor drawer */}
      {isEditorOpen && (
        <ContentEditor
          content={content}
          isCustomized={isCustomized}
          totalPages={totalPages}
          totalWords={totalWords}
          onChange={handleContentChange}
          onReset={handleResetContent}
          onClose={() => setIsEditorOpen(false)}
        />
      )}
    </main>
  );
}

export default App;
