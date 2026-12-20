import * as THREE from 'three';
import { DIARY_COLORS, PAGE_LAYOUT } from '../constants/diaryLayout';
import type { PaginatedPage } from '../types/diary';

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Generates and caches high-DPI cream paper CanvasTextures with exact
 * typography matching src/utils/paginateDiary.ts so text never clips.
 */
export class PageTextureCache {
  private readonly basePaperCanvas: HTMLCanvasElement;
  private readonly endpaperCanvas: HTMLCanvasElement;
  private readonly maxAnisotropy: number;
  private readonly cache = new Map<string, THREE.CanvasTexture>();
  private readonly maxEntries = 20;

  constructor(maxAnisotropy: number) {
    this.maxAnisotropy = maxAnisotropy;
    this.basePaperCanvas = this.createBasePaperCanvas();
    this.endpaperCanvas = this.createEndpaperCanvas();
  }

  private createBasePaperCanvas(): HTMLCanvasElement {
    const { width, height } = PAGE_LAYOUT;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d')!;
    const rng = mulberry32(2026);

    // Warm cream aged base
    ctx.fillStyle = DIARY_COLORS.creamPaper;
    ctx.fillRect(0, 0, width, height);

    // Subtle warm paper radial aging
    const ageGrad = ctx.createRadialGradient(
      width * 0.5,
      height * 0.48,
      width * 0.22,
      width * 0.5,
      height * 0.5,
      height * 0.68
    );
    ageGrad.addColorStop(0, 'rgba(255, 250, 238, 0.28)');
    ageGrad.addColorStop(0.75, 'rgba(225, 205, 168, 0.08)');
    ageGrad.addColorStop(1, 'rgba(176, 146, 102, 0.28)');
    ctx.fillStyle = ageGrad;
    ctx.fillRect(0, 0, width, height);

    // Subtle organic paper grain & fibers
    for (let i = 0; i < 4200; i += 1) {
      const x = rng() * width;
      const y = rng() * height;
      const size = 0.8 + rng() * 1.8;
      ctx.fillStyle =
        rng() > 0.5
          ? `rgba(128, 102, 68, ${0.025 + rng() * 0.035})`
          : `rgba(255, 250, 240, ${0.04 + rng() * 0.05})`;
      ctx.fillRect(x, y, size, size);
    }

    for (let i = 0; i < 360; i += 1) {
      const x = rng() * width;
      const y = rng() * height;
      const len = 4 + rng() * 16;
      const ang = rng() * Math.PI * 2;
      ctx.strokeStyle =
        rng() > 0.45
          ? 'rgba(148, 118, 82, 0.05)'
          : 'rgba(255, 252, 244, 0.08)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
      ctx.stroke();
    }

    return canvas;
  }

