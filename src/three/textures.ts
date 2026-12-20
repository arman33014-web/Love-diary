import * as THREE from 'three';
import { DIARY_COLORS, PAGE_LAYOUT } from '../constants/diaryLayout';

export interface LeatherTextureBundle {
  plainMap: THREE.CanvasTexture;
  frontMap: THREE.CanvasTexture;
  frontMetalnessMap: THREE.CanvasTexture;
  frontRoughnessMap: THREE.CanvasTexture;
  frontBumpMap: THREE.CanvasTexture;
  plainBumpMap: THREE.CanvasTexture;
  plainRoughnessMap: THREE.CanvasTexture;
  spineMap: THREE.CanvasTexture;
  spineMetalnessMap: THREE.CanvasTexture;
  spineBumpMap: THREE.CanvasTexture;
  dispose: () => void;
}

export interface GildedEdgeBundle {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  dispose: () => void;
}

export interface DeskTextureBundle {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  dispose: () => void;
}

/** Deterministic PRNG so procedural grain looks authentic & stable across renders */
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

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not create 2D canvas context for procedural texture.');
  }
  return [canvas, ctx];
}

function configureTexture(
  canvas: HTMLCanvasElement,
  isColor: boolean,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates seamless pebbled vintage brown leather albedo, bump, and roughness canvases.
 */
function buildLeatherBase(w: number, h: number, seed: number) {
  const rng = mulberry32(seed);
  const [albedoCanvas, aCtx] = makeCanvas(w, h);
  const [bumpCanvas, bCtx] = makeCanvas(w, h);
  const [roughCanvas, rCtx] = makeCanvas(w, h);

  // Rich vintage brown base gradient
  const baseGrad = aCtx.createLinearGradient(0, 0, w, h);
  baseGrad.addColorStop(0, '#4A2D1E');
  baseGrad.addColorStop(0.42, DIARY_COLORS.leatherBrown);
  baseGrad.addColorStop(0.75, '#462A1B');
  baseGrad.addColorStop(1, DIARY_COLORS.darkBrown);
  aCtx.fillStyle = baseGrad;
  aCtx.fillRect(0, 0, w, h);

  // Base bump & roughness
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, w, h);
  rCtx.fillStyle = '#C8C8C8';
  rCtx.fillRect(0, 0, w, h);

  // Organic warm/dark mottling patches (aging patina)
  for (let i = 0; i < 65; i += 1) {
    const cx = rng() * w;
    const cy = rng() * h;
    const radius = 60 + rng() * 210;
    const lighter = rng() > 0.45;
    const grad = aCtx.createRadialGradient(cx, cy, 4, cx, cy, radius);
    grad.addColorStop(
      0,
      lighter ? 'rgba(116, 73, 46, 0.16)' : 'rgba(32, 17, 10, 0.22)'
    );
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    aCtx.fillStyle = grad;
    aCtx.beginPath();
    aCtx.arc(cx, cy, radius, 0, Math.PI * 2);
    aCtx.fill();

    const rGrad = rCtx.createRadialGradient(cx, cy, 4, cx, cy, radius);
    rGrad.addColorStop(
      0,
      lighter ? 'rgba(165, 165, 165, 0.18)' : 'rgba(225, 225, 225, 0.16)'
    );
    rGrad.addColorStop(1, 'rgba(195, 195, 195, 0)');
    rCtx.fillStyle = rGrad;
    rCtx.beginPath();
    rCtx.arc(cx, cy, radius, 0, Math.PI * 2);
    rCtx.fill();
  }

  // Pebbled leather grain cells
  const cellCount = Math.floor((w * h) / 145);
  for (let i = 0; i < cellCount; i += 1) {
    const x = rng() * w;
    const y = rng() * h;
    const rx = 2.6 + rng() * 4.8;
    const ry = 2.2 + rng() * 4.0;
    const rot = rng() * Math.PI;
    const shade = rng();

    // Pore crease (dark shadow ring)
    aCtx.save();
    aCtx.translate(x, y);
    aCtx.rotate(rot);
    aCtx.fillStyle =
      shade > 0.5 ? 'rgba(28, 14, 8, 0.20)' : 'rgba(122, 78, 49, 0.10)';
    aCtx.beginPath();
    aCtx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    aCtx.fill();

    // Tiny raised pebble highlight
    aCtx.fillStyle = `rgba(110, 70, 44, ${0.06 + rng() * 0.08})`;
    aCtx.beginPath();
    aCtx.ellipse(-rx * 0.18, -ry * 0.18, rx * 0.55, ry * 0.52, 0, 0, Math.PI * 2);
    aCtx.fill();
    aCtx.restore();

    // Matching bump pebble
    bCtx.save();
    bCtx.translate(x, y);
    bCtx.rotate(rot);
    bCtx.fillStyle = `rgba(${Math.floor(145 + rng() * 65)}, ${Math.floor(145 + rng() * 65)}, ${Math.floor(145 + rng() * 65)}, 0.45)`;
    bCtx.beginPath();
    bCtx.ellipse(0, 0, rx * 0.9, ry * 0.9, 0, 0, Math.PI * 2);
    bCtx.fill();
    bCtx.restore();

    // Slightly smoother tops on pebbles
    rCtx.save();
    rCtx.translate(x, y);
    rCtx.rotate(rot);
    rCtx.fillStyle = 'rgba(148, 148, 148, 0.16)';
    rCtx.beginPath();
    rCtx.ellipse(0, 0, rx * 0.72, ry * 0.72, 0, 0, Math.PI * 2);
    rCtx.fill();
    rCtx.restore();
  }

  // Fine hairline vintage leather creases
  for (let i = 0; i < 42; i += 1) {
    const x1 = rng() * w;
    const y1 = rng() * h;
    const angle = (rng() - 0.5) * Math.PI;
    const len = 40 + rng() * 140;
    const x2 = x1 + Math.cos(angle) * len;
    const y2 = y1 + Math.sin(angle) * len;
    const cx = (x1 + x2) / 2 + (rng() - 0.5) * 32;
    const cy = (y1 + y2) / 2 + (rng() - 0.5) * 32;

    aCtx.strokeStyle = 'rgba(26, 13, 7, 0.18)';
    aCtx.lineWidth = 0.8 + rng() * 1.1;
    aCtx.beginPath();
    aCtx.moveTo(x1, y1);
    aCtx.quadraticCurveTo(cx, cy, x2, y2);
    aCtx.stroke();

    bCtx.strokeStyle = 'rgba(65, 65, 65, 0.35)';
    bCtx.lineWidth = 1.2;
    bCtx.beginPath();
    bCtx.moveTo(x1, y1);
    bCtx.quadraticCurveTo(cx, cy, x2, y2);
    bCtx.stroke();
  }

  // Subtle burnished edge vignette (like a well-loved antique book)
  const vig = aCtx.createRadialGradient(
    w * 0.48,
    h * 0.46,
    w * 0.25,
    w * 0.5,
    h * 0.5,
    h * 0.65
  );
  vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vig.addColorStop(1, 'rgba(22, 11, 6, 0.55)');
  aCtx.fillStyle = vig;
  aCtx.fillRect(0, 0, w, h);

  return { albedoCanvas, bumpCanvas, roughCanvas };
}

