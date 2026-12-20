import type { DiaryContent } from '../types/diary';

const STORAGE_KEY = 'anika-3d-diary-content-v1';

export function loadSavedDiaryContent(fallback: DiaryContent): {
  content: DiaryContent;
  isCustomized: boolean;
} {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { content: fallback, isCustomized: false };
    }
    const parsed = JSON.parse(raw) as Partial<DiaryContent>;
    if (
      typeof parsed !== 'object' ||
      parsed === null ||
      typeof parsed.diaryTitle !== 'string' ||
      !parsed.introduction ||
      !Array.isArray(parsed.entries) ||
      !parsed.finalMessage
    ) {
      return { content: fallback, isCustomized: false };
    }

    return {
      content: {
        diaryTitle: parsed.diaryTitle,
        openingInstruction:
          typeof parsed.openingInstruction === 'string'
            ? parsed.openingInstruction
            : fallback.openingInstruction,
        introduction: {
          heading: parsed.introduction.heading ?? '',
          date: parsed.introduction.date ?? '',
          paragraphs: Array.isArray(parsed.introduction.paragraphs)
            ? parsed.introduction.paragraphs
            : [''],
        },
        entries: parsed.entries.map((entry, idx) => ({
          id: entry.id || `entry-${idx + 1}`,
          heading: entry.heading ?? '',
          date: entry.date ?? '',
          paragraphs: Array.isArray(entry.paragraphs) ? entry.paragraphs : [''],
        })),
        finalMessage: {
          heading: parsed.finalMessage.heading ?? '',
          date: parsed.finalMessage.date ?? '',
          paragraphs: Array.isArray(parsed.finalMessage.paragraphs)
            ? parsed.finalMessage.paragraphs
            : [''],
        },
        musicConfiguration: {
          ...fallback.musicConfiguration,
          ...(parsed.musicConfiguration ?? {}),
        },
      },
      isCustomized: true,
    };
  } catch {
    return { content: fallback, isCustomized: false };
  }
}

export function saveDiaryContent(content: DiaryContent): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    return true;
  } catch {
    return false;
  }
}

export function clearSavedDiaryContent(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors gracefully.
  }
}

export function formatDiaryContentAsTypeScript(content: DiaryContent): string {
  const serialized = JSON.stringify(content, null, 2);
  return `import type { DiaryContent } from '../types/diary';

/**
 * Exported from the Anika 3D Personal Diary editor.
 * Replace src/data/diaryContent.ts with this file to make your edits permanent.
 */
export const diaryContent: DiaryContent = ${serialized};
`;
}

export function downloadDiaryContentFile(content: DiaryContent): void {
  const source = formatDiaryContentAsTypeScript(content);
  const blob = new Blob([source], { type: 'text/typescript;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'diaryContent.ts';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
