export interface DiarySectionBlock {
  heading?: string;
  date?: string;
  paragraphs: string[];
}

export interface DiaryEntry extends DiarySectionBlock {
  id: string;
}

export interface MusicConfiguration {
  /** Local path served from /public — defaults to /audio/background-music.mp3 */
  src: string;
  /** Optional display label for the music control */
  title: string;
  /** Volume between 0 and 1 */
  defaultVolume: number;
  /** Whether the audio should loop continuously */
  loop: boolean;
}

export interface DiaryContent {
  /** Exact title embossed on the front leather cover */
  diaryTitle: string;
  /** Short configurable instruction shown before opening the diary */
  openingInstruction: string;
  /** Opening section displayed on the first inner page */
  introduction: DiarySectionBlock;
  /** Ordered list of diary entries — supports unlimited entries & pages */
  entries: DiaryEntry[];
  /** Closing section appended at the end of the diary */
  finalMessage: DiarySectionBlock;
  /** Background audio configuration */
  musicConfiguration: MusicConfiguration;
}

export type PageBlock =
  | {
      kind: 'section-label';
      y: number;
      text: string;
      font: string;
      color: string;
    }
  | {
      kind: 'heading';
      y: number;
      text: string;
      font: string;
      color: string;
    }
  | {
      kind: 'date';
      y: number;
      text: string;
      font: string;
      color: string;
    }
  | {
      kind: 'rule';
      y: number;
    }
  | {
      kind: 'paragraph-line';
      y: number;
      text: string;
      font: string;
      color: string;
    }
  | {
      kind: 'end-ornament';
      y: number;
    };

export interface PaginatedPage {
  /** 1-based page number */
  pageNumber: number;
  /** Pre-laid-out drawing commands guaranteed to fit inside page margins */
  blocks: PageBlock[];
  /** Plain-text content used for accessible reading view */
  accessibleBlocks: Array<{
    kind: 'section-label' | 'heading' | 'date' | 'paragraph' | 'rule';
    text: string;
  }>;
  /** Section header shown subtly in jump menu / status */
  sectionTitle: string;
  /** Whether this page is intentionally blank (used as trailing verso/recto filler) */
  isBlank?: boolean;
}

export interface DiaryIndexItem {
  id: string;
  label: string;
  date?: string;
  section: 'introduction' | 'entry' | 'final';
  startPage: number;
}

export interface PaginationResult {
  pages: PaginatedPage[];
  totalPages: number;
  index: DiaryIndexItem[];
  totalWords: number;
}
