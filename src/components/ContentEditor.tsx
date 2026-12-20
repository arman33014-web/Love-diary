import { useState } from 'react';
import { X, Plus, Trash2, Download, RotateCcw, ArrowUp, ArrowDown } from 'lucide-react';
import type { DiaryContent, DiaryEntry } from '../types/diary';
import { downloadDiaryContentFile } from '../utils/storage';

interface ContentEditorProps {
  content: DiaryContent;
  isCustomized: boolean;
  totalPages: number;
  totalWords: number;
  onChange: (next: DiaryContent) => void;
  onReset: () => void;
  onClose: () => void;
}

function paragraphsToText(paragraphs: string[]): string {
  return paragraphs.join('\n\n');
}

function textToParagraphs(text: string): string[] {
  const parts = text.replace(/\r\n/g, '\n').split(/\n{2,}/);
  return parts.length > 0 ? parts : [''];
}

export function ContentEditor({
  content,
  isCustomized,
  totalPages,
  totalWords,
  onChange,
  onReset,
  onClose,
}: ContentEditorProps) {
  const [activeTab, setActiveTab] = useState<'general' | 'entries' | 'closing'>('entries');

  const updateEntry = (index: number, patch: Partial<DiaryEntry>) => {
    const nextEntries = content.entries.map((entry, idx) =>
      idx === index ? { ...entry, ...patch } : entry
    );
    onChange({ ...content, entries: nextEntries });
  };

  const addEntry = () => {
    const nextId = `entry-${Date.now()}`;
    onChange({
      ...content,
      entries: [
        ...content.entries,
        {
          id: nextId,
          heading: `[ENTRY HEADING ${content.entries.length + 1}]`,
          date: '[DATE]',
          paragraphs: ['[MY NEXT MESSAGE]'],
        },
      ],
    });
  };

  const removeEntry = (index: number) => {
    onChange({
      ...content,
      entries: content.entries.filter((_, idx) => idx !== index),
    });
  };

  const moveEntry = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= content.entries.length) return;
    const copy = [...content.entries];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    onChange({ ...content, entries: copy });
  };

  return (
    <aside className="editor-drawer" role="dialog" aria-label="Diary content editor">
      <header className="editor-header">
        <div>
          <p className="editor-eyebrow">Personal Content</p>
          <h2>Edit Diary</h2>
        </div>
        <button
          type="button"
          className="icon-btn"
          onClick={onClose}
          aria-label="Close editor"
        >
          <X size={18} />
        </button>
      </header>

      <div className="editor-stats">
        <span>{totalPages} {totalPages === 1 ? 'page' : 'pages'}</span>
        <span>•</span>
        <span>{totalWords} {totalWords === 1 ? 'word' : 'words'}</span>
        {isCustomized && (
          <>
            <span>•</span>
            <span className="editor-badge">Saved locally</span>
          </>
        )}
      </div>

      <div className="editor-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'general'}
          className={activeTab === 'general' ? 'tab-active' : ''}
          onClick={() => setActiveTab('general')}
        >
          Cover &amp; Intro
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'entries'}
          className={activeTab === 'entries' ? 'tab-active' : ''}
          onClick={() => setActiveTab('entries')}
        >
          Entries ({content.entries.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'closing'}
          className={activeTab === 'closing' ? 'tab-active' : ''}
          onClick={() => setActiveTab('closing')}
        >
          Closing &amp; Audio
        </button>
      </div>

      <div className="editor-scroll">
        {activeTab === 'general' && (
          <div className="editor-section">
            <label className="field-label">
              Cover Title
              <input
                type="text"
                value={content.diaryTitle}
                onChange={(e) =>
                  onChange({ ...content, diaryTitle: e.target.value })
                }
              />
            </label>

            <label className="field-label">
              Opening Instruction
              <input
                type="text"
                value={content.openingInstruction}
                onChange={(e) =>
                  onChange({ ...content, openingInstruction: e.target.value })
                }
              />
            </label>

            <hr className="editor-sep" />

            <label className="field-label">
              Introduction Heading
              <input
                type="text"
                value={content.introduction.heading ?? ''}
                onChange={(e) =>
                  onChange({
                    ...content,
                    introduction: {
                      ...content.introduction,
                      heading: e.target.value,
                    },
                  })
                }
              />
            </label>

            <label className="field-label">
              Introduction Date (optional)
              <input
                type="text"
                value={content.introduction.date ?? ''}
                onChange={(e) =>
                  onChange({
                    ...content,
                    introduction: {
                      ...content.introduction,
                      date: e.target.value,
                    },
                  })
                }
              />
            </label>

            <label className="field-label">
              Introduction Text (blank line separates paragraphs)
              <textarea
                rows={7}
                value={paragraphsToText(content.introduction.paragraphs)}
                onChange={(e) =>
                  onChange({
                    ...content,
                    introduction: {
                      ...content.introduction,
                      paragraphs: textToParagraphs(e.target.value),
                    },
                  })
                }
              />
            </label>
          </div>
        )}

        {activeTab === 'entries' && (
          <div className="editor-section">
            <p className="editor-hint">
              Long entries automatically flow across as many cream pages as needed.
              Separate paragraphs with a blank line.
            </p>

            {content.entries.map((entry, idx) => (
              <div key={entry.id} className="entry-card">
                <div className="entry-card__head">
                  <span>Entry {idx + 1}</span>
                  <div className="entry-card__actions">
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => moveEntry(idx, -1)}
                      disabled={idx === 0}
                      title="Move up"
                      aria-label="Move entry up"
                    >
                      <ArrowUp size={13} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => moveEntry(idx, 1)}
                      disabled={idx === content.entries.length - 1}
                      title="Move down"
                      aria-label="Move entry down"
                    >
                      <ArrowDown size={13} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn icon-btn--danger"
                      onClick={() => removeEntry(idx)}
                      title="Remove entry"
                      aria-label="Remove entry"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>

                <input
                  type="text"
                  placeholder="Optional heading"
                  value={entry.heading ?? ''}
                  onChange={(e) =>
                    updateEntry(idx, { heading: e.target.value })
                  }
                />

                <input
                  type="text"
                  placeholder="Optional date"
                  value={entry.date ?? ''}
                  onChange={(e) => updateEntry(idx, { date: e.target.value })}
                />

                <textarea
                  rows={5}
                  placeholder="Write your message here..."
                  value={paragraphsToText(entry.paragraphs)}
                  onChange={(e) =>
                    updateEntry(idx, {
                      paragraphs: textToParagraphs(e.target.value),
                    })
                  }
                />
              </div>
            ))}

            <button
              type="button"
              className="gold-btn gold-btn--full"
              onClick={addEntry}
            >
              <Plus size={15} />
              Add Entry
            </button>
          </div>
        )}

        {activeTab === 'closing' && (
          <div className="editor-section">
            <label className="field-label">
              Final Message Heading
              <input
                type="text"
                value={content.finalMessage.heading ?? ''}
                onChange={(e) =>
                  onChange({
                    ...content,
                    finalMessage: {
                      ...content.finalMessage,
                      heading: e.target.value,
                    },
                  })
                }
              />
            </label>

            <label className="field-label">
              Final Message Date (optional)
              <input
                type="text"
                value={content.finalMessage.date ?? ''}
                onChange={(e) =>
                  onChange({
                    ...content,
                    finalMessage: {
                      ...content.finalMessage,
                      date: e.target.value,
                    },
                  })
                }
              />
            </label>

            <label className="field-label">
              Final Message Text
              <textarea
                rows={7}
                value={paragraphsToText(content.finalMessage.paragraphs)}
                onChange={(e) =>
                  onChange({
                    ...content,
                    finalMessage: {
                      ...content.finalMessage,
                      paragraphs: textToParagraphs(e.target.value),
                    },
                  })
                }
              />
            </label>

            <hr className="editor-sep" />

            <label className="field-label">
              Music File Path
              <input
                type="text"
                value={content.musicConfiguration.src}
                onChange={(e) =>
                  onChange({
                    ...content,
                    musicConfiguration: {
                      ...content.musicConfiguration,
                      src: e.target.value,
                    },
                  })
                }
              />
            </label>
            <p className="editor-hint">
              Place your own MP3 at <code>public/audio/background-music.mp3</code>.
            </p>
          </div>
        )}
      </div>

      <footer className="editor-footer">
        <button
          type="button"
          className="subtle-btn"
          onClick={onReset}
          disabled={!isCustomized}
          title="Discard browser edits and reload src/data/diaryContent.ts"
        >
          <RotateCcw size={14} />
          Reset
        </button>
        <button
          type="button"
          className="gold-btn"
          onClick={() => downloadDiaryContentFile(content)}
          title="Download updated src/data/diaryContent.ts"
        >
          <Download size={14} />
          Export .ts
        </button>
      </footer>
    </aside>
  );
}