function drawCornerFlourish(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  sx: number,
  sy: number,
  strokeStyle: string | CanvasGradient,
  lineWidth: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sx, sy);
  ctx.strokeStyle = strokeStyle;
  ctx.fillStyle = strokeStyle;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Outer bracket arcs
  ctx.beginPath();
  ctx.moveTo(0, 88);
  ctx.lineTo(0, 0);
  ctx.lineTo(88, 0);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(14, 70);
  ctx.lineTo(14, 14);
  ctx.lineTo(70, 14);
  ctx.stroke();

  // Inner antique scroll curve
  ctx.beginPath();
  ctx.moveTo(14, 52);
  ctx.bezierCurveTo(34, 48, 48, 34, 52, 14);
  ctx.stroke();

  // Delicate diagonal flourish & diamond finial
  ctx.beginPath();
  ctx.moveTo(14, 14);
  ctx.lineTo(38, 38);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(42, 34);
  ctx.lineTo(50, 42);
  ctx.lineTo(42, 50);
  ctx.lineTo(34, 42);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function wrapCoverTitle(
  ctx: CanvasRenderingContext2D,
  title: string,
  maxWidth: number
): string[] {
  const words = title.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return ['Specially For You, Anika'];

  // Preserve a graceful classic book-cover break for the default title
  if (title.trim() === 'Specially For You, Anika') {
    return ['Specially', 'For You,', 'Anika'];
  }

  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (current && ctx.measureText(candidate).width > maxWidth) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Generates the full PBR leather cover texture suite including embossed
 * antique gold border tooling, corner flourishes, raised spine ribs, and
 * exact embossed golden cover lettering.
 */
export function createLeatherTextures(
  diaryTitle: string,
  maxAnisotropy: number
): LeatherTextureBundle {
  const w = 1024;
  const h = 1408;

  // Base leather for back cover & spine
  const plain = buildLeatherBase(w, h, 4219);
  const plainMap = configureTexture(plain.albedoCanvas, true, maxAnisotropy);
  const plainBumpMap = configureTexture(plain.bumpCanvas, false, maxAnisotropy);
  const plainRoughnessMap = configureTexture(plain.roughCanvas, false, maxAnisotropy);

  // Clone base leather for front cover so gold embossing can layer cleanly
  const [frontCanvas, fCtx] = makeCanvas(w, h);
  fCtx.drawImage(plain.albedoCanvas, 0, 0);

  const [frontBumpCanvas, fbCtx] = makeCanvas(w, h);
  fbCtx.drawImage(plain.bumpCanvas, 0, 0);

  const [frontRoughCanvas, frCtx] = makeCanvas(w, h);
  frCtx.drawImage(plain.roughCanvas, 0, 0);

  const [frontMetalCanvas, fmCtx] = makeCanvas(w, h);
  fmCtx.fillStyle = '#0D0D0D'; // leather is nearly non-metallic
  fmCtx.fillRect(0, 0, w, h);

  // Subtle recessed spine-crease blind deboss along the left cover edge
  const creaseGrad = fCtx.createLinearGradient(0, 0, 125, 0);
  creaseGrad.addColorStop(0, 'rgba(18, 9, 4, 0.42)');
  creaseGrad.addColorStop(0.58, 'rgba(18, 9, 4, 0.08)');
  creaseGrad.addColorStop(0.68, 'rgba(18, 9, 4, 0.48)');
  creaseGrad.addColorStop(0.76, 'rgba(116, 74, 46, 0.22)');
  creaseGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  fCtx.fillStyle = creaseGrad;
  fCtx.fillRect(0, 0, 125, h);

  fbCtx.fillStyle = 'rgba(40, 40, 40, 0.65)';
  fbCtx.fillRect(78, 0, 10, h);

  // Gold foil gradient
  const goldGrad = fCtx.createLinearGradient(120, 180, w - 120, h - 180);
  goldGrad.addColorStop(0, '#DFBE74');
  goldGrad.addColorStop(0.32, DIARY_COLORS.antiqueGold);
  goldGrad.addColorStop(0.58, '#E3C681');
  goldGrad.addColorStop(0.84, '#B38D48');
  goldGrad.addColorStop(1, '#D6B46A');

  const drawFrameBorders = (
    ctx: CanvasRenderingContext2D,
    stroke: string | CanvasGradient,
    outerOffset: number,
    innerOffset: number,
    lwOuter: number,
    lwInner: number
  ) => {
    const leftPad = 48; // extra clearance on spine side
    const x1 = outerOffset + leftPad;
    const y1 = outerOffset;
    const w1 = w - outerOffset * 2 - leftPad;
    const h1 = h - outerOffset * 2;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lwOuter;
    ctx.strokeRect(x1, y1, w1, h1);

    const x2 = innerOffset + leftPad;
    const y2 = innerOffset;
    const w2 = w - innerOffset * 2 - leftPad;
    const h2 = h - innerOffset * 2;
    ctx.lineWidth = lwInner;
    ctx.strokeRect(x2, y2, w2, h2);

    // Corner flourishes
    drawCornerFlourish(ctx, x2 + 10, y2 + 10, 1, 1, stroke, lwInner * 0.9);
    drawCornerFlourish(ctx, x2 + w2 - 10, y2 + 10, -1, 1, stroke, lwInner * 0.9);
    drawCornerFlourish(ctx, x2 + 10, y2 + h2 - 10, 1, -1, stroke, lwInner * 0.9);
    drawCornerFlourish(ctx, x2 + w2 - 10, y2 + h2 - 10, -1, -1, stroke, lwInner * 0.9);
  };

  // Recessed deboss shadow under gold frame
  fCtx.save();
  fCtx.translate(2, 3);
  drawFrameBorders(fCtx, 'rgba(18, 9, 4, 0.72)', 72, 92, 5.5, 2.8);
  fCtx.restore();

  // Foil border itself
  drawFrameBorders(fCtx, goldGrad, 72, 92, 4.5, 2.4);
  drawFrameBorders(fmCtx, '#E8E8E8', 72, 92, 5, 3);
  drawFrameBorders(frCtx, '#3D3D3D', 72, 92, 5, 3);
  drawFrameBorders(fbCtx, '#303030', 72, 92, 7.5, 5);
  drawFrameBorders(fbCtx, '#DCDCDC', 72, 92, 3.2, 2);

  // Subtle decorative horizontal center plaque rules around title
  const centerX = w * 0.5 + 24;
  const centerY = h * 0.44;
  const drawOrnamentRule = (
    ctx: CanvasRenderingContext2D,
    y: number,
    halfLen: number,
    color: string | CanvasGradient,
    lw: number
  ) => {
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(centerX - halfLen, y);
    ctx.lineTo(centerX - 18, y);
    ctx.moveTo(centerX + 18, y);
    ctx.lineTo(centerX + halfLen, y);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(centerX, y - 7);
    ctx.lineTo(centerX + 7, y);
    ctx.lineTo(centerX, y + 7);
    ctx.lineTo(centerX - 7, y);
    ctx.closePath();
    ctx.fill();
  };

  // Embossed cover title ("Specially For You, Anika")
  const titleFontSize = 90;
  const titleLineHeight = 112;
  const titleFont = `600 ${titleFontSize}px ${PAGE_LAYOUT.displayFontFamily}`;
  fCtx.font = titleFont;
  const lines = wrapCoverTitle(fCtx, diaryTitle, w - 310);

  const totalTitleH = lines.length * titleLineHeight;
  const topRuleY = centerY - totalTitleH / 2 - 58;
  const bottomRuleY = centerY + totalTitleH / 2 + 44;

  // Shadow rules
  fCtx.save();
  fCtx.translate(1.5, 2.5);
  drawOrnamentRule(fCtx, topRuleY, 175, 'rgba(18, 9, 4, 0.78)', 3.5);
  drawOrnamentRule(fCtx, bottomRuleY, 175, 'rgba(18, 9, 4, 0.78)', 3.5);
  fCtx.restore();

  // Gold rules & PBR maps
  drawOrnamentRule(fCtx, topRuleY, 175, goldGrad, 2.6);
  drawOrnamentRule(fCtx, bottomRuleY, 175, goldGrad, 2.6);
  drawOrnamentRule(fmCtx, topRuleY, 175, '#E6E6E6', 3.4);
  drawOrnamentRule(fmCtx, bottomRuleY, 175, '#E6E6E6', 3.4);
  drawOrnamentRule(frCtx, topRuleY, 175, '#3A3A3A', 3.4);
  drawOrnamentRule(frCtx, bottomRuleY, 175, '#3A3A3A', 3.4);
  drawOrnamentRule(fbCtx, topRuleY, 175, '#2E2E2E', 5);
  drawOrnamentRule(fbCtx, bottomRuleY, 175, '#2E2E2E', 5);

  const drawTitleText = (
    ctx: CanvasRenderingContext2D,
    fill: string | CanvasGradient,
    offsetX = 0,
    offsetY = 0,
    lineSize = titleFontSize
  ) => {
    ctx.font = `600 ${lineSize}px ${PAGE_LAYOUT.displayFontFamily}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = fill;

    lines.forEach((line, idx) => {
      const y = centerY - totalTitleH / 2 + (idx + 0.5) * titleLineHeight;
      // Slightly emphasize the final name line when using the classic 3-line layout
      const isNameLine =
        lines.length === 3 && idx === 2 && line.toLowerCase() === 'anika';
      if (isNameLine) {
        ctx.font = `700 ${Math.round(lineSize * 1.18)}px ${PAGE_LAYOUT.displayFontFamily}`;
      } else {
        ctx.font = `600 ${lineSize}px ${PAGE_LAYOUT.displayFontFamily}`;
      }
      ctx.fillText(line, centerX + offsetX, y + offsetY);
    });
  };

  // Recessed blind-deboss shadow
  drawTitleText(fCtx, 'rgba(16, 8, 4, 0.85)', 2.5, 4);
  // Subtle dark gold rim
  drawTitleText(fCtx, '#8E6D33', 1, 1.5);
  // Primary antique gold foil
  drawTitleText(fCtx, goldGrad, 0, 0);
  // Upper-left specular gold highlight edge
  drawTitleText(fCtx, 'rgba(255, 240, 196, 0.35)', -0.8, -0.8);

  // PBR masks for real metallic embossed title reflections
  drawTitleText(fmCtx, '#EFEFEF', 0, 0);
  drawTitleText(frCtx, '#353535', 0, 0);
  drawTitleText(fbCtx, '#202020', 1.5, 2.5);
  drawTitleText(fbCtx, '#E8E8E8', 0, 0);

  // Subtle decorative lozenge near bottom center
  const emblemY = h - 220;
  fCtx.save();
  fCtx.strokeStyle = 'rgba(198, 161, 91, 0.78)';
  fCtx.fillStyle = goldGrad;
  fCtx.lineWidth = 2;
  fCtx.beginPath();
  fCtx.moveTo(centerX, emblemY - 14);
  fCtx.lineTo(centerX + 14, emblemY);
  fCtx.lineTo(centerX, emblemY + 14);
  fCtx.lineTo(centerX - 14, emblemY);
  fCtx.closePath();
  fCtx.stroke();
  fCtx.beginPath();
  fCtx.arc(centerX, emblemY, 4, 0, Math.PI * 2);
  fCtx.fill();
  fCtx.restore();

  // Spine texture with raised vintage ribs and antique gold foil bands
  const sw = 256;
  const sh = 1408;
  const spineBase = buildLeatherBase(sw, sh, 8191);
  const [spineCanvas, sCtx] = makeCanvas(sw, sh);
  sCtx.drawImage(spineBase.albedoCanvas, 0, 0);

  const [spineBumpCanvas, sbCtx] = makeCanvas(sw, sh);
  sbCtx.drawImage(spineBase.bumpCanvas, 0, 0);

  const [spineMetalCanvas, smCtx] = makeCanvas(sw, sh);
  smCtx.fillStyle = '#0D0D0D';
  smCtx.fillRect(0, 0, sw, sh);

  // Soft curved shading across spine cylinder
  const sCurve = sCtx.createLinearGradient(0, 0, sw, 0);
  sCurve.addColorStop(0, 'rgba(18, 9, 4, 0.55)');
  sCurve.addColorStop(0.28, 'rgba(116, 73, 46, 0.14)');
  sCurve.addColorStop(0.5, 'rgba(130, 82, 52, 0.22)');
  sCurve.addColorStop(0.75, 'rgba(20, 10, 5, 0.12)');
  sCurve.addColorStop(1, 'rgba(18, 9, 4, 0.55)');
  sCtx.fillStyle = sCurve;
  sCtx.fillRect(0, 0, sw, sh);

  // 5 classic raised bookbinder ribs
  const ribPositions = [180, 420, 704, 988, 1228];
  const sGold = sCtx.createLinearGradient(0, 0, sw, 0);
  sGold.addColorStop(0, '#9E7B3B');
  sGold.addColorStop(0.5, '#E4C882');
  sGold.addColorStop(1, '#9E7B3B');

  for (const ry of ribPositions) {
    // Rib highlight/shadow
    const ribGrad = sCtx.createLinearGradient(0, ry - 22, 0, ry + 22);
    ribGrad.addColorStop(0, 'rgba(16, 8, 4, 0.65)');
    ribGrad.addColorStop(0.32, 'rgba(116, 72, 46, 0.35)');
    ribGrad.addColorStop(0.55, 'rgba(138, 90, 58, 0.30)');
    ribGrad.addColorStop(1, 'rgba(16, 8, 4, 0.7)');
    sCtx.fillStyle = ribGrad;
    sCtx.fillRect(0, ry - 22, sw, 44);

    // Gold foil bands flanking each rib
    sCtx.fillStyle = sGold;
    sCtx.fillRect(22, ry - 29, sw - 44, 4);
    sCtx.fillRect(22, ry + 25, sw - 44, 4);

    smCtx.fillStyle = '#E8E8E8';
    smCtx.fillRect(22, ry - 29, sw - 44, 5);
    smCtx.fillRect(22, ry + 25, sw - 44, 5);

    const bRib = sbCtx.createLinearGradient(0, ry - 24, 0, ry + 24);
    bRib.addColorStop(0, '#383838');
    bRib.addColorStop(0.5, '#EBEBEB');
    bRib.addColorStop(1, '#383838');
    sbCtx.fillStyle = bRib;
    sbCtx.fillRect(0, ry - 24, sw, 48);
  }

  const frontMap = configureTexture(frontCanvas, true, maxAnisotropy);
  const frontMetalnessMap = configureTexture(frontMetalCanvas, false, maxAnisotropy);
  const frontRoughnessMap = configureTexture(frontRoughCanvas, false, maxAnisotropy);
  const frontBumpMap = configureTexture(frontBumpCanvas, false, maxAnisotropy);
  const spineMap = configureTexture(spineCanvas, true, maxAnisotropy);
  const spineMetalnessMap = configureTexture(spineMetalCanvas, false, maxAnisotropy);
  const spineBumpMap = configureTexture(spineBumpCanvas, false, maxAnisotropy);

  return {
    plainMap,
    frontMap,
    frontMetalnessMap,
    frontRoughnessMap,
    frontBumpMap,
    plainBumpMap,
    plainRoughnessMap,
    spineMap,
    spineMetalnessMap,
    spineBumpMap,
    dispose: () => {
      plainMap.dispose();
      frontMap.dispose();
      frontMetalnessMap.dispose();
      frontRoughnessMap.dispose();
      frontBumpMap.dispose();
      plainBumpMap.dispose();
      plainRoughnessMap.dispose();
      spineMap.dispose();
      spineMetalnessMap.dispose();
      spineBumpMap.dispose();
    },
  };
}

/**
 * Generates metallic gilded page-edge textures showing stacked cream leaves
 * brushed with antique gold leaf.
 */
export function createGildedEdgeTextures(maxAnisotropy: number): GildedEdgeBundle {
  const w = 512;
  const h = 512;
  const rng = mulberry32(991);
  const [albedo, aCtx] = makeCanvas(w, h);
  const [bump, bCtx] = makeCanvas(w, h);
  const [rough, rCtx] = makeCanvas(w, h);

  const grad = aCtx.createLinearGradient(0, 0, w, 0);
  grad.addColorStop(0, '#B58D45');
  grad.addColorStop(0.5, '#D8B76E');
  grad.addColorStop(1, '#A9823C');
  aCtx.fillStyle = grad;
  aCtx.fillRect(0, 0, w, h);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, w, h);
  rCtx.fillStyle = '#525252';
  rCtx.fillRect(0, 0, w, h);

  // Horizontal fine page striations
  for (let y = 0; y < h; y += 2) {
    const shade = rng();
    aCtx.fillStyle =
      shade > 0.55
        ? `rgba(246, 224, 168, ${0.18 + rng() * 0.16})`
        : `rgba(116, 84, 34, ${0.18 + rng() * 0.2})`;
    aCtx.fillRect(0, y, w, 1 + (rng() > 0.7 ? 1 : 0));

    const bVal = Math.floor(90 + shade * 110);
    bCtx.fillStyle = `rgb(${bVal}, ${bVal}, ${bVal})`;
    bCtx.fillRect(0, y, w, 1);

    const rVal = Math.floor(62 + (1 - shade) * 55);
    rCtx.fillStyle = `rgb(${rVal}, ${rVal}, ${rVal})`;
    rCtx.fillRect(0, y, w, 1);
  }

  const map = configureTexture(albedo, true, maxAnisotropy);
  const bumpMap = configureTexture(bump, false, maxAnisotropy);
  const roughnessMap = configureTexture(rough, false, maxAnisotropy);

  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;

  return {
    map,
    bumpMap,
    roughnessMap,
    dispose: () => {
      map.dispose();
      bumpMap.dispose();
      roughnessMap.dispose();
    },
  };
}

/**
 * Generates an understated dark walnut desk surface so the vintage brown leather
 * and antique gold foil pop under soft cinematic lighting.
 */
export function createDeskTextures(maxAnisotropy: number): DeskTextureBundle {
  const w = 1024;
  const h = 1024;
  const rng = mulberry32(3107);
  const [albedo, aCtx] = makeCanvas(w, h);
  const [rough, rCtx] = makeCanvas(w, h);

  const grad = aCtx.createRadialGradient(w * 0.5, h * 0.5, 40, w * 0.5, h * 0.5, w * 0.6);
  grad.addColorStop(0, '#322016');
  grad.addColorStop(0.55, '#21140E');
  grad.addColorStop(1, '#120B07');
  aCtx.fillStyle = grad;
  aCtx.fillRect(0, 0, w, h);

  rCtx.fillStyle = '#B8B8B8';
  rCtx.fillRect(0, 0, w, h);

  // Subtle horizontal walnut wood streaks
  for (let i = 0; i < 360; i += 1) {
    const y = rng() * h;
    const thick = 0.8 + rng() * 3.2;
    aCtx.strokeStyle =
      rng() > 0.5 ? 'rgba(66, 42, 27, 0.16)' : 'rgba(14, 8, 4, 0.24)';
    aCtx.lineWidth = thick;
    aCtx.beginPath();
    aCtx.moveTo(0, y);
    const wave = (rng() - 0.5) * 14;
    aCtx.bezierCurveTo(w * 0.3, y + wave, w * 0.7, y - wave, w, y + (rng() - 0.5) * 8);
    aCtx.stroke();

    rCtx.strokeStyle = rng() > 0.5 ? 'rgba(155, 155, 155, 0.14)' : 'rgba(215, 215, 215, 0.12)';
    rCtx.lineWidth = thick;
    rCtx.stroke();
  }

  const map = configureTexture(albedo, true, maxAnisotropy);
  const roughnessMap = configureTexture(rough, false, maxAnisotropy);
  return {
    map,
    roughnessMap,
    dispose: () => {
      map.dispose();
      roughnessMap.dispose();
    },
  };
}

/**
 * Generates an antique gold satin woven silk texture for the bookmark ribbon.
 */
export function createRibbonTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const w = 128;
  const h = 512;
  const [canvas, ctx] = makeCanvas(w, h);

  const grad = ctx.createLinearGradient(0, 0, w, 0);
  grad.addColorStop(0, '#9E7936');
  grad.addColorStop(0.2, '#CFA95F');
  grad.addColorStop(0.5, '#E2C37E');
  grad.addColorStop(0.8, '#C8A158');
  grad.addColorStop(1, '#8F6C2F');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Delicate diagonal satin weave
  ctx.strokeStyle = 'rgba(255, 240, 198, 0.12)';
  ctx.lineWidth = 1;
  for (let y = -w; y < h + w; y += 5) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y + w * 0.35);
    ctx.stroke();
  }

  // Subtle stitched selvedge edges
  ctx.fillStyle = 'rgba(110, 82, 34, 0.55)';
  ctx.fillRect(0, 0, 6, h);
  ctx.fillRect(w - 6, 0, 6, h);

  return configureTexture(canvas, true, maxAnisotropy);
}
