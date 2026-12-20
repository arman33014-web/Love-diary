import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { PaginatedPage } from '../types/diary';

interface AccessibleReaderModalProps {
  page: PaginatedPage;
  totalPages: number;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
}

export function AccessibleReaderModal({
  page,
  totalPages,
  onPrev,
  onNext,
  onClose,
}: AccessibleReaderModalProps) {
  return (
    <div className="reader-backdrop" role="dialog" aria-modal="true" aria-label={`Page ${page.pageNumber}`}>
      <article className="reader-sheet">
        <div className="reader-sheet__top">
          <span className="reader-sheet__meta">
            Page {page.pageNumber} of {totalPages}
          </span>
          <button
            type="button"
            className="reader-close"
            onClick={onClose}
            aria-label="Return to 3D diary"
          >
            <X size={18} />
          </button>
        </div>

        <div className="reader-sheet__body">
          {page.accessibleBlocks.map((block, idx) => {
            if (block.kind === 'section-label') {
              return (
                <p key={idx} className="reader-label">
                  {block.text}
                </p>
              );
            }
            if (block.kind === 'heading') {
              return (
                <h2 key={idx} className="reader-heading">
                  {block.text}
                </h2>
              );
            }
            if (block.kind === 'date') {
              return (
                <p key={idx} className="reader-date">
                  {block.text}
                </p>
              );
            }
            if (block.kind === 'rule') {
              return <hr key={idx} className="reader-rule" />;
            }
            return (
              <p key={idx} className="reader-paragraph">
                {block.text}
              </p>
            );
          })}
        </div>

        <div className="reader-sheet__footer">
          <button
            type="button"
            className="reader-nav-btn"
            onClick={onPrev}
            disabled={page.pageNumber <= 1}
          >
            <ChevronLeft size={16} />
            Previous
          </button>
          <span className="reader-sheet__num">— {page.pageNumber} —</span>
          <button
            type="button"
            className="reader-nav-btn"
            onClick={onNext}
            disabled={page.pageNumber >= totalPages}
          >
            Next
            <ChevronRight size={16} />
          </button>
        </div>
      </article>
    </div>
  );
}
