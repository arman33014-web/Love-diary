import {
  DIARY_COLORS,
  PAGE_CONTENT_HEIGHT,
  PAGE_CONTENT_WIDTH,
  PAGE_LAYOUT,
} from '../constants/diaryLayout';
import type {
  DiaryContent,
  DiaryIndexItem,
  DiarySectionBlock,
  PageBlock,
  PaginatedPage,
  PaginationResult,
} from '../types/diary';

interface WrappedLine {
  text: string;
}

function getMeasurementContext(): CanvasRenderingContext2D {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not initialize 2D canvas context for text pagination.');
  }
  return ctx;
}

/**
 * Splits a single token that is wider than maxWidth so even unbroken strings
 * (such as long URLs or continuous characters) never overflow the page margin.
 */
function breakLongWord(
  ctx: CanvasRenderingContext2D,
  word: string,
  maxWidth: number
): string[] {
  const chunks: string[] = [];
  let current = '';

  for (const char of word) {
    const candidate = current + char;
    if (current.length > 0 && ctx.measureText(candidate).width > maxWidth) {
      chunks.push(current);
      current = char;
    } else {
      current = candidate;
    }
  }

  if (current) {
    chunks.push(current);
  }
  return chunks;
}

/**
 * Wraps a text string into lines guaranteed to fit inside `maxWidth` using
 * real Canvas 2D font metrics. Explicit newline characters are honored.
 */
function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  font: string,
  maxWidth: number
): WrappedLine[] {
  ctx.font = font;
  const lines: WrappedLine[] = [];
  const rawLines = text.replace(/\r\n/g, '\n').split('\n');

  for (const rawLine of rawLines) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      lines.push({ text: '' });
      continue;
    }

    const words = trimmed.split(/\s+/);
    let currentLine = '';

    for (const word of words) {
      const wordWidth = ctx.measureText(word).width;

      if (wordWidth > maxWidth) {
        if (currentLine) {
          lines.push({ text: currentLine });
          currentLine = '';
        }
        const pieces = breakLongWord(ctx, word, maxWidth);
        for (let i = 0; i < pieces.length; i += 1) {
          if (i < pieces.length - 1) {
            lines.push({ text: pieces[i] });
          } else {
            currentLine = pieces[i];
          }
        }
        continue;
      }

      const candidate = currentLine ? `${currentLine} ${word}` : word;
      if (currentLine && ctx.measureText(candidate).width > maxWidth) {
        lines.push({ text: currentLine });
        currentLine = word;
      } else {
        currentLine = candidate;
      }
    }

    if (currentLine) {
      lines.push({ text: currentLine });
    }
  }

  return lines;
}