  private createEndpaperCanvas(): HTMLCanvasElement {
    const { width, height } = PAGE_LAYOUT;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d')!;

    ctx.drawImage(this.basePaperCanvas, 0, 0);

    // Slightly warmer antique cream tone for inner front endpaper
    ctx.fillStyle = 'rgba(196, 168, 124, 0.14)';
    ctx.fillRect(0, 0, width, height);

    // Subtle vintage geometric diamond border frame
    ctx.strokeStyle = 'rgba(166, 130, 68, 0.46)';
    ctx.lineWidth = 2.4;
    ctx.strokeRect(72, 72, width - 144, height - 144);
    ctx.lineWidth = 1.2;
    ctx.strokeRect(86, 86, width - 172, height - 172);

    // Delicate inner spine shadow on right side (left-hand paste-down)
    const gutter = ctx.createLinearGradient(width - 135, 0, width, 0);
    gutter.addColorStop(0, 'rgba(60, 36, 20, 0)');
    gutter.addColorStop(0.7, 'rgba(60, 36, 20, 0.10)');
    gutter.addColorStop(1, 'rgba(42, 24, 12, 0.30)');
    ctx.fillStyle = gutter;
    ctx.fillRect(width - 135, 0, 135, height);

    // Tiny subtle gold ornament centered (no invented messages)
    const cx = width * 0.5;
    const cy = height * 0.5;
    ctx.strokeStyle = 'rgba(166, 130, 68, 0.52)';
    ctx.fillStyle = 'rgba(166, 130, 68, 0.52)';
    ctx.lineWidth = 1.8;

    ctx.beginPath();
    ctx.moveTo(cx - 110, cy);
    ctx.lineTo(cx - 22, cy);
    ctx.moveTo(cx + 22, cy);
    ctx.lineTo(cx + 110, cy);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx, cy - 10);
    ctx.lineTo(cx + 10, cy);
    ctx.lineTo(cx, cy + 10);
    ctx.lineTo(cx - 10, cy);
    ctx.closePath();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, 3, 0, Math.PI * 2);
    ctx.fill();

    return canvas;
  }

  public getEndpaperTexture(): THREE.CanvasTexture {
    const key = '__endpaper__';
    const existing = this.cache.get(key);
    if (existing) return existing;

    const tex = new THREE.CanvasTexture(this.endpaperCanvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = this.maxAnisotropy;
    tex.needsUpdate = true;
    this.cache.set(key, tex);
    return tex;
  }

  public getPageTexture(
    page: PaginatedPage | null,
    side: 'left' | 'right',
    totalPages: number,
    revision: number
  ): THREE.CanvasTexture {
    if (!page) {
      return this.getEndpaperTexture();
    }

    const key = `${revision}:${side}:${page.pageNumber}:${page.isBlank ? 'b' : 'p'}:${totalPages}`;
    const existing = this.cache.get(key);
    if (existing) {
      // Refresh LRU order
      this.cache.delete(key);
      this.cache.set(key, existing);
      return existing;
    }

    const { width, height } = PAGE_LAYOUT;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d')!;

    ctx.drawImage(this.basePaperCanvas, 0, 0);

    // Subtle gutter shadow along the spine side + light edge rim
    if (side === 'left') {
      const gutter = ctx.createLinearGradient(width - 140, 0, width, 0);
      gutter.addColorStop(0, 'rgba(54, 34, 18, 0)');
      gutter.addColorStop(0.68, 'rgba(54, 34, 18, 0.08)');
      gutter.addColorStop(1, 'rgba(40, 22, 10, 0.27)');
      ctx.fillStyle = gutter;
      ctx.fillRect(width - 140, 0, 140, height);

      const outerEdge = ctx.createLinearGradient(0, 0, 28, 0);
      outerEdge.addColorStop(0, 'rgba(130, 98, 56, 0.16)');
      outerEdge.addColorStop(1, 'rgba(130, 98, 56, 0)');
      ctx.fillStyle = outerEdge;
      ctx.fillRect(0, 0, 28, height);
    } else {
      const gutter = ctx.createLinearGradient(0, 0, 140, 0);
      gutter.addColorStop(0, 'rgba(40, 22, 10, 0.27)');
      gutter.addColorStop(0.32, 'rgba(54, 34, 18, 0.08)');
      gutter.addColorStop(1, 'rgba(54, 34, 18, 0)');
      ctx.fillStyle = gutter;
      ctx.fillRect(0, 0, 140, height);

      const outerEdge = ctx.createLinearGradient(width - 28, 0, width, 0);
      outerEdge.addColorStop(0, 'rgba(130, 98, 56, 0)');
      outerEdge.addColorStop(1, 'rgba(130, 98, 56, 0.16)');
      ctx.fillStyle = outerEdge;
      ctx.fillRect(width - 28, 0, 28, height);
    }

    // Subtle inset hairline book page border
    const leftMargin =
      side === 'left' ? PAGE_LAYOUT.marginOuter : PAGE_LAYOUT.marginInner;
    const rightMargin =
      side === 'left' ? PAGE_LAYOUT.marginInner : PAGE_LAYOUT.marginOuter;
    const contentWidth = width - leftMargin - rightMargin;
    const contentCenterX = leftMargin + contentWidth / 2;

    if (!page.isBlank) {
      ctx.strokeStyle = 'rgba(182, 148, 86, 0.22)';
      ctx.lineWidth = 1.1;
      ctx.strokeRect(
        leftMargin - 30,
        PAGE_LAYOUT.marginTop - 42,
        contentWidth + 60,
        height - PAGE_LAYOUT.marginTop - PAGE_LAYOUT.marginBottom + 94
      );

      // Draw pre-measured layout blocks exactly where paginator placed them
      ctx.textBaseline = 'top';
      ctx.textAlign = 'left';

      for (const block of page.blocks) {
        if (block.kind === 'rule') {
          const lineY = block.y + 8;
          ctx.strokeStyle = 'rgba(182, 146, 82, 0.65)';
          ctx.fillStyle = DIARY_COLORS.antiqueGold;
          ctx.lineWidth = 1.5;

          ctx.beginPath();
          ctx.moveTo(leftMargin, lineY);
          ctx.lineTo(contentCenterX - 18, lineY);
          ctx.moveTo(contentCenterX + 18, lineY);
          ctx.lineTo(leftMargin + contentWidth, lineY);
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(contentCenterX, lineY - 5.5);
          ctx.lineTo(contentCenterX + 5.5, lineY);
          ctx.lineTo(contentCenterX, lineY + 5.5);
          ctx.lineTo(contentCenterX - 5.5, lineY);
          ctx.closePath();
          ctx.fill();
          continue;
        }

        if (block.kind === 'end-ornament') {
          const oy = block.y;
          ctx.strokeStyle = 'rgba(176, 138, 72, 0.68)';
          ctx.fillStyle = 'rgba(176, 138, 72, 0.68)';
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(contentCenterX - 90, oy);
          ctx.lineTo(contentCenterX - 24, oy);
          ctx.moveTo(contentCenterX + 24, oy);
          ctx.lineTo(contentCenterX + 90, oy);
          ctx.stroke();

          [-12, 0, 12].forEach((dx, i) => {
            const s = i === 1 ? 6 : 3.5;
            ctx.beginPath();
            ctx.moveTo(contentCenterX + dx, oy - s);
            ctx.lineTo(contentCenterX + dx + s, oy);
            ctx.lineTo(contentCenterX + dx, oy + s);
            ctx.lineTo(contentCenterX + dx - s, oy);
            ctx.closePath();
            ctx.fill();
          });
          continue;
        }

        ctx.font = block.font;
        ctx.fillStyle = block.color;
        if (block.kind === 'section-label') {
          // Subtle wide tracking for small uppercase label
          const chars = block.text.split('');
          let drawX = leftMargin;
          for (const ch of chars) {
            ctx.fillText(ch, drawX, block.y);
            drawX += ctx.measureText(ch).width + 3.2;
          }
        } else {
          ctx.fillText(block.text, leftMargin, block.y);
        }
      }

      // Synchronized page footer
      ctx.font = `italic 500 ${PAGE_LAYOUT.footerFontSize}px ${PAGE_LAYOUT.bodyFontFamily}`;
      ctx.fillStyle = 'rgba(94, 75, 59, 0.76)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const label = `${page.pageNumber}`;
      ctx.fillText(label, contentCenterX, PAGE_LAYOUT.footerY);

      ctx.strokeStyle = 'rgba(182, 146, 82, 0.48)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(contentCenterX - 58, PAGE_LAYOUT.footerY);
      ctx.lineTo(contentCenterX - 28, PAGE_LAYOUT.footerY);
      ctx.moveTo(contentCenterX + 28, PAGE_LAYOUT.footerY);
      ctx.lineTo(contentCenterX + 58, PAGE_LAYOUT.footerY);
      ctx.stroke();
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = this.maxAnisotropy;
    texture.needsUpdate = true;

    this.cache.set(key, texture);
    if (this.cache.size > this.maxEntries) {
      const oldestKey = this.cache.keys().next().value;
      if (oldestKey && oldestKey !== '__endpaper__') {
        const oldTex = this.cache.get(oldestKey);
        oldTex?.dispose();
        this.cache.delete(oldestKey);
      }
    }

    return texture;
  }

  public clearPages(): void {
    for (const [key, tex] of this.cache.entries()) {
      if (key === '__endpaper__') continue;
      tex.dispose();
      this.cache.delete(key);
    }
  }

  public dispose(): void {
    for (const tex of this.cache.values()) {
      tex.dispose();
    }
    this.cache.clear();
  }
}
