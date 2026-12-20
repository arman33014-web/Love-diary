import { useEffect, useImperativeHandle, useRef, forwardRef, useState } from 'react';
import { BookScene } from '../three/BookScene';
import type { PaginatedPage } from '../types/diary';

export interface DiaryCanvasHandle {
  resetCamera: () => void;
}

interface DiaryCanvasProps {
  diaryTitle: string;
  pages: PaginatedPage[];
  contentRevision: number;
  isOpen: boolean;
  currentSpread: number;
  focusSide: 'both' | 'left' | 'right';
  onCoverClick: () => void;
  onPageZoneClick: (direction: 'prev' | 'next') => void;
  onTurnComplete: (spreadIndex: number) => void;
  onOpenStateComplete: (isOpen: boolean) => void;
}

export const DiaryCanvas = forwardRef<DiaryCanvasHandle, DiaryCanvasProps>(
  function DiaryCanvas(
    {
      diaryTitle,
      pages,
      contentRevision,
      isOpen,
      currentSpread,
      focusSide,
      onCoverClick,
      onPageZoneClick,
      onTurnComplete,
      onOpenStateComplete,
    },
    ref
  ) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const sceneRef = useRef<BookScene | null>(null);
    const titleRef = useRef(diaryTitle);
    const [contextLost, setContextLost] = useState(false);

    // Keep latest callbacks in refs so BookScene never needs recreating
    const cbRef = useRef({
      onCoverClick,
      onPageZoneClick,
      onTurnComplete,
      onOpenStateComplete,
    });
    cbRef.current = {
      onCoverClick,
      onPageZoneClick,
      onTurnComplete,
      onOpenStateComplete,
    };

    useImperativeHandle(ref, () => ({
      resetCamera: () => {
        sceneRef.current?.resetCamera();
      },
    }));

    useEffect(() => {
      const container = containerRef.current;
      if (!container) return;

      const scene = new BookScene(container, titleRef.current, {
        onCoverClick: () => cbRef.current.onCoverClick(),
        onPageZoneClick: (dir) => cbRef.current.onPageZoneClick(dir),
        onTurnComplete: (spread) => cbRef.current.onTurnComplete(spread),
        onOpenStateComplete: (open) => cbRef.current.onOpenStateComplete(open),
        onWebGLContextLost: () => setContextLost(true),
      });
      sceneRef.current = scene;

      return () => {
        scene.dispose();
        sceneRef.current = null;
      };
    }, []);

    useEffect(() => {
      sceneRef.current?.setPages(pages, contentRevision);
    }, [pages, contentRevision]);

    useEffect(() => {
      if (titleRef.current !== diaryTitle) {
        titleRef.current = diaryTitle;
        sceneRef.current?.updateCoverTitle(diaryTitle);
      }
    }, [diaryTitle]);

    useEffect(() => {
      sceneRef.current?.setOpen(isOpen);
    }, [isOpen]);

    useEffect(() => {
      sceneRef.current?.goToSpread(currentSpread, true);
    }, [currentSpread]);

    useEffect(() => {
      sceneRef.current?.setFocusSide(focusSide);
    }, [focusSide]);

    if (contextLost) {
      return (
        <div className="fallback-card" role="alert">
          <p className="fallback-eyebrow">Graphics Context Reset</p>
          <h2>WebGL paused on this device.</h2>
          <p>You can reload the page or use the flat reading view to continue reading.</p>
          <button
            type="button"
            className="gold-btn"
            onClick={() => window.location.reload()}
          >
            Reload Diary
          </button>
        </div>
      );
    }

    return (
      <div
        ref={containerRef}
        className="diary-canvas-host"
        aria-label="Interactive 3D leather diary"
      />
    );
  }
);