function countWords(content: DiaryContent): number {
  const collect = (section: DiarySectionBlock) =>
    [section.heading ?? '', section.date ?? '', ...section.paragraphs]
      .join(' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;

  return (
    collect(content.introduction) +
    content.entries.reduce((sum, entry) => sum + collect(entry), 0) +
    collect(content.finalMessage)
  );
}

/**
 * Dynamically paginates an unlimited amount of diary content into exact,
 * overflow-proof page layouts. Both the 3D CanvasTexture renderer and the
 * accessible reading view consume the resulting pages.
 */
export function paginateDiary(content: DiaryContent): PaginationResult {
  const ctx = getMeasurementContext();

  const sectionLabelFont = `600 ${PAGE_LAYOUT.sectionLabelFontSize}px ${PAGE_LAYOUT.displayFontFamily}`;
  const headingFont = `600 ${PAGE_LAYOUT.headingFontSize}px ${PAGE_LAYOUT.displayFontFamily}`;
  const dateFont = `italic 500 ${PAGE_LAYOUT.dateFontSize}px ${PAGE_LAYOUT.bodyFontFamily}`;
  const bodyFont = `400 ${PAGE_LAYOUT.bodyFontSize}px ${PAGE_LAYOUT.bodyFontFamily}`;

  const maxY = PAGE_LAYOUT.marginTop + PAGE_CONTENT_HEIGHT;
  const pages: PaginatedPage[] = [];
  const index: DiaryIndexItem[] = [];

  let currentBlocks: PageBlock[] = [];
  let currentAccessible: PaginatedPage['accessibleBlocks'] = [];
  let currentSectionTitle = content.diaryTitle;
  let cursorY: number = PAGE_LAYOUT.marginTop;

  const commitPage = (forceEvenIfEmpty = false) => {
    if (!forceEvenIfEmpty && currentBlocks.length === 0) {
      return;
    }
    pages.push({
      pageNumber: pages.length + 1,
      blocks: currentBlocks,
      accessibleBlocks: currentAccessible,
      sectionTitle: currentSectionTitle,
    });
    currentBlocks = [];
    currentAccessible = [];
    cursorY = PAGE_LAYOUT.marginTop;
  };

  const ensureSpace = (neededHeight: number) => {
    if (cursorY > PAGE_LAYOUT.marginTop && cursorY + neededHeight > maxY) {
      commitPage();
    }
  };

  const hasSectionContent = (section: DiarySectionBlock) => {
    const hasHeading = Boolean(section.heading && section.heading.trim().length > 0);
    const hasDate = Boolean(section.date && section.date.trim().length > 0);
    const hasParagraphs = section.paragraphs.some((p) => p.trim().length > 0);
    return hasHeading || hasDate || hasParagraphs;
  };

  const renderSection = (
    section: DiarySectionBlock,
    options: {
      id: string;
      kind: 'introduction' | 'entry' | 'final';
      sectionLabel?: string;
      startOnNewPage: boolean;
      appendEndOrnament?: boolean;
    }
  ) => {
    if (!hasSectionContent(section)) {
      return;
    }

    if (options.startOnNewPage && currentBlocks.length > 0) {
      commitPage();
    } else if (!options.startOnNewPage && currentBlocks.length > 0) {
      // Check if enough room exists for a new entry header + at least 2 body lines
      cursorY += PAGE_LAYOUT.entryTopGap;
    }

    const headingText = section.heading?.trim() ?? '';
    const dateText = section.date?.trim() ?? '';
    const labelText = options.sectionLabel?.trim() ?? '';

    const headingLines = headingText
      ? wrapText(ctx, headingText, headingFont, PAGE_CONTENT_WIDTH)
      : [];
    const dateLines = dateText
      ? wrapText(ctx, dateText, dateFont, PAGE_CONTENT_WIDTH)
      : [];

    // Estimate header block height to avoid orphaned headings at the bottom of a page
    const headerHeight =
      (labelText ? PAGE_LAYOUT.sectionLabelLineHeight + 8 : 0) +
      headingLines.length * PAGE_LAYOUT.headingLineHeight +
      (dateLines.length > 0 ? dateLines.length * PAGE_LAYOUT.dateLineHeight + 6 : 0) +
      PAGE_LAYOUT.ruleHeight +
      PAGE_LAYOUT.afterHeaderGap;

    const minBodyKeepWith = PAGE_LAYOUT.bodyLineHeight * 2;
    ensureSpace(headerHeight + minBodyKeepWith);

    const startPage = pages.length + 1;
    const sectionDisplayTitle =
      headingText || labelText || `Section ${index.length + 1}`;
    currentSectionTitle = sectionDisplayTitle;

    index.push({
      id: options.id,
      label: sectionDisplayTitle,
      date: dateText || undefined,
      section: options.kind,
      startPage,
    });

    if (labelText) {
      currentBlocks.push({
        kind: 'section-label',
        y: cursorY,
        text: labelText.toUpperCase(),
        font: sectionLabelFont,
        color: DIARY_COLORS.softGold,
      });
      currentAccessible.push({ kind: 'section-label', text: labelText });
      cursorY += PAGE_LAYOUT.sectionLabelLineHeight + 6;
    }

    if (headingLines.length > 0) {
      for (const line of headingLines) {
        currentBlocks.push({
          kind: 'heading',
          y: cursorY,
          text: line.text,
          font: headingFont,
          color: DIARY_COLORS.darkBrown,
        });
        cursorY += PAGE_LAYOUT.headingLineHeight;
      }
      currentAccessible.push({ kind: 'heading', text: headingText });
    }

    if (dateLines.length > 0) {
      cursorY += 4;
      for (const line of dateLines) {
        currentBlocks.push({
          kind: 'date',
          y: cursorY,
          text: line.text,
          font: dateFont,
          color: DIARY_COLORS.subtleInk,
        });
        cursorY += PAGE_LAYOUT.dateLineHeight;
      }
      currentAccessible.push({ kind: 'date', text: dateText });
    }

    if (labelText || headingLines.length > 0 || dateLines.length > 0) {
      cursorY += 8;
      currentBlocks.push({ kind: 'rule', y: cursorY });
      currentAccessible.push({ kind: 'rule', text: '' });
      cursorY += PAGE_LAYOUT.ruleHeight + PAGE_LAYOUT.afterHeaderGap - 8;
    }

    const validParagraphs = section.paragraphs.filter((p) => p !== undefined);
    for (let pIndex = 0; pIndex < validParagraphs.length; pIndex += 1) {
      const paragraph = validParagraphs[pIndex];
      const trimmed = paragraph.trim();

      if (!trimmed) {
        if (cursorY > PAGE_LAYOUT.marginTop) {
          cursorY = Math.min(maxY, cursorY + PAGE_LAYOUT.bodyLineHeight * 0.65);
        }
        continue;
      }

      const wrappedLines = wrapText(ctx, paragraph, bodyFont, PAGE_CONTENT_WIDTH);
      let bufferForAccessible: string[] = [];

      for (let lIndex = 0; lIndex < wrappedLines.length; lIndex += 1) {
        const line = wrappedLines[lIndex];

        if (cursorY + PAGE_LAYOUT.bodyLineHeight > maxY) {
          if (bufferForAccessible.length > 0) {
            currentAccessible.push({
              kind: 'paragraph',
              text: bufferForAccessible.join(' ').trim(),
            });
            bufferForAccessible = [];
          }
          commitPage();
          currentSectionTitle = sectionDisplayTitle;
        }

        if (line.text === '') {
          if (bufferForAccessible.length > 0) {
            currentAccessible.push({
              kind: 'paragraph',
              text: bufferForAccessible.join(' ').trim(),
            });
            bufferForAccessible = [];
          }
          cursorY += PAGE_LAYOUT.bodyLineHeight * 0.6;
        } else {
          currentBlocks.push({
            kind: 'paragraph-line',
            y: cursorY,
            text: line.text,
            font: bodyFont,
            color: DIARY_COLORS.darkInk,
          });
          bufferForAccessible.push(line.text);
          cursorY += PAGE_LAYOUT.bodyLineHeight;
        }
      }

      if (bufferForAccessible.length > 0) {
        currentAccessible.push({
          kind: 'paragraph',
          text: bufferForAccessible.join(' ').trim(),
        });
      }

      if (pIndex < validParagraphs.length - 1) {
        cursorY += PAGE_LAYOUT.paragraphGap;
      }
    }

    if (options.appendEndOrnament) {
      const ornamentSpace = 72;
      if (cursorY + ornamentSpace > maxY) {
        commitPage();
        currentSectionTitle = sectionDisplayTitle;
      }
      cursorY += 42;
      currentBlocks.push({ kind: 'end-ornament', y: cursorY });
      cursorY += 30;
    }
  };

  // Page 1 always begins with the Introduction (opening inner page).
  renderSection(content.introduction, {
    id: 'introduction',
    kind: 'introduction',
    sectionLabel: 'Opening',
    startOnNewPage: true,
  });

  // Render each diary entry — entries flow naturally starting on a fresh page
  // when substantial, keeping reading experience clean like a real book.
  content.entries.forEach((entry, idx) => {
    renderSection(entry, {
      id: entry.id || `entry-${idx + 1}`,
      kind: 'entry',
      sectionLabel: `Entry ${idx + 1}`,
      startOnNewPage: true,
    });
  });

  // Final message always closes the diary on its own dedicated section.
  renderSection(content.finalMessage, {
    id: 'final-message',
    kind: 'final',
    sectionLabel: 'Closing',
    startOnNewPage: true,
    appendEndOrnament: true,
  });

  commitPage(pages.length === 0);

  return {
    pages,
    totalPages: pages.length,
    index,
    totalWords: countWords(content),
  };
}

/**
 * Generates a blank filler page used when a spread has an unpaired side
 * (e.g., last page lands on the left side of a spread).
 */
export function createBlankPage(pageNumber: number): PaginatedPage {
  return {
    pageNumber,
    blocks: [],
    accessibleBlocks: [],
    sectionTitle: '',
    isBlank: true,
  };
}

/**
 * Returns total physical 2-page spreads when Spread 0 has:
 *   Left = inside front cover endpaper (null page)
 *   Right = Page 1
 * Spread k (k >= 1) has:
 *   Left = Page (2 * k)
 *   Right = Page (2 * k + 1)
 */
export function getTotalSpreads(totalPages: number): number {
  if (totalPages <= 1) return 1;
  return Math.floor(totalPages / 2) + 1;
}

export function getSpreadForPage(pageNumber: number): number {
  const clamped = Math.max(1, pageNumber);
  if (clamped === 1) return 0;
  return Math.floor(clamped / 2);
}

export function getPagesForSpread(
  spreadIndex: number,
  pages: PaginatedPage[]
): { leftPage: PaginatedPage | null; rightPage: PaginatedPage | null } {
  const total = pages.length;
  if (spreadIndex <= 0) {
    return {
      leftPage: null, // Inside front cover endpaper
      rightPage: pages[0] ?? createBlankPage(1),
    };
  }
  const leftNumber = spreadIndex * 2;
  const rightNumber = spreadIndex * 2 + 1;
  return {
    leftPage: leftNumber <= total ? pages[leftNumber - 1] : null,
    rightPage: rightNumber <= total ? pages[rightNumber - 1] : null,
  };
}
