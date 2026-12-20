/**
 * Shared visual palette and page typography layout constants.
 * Both the pagination engine and the 3D CanvasTexture renderer consume
 * these exact values so text never overflows or clips off a page.
 */

export const DIARY_COLORS = {
  darkBrown: '#3B2418',
  leatherBrown: '#5A3825',
  antiqueGold: '#C6A15B',
  creamPaper: '#F1E5CC',
  darkInk: '#251A12',
  subtleInk: '#5A4535',
  softGold: '#A98749',
  deskDark: '#1A110C',
  deskMid: '#281A12',
} as const;

export const PAGE_LAYOUT = {
  /** Offscreen texture resolution for each printed page face */
  width: 1024,
  height: 1408,

  /** Physical proportions in Three.js world units */
  worldWidth: 2.15,
  worldHeight: 2.956, // 2.15 * (1408 / 1024)

  /** Margins (px) */
  marginTop: 118,
  marginBottom: 124,
  marginInner: 122, // spine side — slightly wider for natural book gutter
  marginOuter: 96,

  /** Footer baseline for page number */
  footerY: 1326,

  /** Typography — paired with Google Fonts & classic system serif fallbacks */
  bodyFontFamily: '"EB Garamond", Georgia, "Times New Roman", serif',
  displayFontFamily: '"Cormorant Garamond", Georgia, "Times New Roman", serif',

  sectionLabelFontSize: 22,
  sectionLabelLineHeight: 34,

  headingFontSize: 44,
  headingLineHeight: 54,

  dateFontSize: 25,
  dateLineHeight: 36,

  bodyFontSize: 31,
  bodyLineHeight: 49,

  paragraphGap: 24,
  entryTopGap: 54,
  ruleHeight: 26,
  afterHeaderGap: 22,
  footerFontSize: 25,
} as const;

export const PAGE_CONTENT_WIDTH =
  PAGE_LAYOUT.width - PAGE_LAYOUT.marginInner - PAGE_LAYOUT.marginOuter;

export const PAGE_CONTENT_HEIGHT =
  PAGE_LAYOUT.height - PAGE_LAYOUT.marginTop - PAGE_LAYOUT.marginBottom;
