import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { DIARY_COLORS, PAGE_LAYOUT } from '../constants/diaryLayout';
import type { PaginatedPage } from '../types/diary';
import { getPagesForSpread, getTotalSpreads } from '../utils/paginateDiary';
import { PageTextureCache } from './pageTexture';
import {
  createDeskTextures,
  createGildedEdgeTextures,
  createLeatherTextures,
  createRibbonTexture,
  type DeskTextureBundle,
  type GildedEdgeBundle,
  type LeatherTextureBundle,
} from './textures';

export interface BookSceneCallbacks {
  onCoverClick?: () => void;
  onPageZoneClick?: (direction: 'prev' | 'next') => void;
  onTurnComplete?: (spreadIndex: number) => void;
  onOpenStateComplete?: (isOpen: boolean) => void;
  onWebGLContextLost?: () => void;
}

interface TurnAnimation {
  direction: 'next' | 'prev';
  fromSpread: number;
  toSpread: number;
  progress: number;
  duration: number;
  /** The static right page underneath during a forward turn, or left during backward */
  targetLeftPage: PaginatedPage | null;
  targetRightPage: PaginatedPage | null;
}

const BOOK_DIMS = {
  pageW: PAGE_LAYOUT.worldWidth,
  pageH: PAGE_LAYOUT.worldHeight,
  coverPadX: 0.12,
  coverPadY: 0.115,
  coverThick: 0.068,
  stackMaxThick: 0.44,
  stackMinVisible: 0.018,
  pageSegX: 28,
  pageSegY: 12,
};

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Builds a single subdivided page sheet whose local x runs from 0 (spine edge)
 * to pageW (outer edge) when side='right', or -pageW to 0 when side='left'.
 */
function createPageSheetGeometry(side: 'left' | 'right'): THREE.BufferGeometry {
  const { pageW, pageH, pageSegX, pageSegY } = BOOK_DIMS;
  const geo = new THREE.PlaneGeometry(pageW, pageH, pageSegX, pageSegY);
  // Shift so x=0 is at the spine hinge!
  geo.translate(side === 'right' ? pageW / 2 : -pageW / 2, 0, 0);
  // Lay flat on XZ plane: local +Z becomes +Y (upward from desk)
  geo.rotateX(-Math.PI / 2);
  return geo;
}

/**
 * Applies a natural open-book gutter arch to a resting page mesh so the cream
 * sheets curve gracefully up out of the spine like a real bound diary.
 */
function applyRestingPageCurve(
  geometry: THREE.BufferGeometry,
  side: 'left' | 'right',
  archHeight: number
): void {
  const pos = geometry.attributes.position as THREE.BufferAttribute;
  const { pageW } = BOOK_DIMS;

  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const u = Math.min(1, Math.max(0, (side === 'right' ? x : -x) / pageW));
    // Gentle arch rising near spine (u≈0.18..0.38) and relaxing flat at outer edge
    const arch = Math.sin(Math.pow(u, 0.72) * Math.PI) * archHeight;
    pos.setY(i, arch);
  }
  pos.needsUpdate = true;
  geometry.computeVertexNormals();
}

/**
 * Builds a properly oriented rounded leather spine running along the Z axis
 * (from -coverH/2 to +coverH/2) and bulging outward along -X.
 * theta runs from PI/2 (top +Y edge) -> PI (outermost -X midpoint) -> 3PI/2 (bottom -Y edge).
 */
function createSpineGeometry(
  heightY: number,
  lengthZ: number,
  bulgeX: number
): THREE.BufferGeometry {
  const radSegs = 24;
  const lenSegs = 1;
  const halfY = heightY / 2;
  const halfZ = lengthZ / 2;

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iz = 0; iz <= lenSegs; iz += 1) {
    const v = iz / lenSegs;
    const z = -halfZ + v * lengthZ;
    for (let ir = 0; ir <= radSegs; ir += 1) {
      const u = ir / radSegs;
      const angle = Math.PI * 0.5 + u * Math.PI; // PI/2 (top) -> PI (-X) -> 3PI/2 (bottom)
      const x = Math.cos(angle) * bulgeX;
      const y = halfY + Math.sin(angle) * halfY;
      positions.push(x, y, z);
      uvs.push(u, 1 - v);
    }
  }

  const stride = radSegs + 1;
  for (let iz = 0; iz < lenSegs; iz += 1) {
    for (let ir = 0; ir < radSegs; ir += 1) {
      const a = iz * stride + ir;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a double-sided physical turning sheet (two slightly offset meshes with
 * opposite facing winding) so front and back print stay crisp with zero z-fighting.
 */
function createRibbonGeometry(openFactor: number): THREE.BufferGeometry {
  const { pageH, stackMaxThick, coverThick } = BOOK_DIMS;
  const halfH = pageH / 2;
  const topY = coverThick + stackMaxThick * 0.94;

  // Interpolates smoothly between a silk ribbon tucked under the closed front
  // cover center and resting gently down the open center spine gutter.
  const closedPoints = [
    new THREE.Vector3(0.18, topY - 0.04, -halfH * 0.96),
    new THREE.Vector3(0.28, topY - 0.03, -halfH * 0.1),
    new THREE.Vector3(0.34, topY - 0.03, halfH * 0.65),
    new THREE.Vector3(0.38, topY - 0.08, halfH + 0.035),
    new THREE.Vector3(0.41, topY * 0.48, halfH + 0.11),
    new THREE.Vector3(0.46, 0.022, halfH + 0.24),
    new THREE.Vector3(0.56, 0.012, halfH + 0.52),
    new THREE.Vector3(0.48, 0.01, halfH + 0.8),
  ];

  const openPoints = [
    new THREE.Vector3(0, coverThick + 0.03, -halfH * 0.98),
    new THREE.Vector3(0, coverThick + 0.035, -halfH * 0.15),
    new THREE.Vector3(0, coverThick + 0.035, halfH * 0.52),
    new THREE.Vector3(0, coverThick + 0.025, halfH + 0.03),
    new THREE.Vector3(0.01, 0.038, halfH + 0.16),
    new THREE.Vector3(0.03, 0.014, halfH + 0.42),
    new THREE.Vector3(0.08, 0.011, halfH + 0.72),
    new THREE.Vector3(0.02, 0.01, halfH + 0.96),
  ];

  const blended = closedPoints.map((pt, i) => pt.clone().lerp(openPoints[i], openFactor));
  const curve = new THREE.CatmullRomCurve3(blended);
  const segs = 36;
  const width = 0.14;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= segs; i += 1) {
    const t = i / segs;
    const p = curve.getPoint(t);
    const tangent = curve.getTangent(t).normalize();
    const up = new THREE.Vector3(0, 1, 0);
    const side = new THREE.Vector3().crossVectors(tangent, up);
    if (side.lengthSq() < 0.001) {
      side.set(1, 0, 0);
    } else {
      side.normalize();
    }

    // Subtle fishtail notch at the very tip of the bookmark ribbon
    const notchDepth = t > 0.94 ? (t - 0.94) / 0.06 : 0;
    const left = p.clone().addScaledVector(side, -width / 2);
    const mid = p.clone().addScaledVector(tangent, -notchDepth * 0.09);
    const right = p.clone().addScaledVector(side, width / 2);

    positions.push(left.x, left.y, left.z);
    positions.push(mid.x, mid.y, mid.z);
    positions.push(right.x, right.y, right.z);

    uvs.push(0, t, 0.5, t, 1, t);

    if (i < segs) {
      const a = i * 3;
      const b = a + 3;
      // Left half
      indices.push(a, b, a + 1, a + 1, b, b + 1);
      // Right half
      indices.push(a + 1, b + 1, a + 2, a + 2, b + 1, b + 2);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export class BookScene {
  private readonly container: HTMLElement;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly controls: OrbitControls;
  private readonly callbacks: BookSceneCallbacks;
  private readonly isMobile: boolean;

  private readonly leatherTextures: LeatherTextureBundle;
  private readonly gildedTextures: GildedEdgeBundle;
  private readonly deskTextures: DeskTextureBundle;
  private readonly ribbonTexture: THREE.CanvasTexture;
  private readonly pageCache: PageTextureCache;

  // Scene graph groups
  private readonly bookRoot = new THREE.Group();
  private readonly spineGroup = new THREE.Group();
  private readonly frontCoverHinge = new THREE.Group();
  private readonly leftStackMesh: THREE.Mesh;
  private readonly rightStackMesh: THREE.Mesh;
  private readonly leftStaticPage: THREE.Mesh;
  private readonly rightStaticPage: THREE.Mesh;
  private readonly turningGroup = new THREE.Group();
  private readonly turningFrontMesh: THREE.Mesh;
  private readonly turningBackMesh: THREE.Mesh;
  private readonly turningFrontBase: Float32Array;
  private readonly turningBackBase: Float32Array;
  private readonly ribbonMesh: THREE.Mesh;
  private readonly frontCoverMesh: THREE.Mesh;
  private readonly closedHitMeshes: THREE.Object3D[] = [];

  // Shared materials
  private readonly leftStaticMat: THREE.MeshStandardMaterial;
  private readonly rightStaticMat: THREE.MeshStandardMaterial;
  private readonly turningFrontMat: THREE.MeshStandardMaterial;
  private readonly turningBackMat: THREE.MeshStandardMaterial;
  private readonly stackEdgeMaterial: THREE.MeshStandardMaterial;
  private readonly stackCreamTopMaterial: THREE.MeshStandardMaterial;
  private readonly frontCoverFrontMat: THREE.MeshStandardMaterial;

  // State
  private pages: PaginatedPage[] = [];
  private contentRevision = 0;
  private currentSpread = 0;
  private isOpen = false;
  private openProgress = 0; // 0 = closed, 1 = fully open
  private targetOpenProgress = 0;
  private focusSide: 'both' | 'left' | 'right' = 'both';
  private turnAnim: TurnAnimation | null = null;
  private pendingSpread: number | null = null;
  private animFrameId = 0;
  private lastTime = 0;
  private isDisposed = false;
  private ribbonRebuildProgress = -1;

  // Camera tweening
  private cameraGoalPos = new THREE.Vector3(0.75, 5.2, 4.15);
  private cameraGoalTarget = new THREE.Vector3(0, 0.25, 0.08);
  private cameraTweenActive = true;
  private userIsOrbiting = false;

  // Interaction tracking
  private readonly raycaster = new THREE.Raycaster();
  private readonly pointer = new THREE.Vector2();
  private pointerDownPos = { x: 0, y: 0 };
  private pointerDownTime = 0;
  private activePointerId: number | null = null;

  constructor(
    container: HTMLElement,
    initialTitle: string,
    callbacks: BookSceneCallbacks = {}
  ) {
    this.container = container;
    this.callbacks = callbacks;
    this.isMobile = window.innerWidth < 768;

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, this.isMobile ? 1.5 : 2)
    );
    this.renderer.setSize(width, height);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    container.appendChild(this.renderer.domElement);

    const maxAniso = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());

    // Scene backdrop — rich warm espresso vignette
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#160E09');
    this.scene.fog = new THREE.Fog('#160E09', 11, 22);

    this.camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 45);
    this.camera.position.set(0.85, 5.1, 4.15);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.065;
    this.controls.enablePan = false;
    this.controls.minDistance = 2.6;
    this.controls.maxDistance = 11.2;
    this.controls.minPolarAngle = 0.06;
    this.controls.maxPolarAngle = Math.PI * 0.42;
    this.controls.minAzimuthAngle = -Math.PI * 0.36;
    this.controls.maxAzimuthAngle = Math.PI * 0.36;
    this.controls.target.set(0, 0.24, 0.08);
    this.controls.addEventListener('start', () => {
      this.userIsOrbiting = true;
      this.cameraTweenActive = false;
    });
    this.controls.addEventListener('end', () => {
      this.userIsOrbiting = false;
    });

    // Procedural PBR textures
    this.leatherTextures = createLeatherTextures(initialTitle, maxAniso);
    this.gildedTextures = createGildedEdgeTextures(maxAniso);
    this.deskTextures = createDeskTextures(maxAniso);
    this.ribbonTexture = createRibbonTexture(maxAniso);
    this.pageCache = new PageTextureCache(maxAniso);

    // Desk plane
    const deskGeo = new THREE.PlaneGeometry(24, 18);
    const deskMat = new THREE.MeshStandardMaterial({
      map: this.deskTextures.map,
      roughnessMap: this.deskTextures.roughnessMap,
      roughness: 0.78,
      metalness: 0.06,
    });
    const desk = new THREE.Mesh(deskGeo, deskMat);
    desk.rotation.x = -Math.PI / 2;
    desk.position.y = 0;
    desk.receiveShadow = true;
    this.scene.add(desk);

    // Cinematic warm lighting rig
    const hemi = new THREE.HemisphereLight('#FFF0D4', '#3A2315', 0.78);
    this.scene.add(hemi);

    const keyLight = new THREE.DirectionalLight('#FFE5B8', 1.85);
    keyLight.position.set(4.2, 7.6, 4.4);
    keyLight.castShadow = true;
    const shadowSize = this.isMobile ? 1024 : 2048;
    keyLight.shadow.mapSize.set(shadowSize, shadowSize);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 18;
    const d = 4.5;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.015;
    this.scene.add(keyLight);

    // Soft cool-gold rim light behind book to sculpt spine & gold embossing
    const rimLight = new THREE.DirectionalLight('#F2CFA0', 0.68);
    rimLight.position.set(-4.8, 3.8, -3.2);
    this.scene.add(rimLight);

    // Gentle overhead fill so cream pages remain warm ivory & comfortably legible
    const readFill = new THREE.DirectionalLight('#FFF3DC', 0.26);
    readFill.position.set(0, 8.0, 1.5);
    this.scene.add(readFill);

    // Shared materials
    const plainLeatherMat = new THREE.MeshStandardMaterial({
      map: this.leatherTextures.plainMap,
      bumpMap: this.leatherTextures.plainBumpMap,
      bumpScale: 0.018,
      roughnessMap: this.leatherTextures.plainRoughnessMap,
      roughness: 0.78,
      metalness: 0.08,
    });

    this.frontCoverFrontMat = new THREE.MeshStandardMaterial({
      map: this.leatherTextures.frontMap,
      metalnessMap: this.leatherTextures.frontMetalnessMap,
      roughnessMap: this.leatherTextures.frontRoughnessMap,
      bumpMap: this.leatherTextures.frontBumpMap,
      bumpScale: 0.022,
      roughness: 0.84,
      metalness: 0.92,
    });

    const endpaperMat = new THREE.MeshStandardMaterial({
      map: this.pageCache.getEndpaperTexture(),
      roughness: 0.9,
      metalness: 0.02,
    });

    const spineMat = new THREE.MeshStandardMaterial({
      map: this.leatherTextures.spineMap,
      metalnessMap: this.leatherTextures.spineMetalnessMap,
      bumpMap: this.leatherTextures.spineBumpMap,
      bumpScale: 0.026,
      roughness: 0.68,
      metalness: 0.88,
      side: THREE.DoubleSide,
    });

    this.stackEdgeMaterial = new THREE.MeshStandardMaterial({
      map: this.gildedTextures.map,
      bumpMap: this.gildedTextures.bumpMap,
      bumpScale: 0.012,
      roughnessMap: this.gildedTextures.roughnessMap,
      roughness: 0.36,
      metalness: 0.78,
    });

    this.stackCreamTopMaterial = new THREE.MeshStandardMaterial({
      color: DIARY_COLORS.creamPaper,
      roughness: 0.92,
      metalness: 0.0,
    });

    this.leftStaticMat = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      roughness: 0.9,
      metalness: 0.01,
    });

    this.rightStaticMat = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      roughness: 0.9,
      metalness: 0.01,
    });

    this.turningFrontMat = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      roughness: 0.9,
      metalness: 0.01,
    });

    this.turningBackMat = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      roughness: 0.9,
      metalness: 0.01,
    });

    // Build book anatomy
    const { pageW, pageH, coverPadX, coverPadY, coverThick, stackMaxThick } =
      BOOK_DIMS;
    const coverW = pageW + coverPadX;
    const coverH = pageH + coverPadY * 2;
    const spineHeight = coverThick * 2 + stackMaxThick;

    // 1. Back cover (fixed resting on desk, covers right half when closed)
    const backCoverGeo = new THREE.BoxGeometry(coverW, coverThick, coverH);
    const backCoverMats = [
      plainLeatherMat,
      plainLeatherMat,
      endpaperMat, // inside back face
      plainLeatherMat, // bottom resting on desk
      plainLeatherMat,
      plainLeatherMat,
    ];
    const backCoverMesh = new THREE.Mesh(backCoverGeo, backCoverMats);
    backCoverMesh.position.set(coverW / 2, coverThick / 2, 0);
    backCoverMesh.castShadow = true;
    backCoverMesh.receiveShadow = true;
    this.bookRoot.add(backCoverMesh);
    this.closedHitMeshes.push(backCoverMesh);

    // 2. Properly Z-aligned curved leather spine with raised ribs & gold bands
    const spineGeo = createSpineGeometry(spineHeight, coverH, 0.14);
    const spineMesh = new THREE.Mesh(spineGeo, spineMat);
    spineMesh.position.set(0, 0, 0);
    spineMesh.castShadow = true;
    spineMesh.receiveShadow = true;
    this.spineGroup.add(spineMesh);
    this.closedHitMeshes.push(spineMesh);

    // Solid inner spine liner strip resting under the open gutter
    const spineBackStrip = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, coverThick, coverH),
      plainLeatherMat
    );
    spineBackStrip.position.set(0, coverThick / 2, 0);
    spineBackStrip.receiveShadow = true;
    this.bookRoot.add(spineBackStrip);

    // Decorative gold/dark-brown woven headbands at top and bottom of page block
    const headbandMat = new THREE.MeshStandardMaterial({
      color: DIARY_COLORS.antiqueGold,
      roughness: 0.58,
      metalness: 0.52,
    });
    const bandGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.08, 12);
    bandGeo.rotateZ(Math.PI / 2);
    const topBand = new THREE.Mesh(bandGeo, headbandMat);
    topBand.position.set(0.02, coverThick + stackMaxThick - 0.02, -pageH / 2 + 0.015);
    const botBand = topBand.clone();
    botBand.position.z = pageH / 2 - 0.015;
    this.spineGroup.add(topBand, botBand);
    this.bookRoot.add(this.spineGroup);

    // 3. Hinged Front Cover (pivots around outer spine top edge!)
    this.frontCoverHinge.position.set(0, spineHeight - coverThick * 0.5, 0);
    const frontCoverGeo = new THREE.BoxGeometry(coverW, coverThick, coverH);
    const frontCoverMats = [
      plainLeatherMat,
      plainLeatherMat,
      this.frontCoverFrontMat, // embossed front cover!
      endpaperMat, // inside front cover endpaper paste-down!
      plainLeatherMat,
      plainLeatherMat,
    ];
    this.frontCoverMesh = new THREE.Mesh(frontCoverGeo, frontCoverMats);
    this.frontCoverMesh.position.set(coverW / 2, 0, 0);
    this.frontCoverMesh.castShadow = true;
    this.frontCoverMesh.receiveShadow = true;
    this.frontCoverHinge.add(this.frontCoverMesh);
    this.closedHitMeshes.push(this.frontCoverMesh);
    this.bookRoot.add(this.frontCoverHinge);

    // 4. Dynamic Left & Right Page Stacks with metallic gilded gold edges
    const stackGeoRight = new THREE.BoxGeometry(pageW, 1, pageH);
    const stackMatsRight = [
      this.stackEdgeMaterial, // outer gilded edge
      this.stackCreamTopMaterial, // inner spine edge
      this.stackCreamTopMaterial, // top surface under active leaf
      this.stackCreamTopMaterial, // bottom
      this.stackEdgeMaterial, // bottom gilded edge
      this.stackEdgeMaterial, // top gilded edge
    ];
    this.rightStackMesh = new THREE.Mesh(stackGeoRight, stackMatsRight);
    this.rightStackMesh.castShadow = true;
    this.rightStackMesh.receiveShadow = true;
    this.bookRoot.add(this.rightStackMesh);
    this.closedHitMeshes.push(this.rightStackMesh);

    const stackGeoLeft = new THREE.BoxGeometry(pageW, 1, pageH);
    const stackMatsLeft = [
      this.stackCreamTopMaterial,
      this.stackEdgeMaterial,
      this.stackCreamTopMaterial,
      this.stackCreamTopMaterial,
      this.stackEdgeMaterial,
      this.stackEdgeMaterial,
    ];
    this.leftStackMesh = new THREE.Mesh(stackGeoLeft, stackMatsLeft);
    this.leftStackMesh.castShadow = true;
    this.leftStackMesh.receiveShadow = true;
    this.leftStackMesh.visible = false;
    this.bookRoot.add(this.leftStackMesh);

    // 5. Curved Resting Left & Right Static Pages
    const leftGeo = createPageSheetGeometry('left');
    applyRestingPageCurve(leftGeo, 'left', 0.055);
    this.leftStaticPage = new THREE.Mesh(leftGeo, this.leftStaticMat);
    this.leftStaticPage.castShadow = true;
    this.leftStaticPage.receiveShadow = true;
    this.leftStaticPage.visible = false;
    this.bookRoot.add(this.leftStaticPage);

    const rightGeo = createPageSheetGeometry('right');
    applyRestingPageCurve(rightGeo, 'right', 0.055);
    this.rightStaticPage = new THREE.Mesh(rightGeo, this.rightStaticMat);
    this.rightStaticPage.castShadow = true;
    this.rightStaticPage.receiveShadow = true;
    this.bookRoot.add(this.rightStaticPage);

    // 6. Double-sided Curved Turning Page Leaf
    const turningFrontGeo = createPageSheetGeometry('right');
    const turningBackGeo = createPageSheetGeometry('right');
    // Flip winding on back face so normals point downward/back side cleanly
    const backIndices = turningBackGeo.index!;
    for (let i = 0; i < backIndices.count; i += 3) {
      const b = backIndices.getX(i + 1);
      const c = backIndices.getX(i + 2);
      backIndices.setX(i + 1, c);
      backIndices.setX(i + 2, b);
    }
    backIndices.needsUpdate = true;
    // Flip U coordinate horizontally so printed text reads properly from left-to-right on verso
    const backUv = turningBackGeo.attributes.uv as THREE.BufferAttribute;
    for (let i = 0; i < backUv.count; i += 1) {
      backUv.setX(i, 1 - backUv.getX(i));
    }
    backUv.needsUpdate = true;
    turningBackGeo.computeVertexNormals();

    this.turningFrontBase = new Float32Array(
      (turningFrontGeo.attributes.position as THREE.BufferAttribute).array
    );
    this.turningBackBase = new Float32Array(
      (turningBackGeo.attributes.position as THREE.BufferAttribute).array
    );

    this.turningFrontMesh = new THREE.Mesh(turningFrontGeo, this.turningFrontMat);
    this.turningBackMesh = new THREE.Mesh(turningBackGeo, this.turningBackMat);
    this.turningFrontMesh.castShadow = true;
    this.turningFrontMesh.receiveShadow = true;
    this.turningBackMesh.castShadow = true;
    this.turningBackMesh.receiveShadow = true;
    this.turningGroup.add(this.turningFrontMesh, this.turningBackMesh);
    this.turningGroup.visible = false;
    this.bookRoot.add(this.turningGroup);

    // 7. Elegant Satin Gold Bookmark Ribbon
    const ribbonMat = new THREE.MeshStandardMaterial({
      map: this.ribbonTexture,
      roughness: 0.42,
      metalness: 0.56,
      side: THREE.DoubleSide,
    });
    this.ribbonMesh = new THREE.Mesh(createRibbonGeometry(0), ribbonMat);
    this.ribbonMesh.castShadow = true;
    this.ribbonMesh.receiveShadow = true;
    this.bookRoot.add(this.ribbonMesh);

    this.scene.add(this.bookRoot);

    // Initial closed book positioning & framing
    this.syncGeometryToState();
    this.updateCameraGoal(true);

    // Bind events
    this.bindEvents();

    // Start loop
    this.lastTime = performance.now();
    this.animate(this.lastTime);
  }

  private bindEvents(): void {
    window.addEventListener('resize', this.handleResize);
    const canvas = this.renderer.domElement;
    canvas.addEventListener('pointerdown', this.handlePointerDown);
    canvas.addEventListener('pointerup', this.handlePointerUp);
    canvas.addEventListener('pointermove', this.handlePointerMove);
    canvas.addEventListener('webglcontextlost', this.handleContextLost);
  }

  private handleContextLost = (event: Event): void => {
    event.preventDefault();
    this.callbacks.onWebGLContextLost?.();
  };

  private handleResize = (): void => {
    if (this.isDisposed) return;
    const width = Math.max(1, this.container.clientWidth);
    const height = Math.max(1, this.container.clientHeight);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
    this.updateCameraGoal(false);
  };

  private updatePointerCoords(event: PointerEvent): void {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  }

  private handlePointerMove = (event: PointerEvent): void => {
    if (this.isDisposed || this.userIsOrbiting) return;
    this.updatePointerCoords(event);
    this.raycaster.setFromCamera(this.pointer, this.camera);
    if (!this.isOpen) {
      const hits = this.raycaster.intersectObjects(this.closedHitMeshes, true);
      this.renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    } else {
      const hits = this.raycaster.intersectObjects(
        [this.leftStaticPage, this.rightStaticPage],
        false
      );
      this.renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    }
  };

  private handlePointerDown = (event: PointerEvent): void => {
    this.activePointerId = event.pointerId;
    this.pointerDownPos = { x: event.clientX, y: event.clientY };
    this.pointerDownTime = performance.now();
  };

  private handlePointerUp = (event: PointerEvent): void => {
    if (this.activePointerId !== event.pointerId) return;
    this.activePointerId = null;

    const dx = event.clientX - this.pointerDownPos.x;
    const dy = event.clientY - this.pointerDownPos.y;
    const dist = Math.hypot(dx, dy);
    const elapsed = performance.now() - this.pointerDownTime;

    // Quick touch/mouse swipe turns pages smoothly when diary is open
    if (this.isOpen && elapsed < 420 && Math.abs(dx) > 58 && Math.abs(dy) < 50) {
      this.callbacks.onPageZoneClick?.(dx < 0 ? 'next' : 'prev');
      return;
    }

    // Ignore drags that were intended to orbit the camera
    if (dist > 8 || elapsed > 450) return;

    this.updatePointerCoords(event);
    this.raycaster.setFromCamera(this.pointer, this.camera);

    if (!this.isOpen) {
      const hits = this.raycaster.intersectObjects(this.closedHitMeshes, true);
      if (hits.length > 0) {
        this.callbacks.onCoverClick?.();
      }
      return;
    }

    const leftHits = this.leftStaticPage.visible
      ? this.raycaster.intersectObject(this.leftStaticPage, false)
      : [];
    const rightHits = this.rightStaticPage.visible
      ? this.raycaster.intersectObject(this.rightStaticPage, false)
      : [];

    if (leftHits.length > 0) {
      this.callbacks.onPageZoneClick?.('prev');
    } else if (rightHits.length > 0) {
      this.callbacks.onPageZoneClick?.('next');
    }
  };

  public setPages(pages: PaginatedPage[], revision: number): void {
    this.pages = pages;
    this.contentRevision = revision;
    this.pageCache.clearPages();
    const maxSpread = Math.max(0, getTotalSpreads(pages.length) - 1);
    if (this.currentSpread > maxSpread) {
      this.currentSpread = maxSpread;
    }
    this.applySpreadTextures(this.currentSpread);
    this.syncGeometryToState();
  }

  public updateCoverTitle(newTitle: string): void {
    // Regenerate cover texture safely by replacing map if changed
    const maxAniso = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
    const next = createLeatherTextures(newTitle, maxAniso);
    const oldMap = this.frontCoverFrontMat.map;
    const oldMetal = this.frontCoverFrontMat.metalnessMap;
    const oldRough = this.frontCoverFrontMat.roughnessMap;
    const oldBump = this.frontCoverFrontMat.bumpMap;

    this.frontCoverFrontMat.map = next.frontMap;
    this.frontCoverFrontMat.metalnessMap = next.frontMetalnessMap;
    this.frontCoverFrontMat.roughnessMap = next.frontRoughnessMap;
    this.frontCoverFrontMat.bumpMap = next.frontBumpMap;
    this.frontCoverFrontMat.needsUpdate = true;

    oldMap?.dispose();
    oldMetal?.dispose();
    oldRough?.dispose();
    oldBump?.dispose();
    // Dispose unused plain/spine copies created by bundle helper
    next.plainMap.dispose();
    next.plainBumpMap.dispose();
    next.plainRoughnessMap.dispose();
    next.spineMap.dispose();
    next.spineMetalnessMap.dispose();
    next.spineBumpMap.dispose();
  }

  public setOpen(open: boolean): void {
    this.isOpen = open;
    this.targetOpenProgress = open ? 1 : 0;
    this.updateCameraGoal(false);
  }

  public setFocusSide(side: 'both' | 'left' | 'right'): void {
    if (this.focusSide === side) return;
    this.focusSide = side;
    if (this.isOpen) {
      this.updateCameraGoal(false);
    }
  }

  public resetCamera(): void {
    this.updateCameraGoal(false);
  }

  public goToSpread(targetSpread: number, animate = true): void {
    const maxSpread = Math.max(0, getTotalSpreads(this.pages.length) - 1);
    const clamped = Math.max(0, Math.min(maxSpread, targetSpread));

    if (!animate || !this.isOpen || this.openProgress < 0.72) {
      this.turnAnim = null;
      this.pendingSpread = null;
      this.turningGroup.visible = false;
      this.currentSpread = clamped;
      this.applySpreadTextures(clamped);
      this.syncGeometryToState();
      return;
    }

    if (clamped === this.currentSpread && !this.turnAnim) {
      return;
    }

    // Queue next jump if a page turn is currently mid-air
    if (this.turnAnim) {
      this.pendingSpread = clamped;
      return;
    }

    const direction = clamped > this.currentSpread ? 'next' : 'prev';
    const currentPair = getPagesForSpread(this.currentSpread, this.pages);
    const targetPair = getPagesForSpread(clamped, this.pages);

    const total = this.pages.length;

    if (direction === 'next') {
      // Right page lifts over to become the new left page!
      this.turningFrontMat.map = this.pageCache.getPageTexture(
        currentPair.rightPage,
        'right',
        total,
        this.contentRevision
      );
      this.turningBackMat.map = this.pageCache.getPageTexture(
        targetPair.leftPage,
        'left',
        total,
        this.contentRevision
      );
      this.turningFrontMat.needsUpdate = true;
      this.turningBackMat.needsUpdate = true;

      // Immediately reveal destination right page underneath the lifting leaf!
      this.rightStaticMat.map = this.pageCache.getPageTexture(
        targetPair.rightPage,
        'right',
        total,
        this.contentRevision
      );
      this.rightStaticMat.needsUpdate = true;
    } else {
      // Left page lifts over backward to become the new right page!
      this.turningBackMat.map = this.pageCache.getPageTexture(
        currentPair.leftPage,
        'left',
        total,
        this.contentRevision
      );
      this.turningFrontMat.map = this.pageCache.getPageTexture(
        targetPair.rightPage,
        'right',
        total,
        this.contentRevision
      );
      this.turningFrontMat.needsUpdate = true;
      this.turningBackMat.needsUpdate = true;

      // Immediately reveal destination left page underneath the lifting leaf!
      this.leftStaticMat.map = this.pageCache.getPageTexture(
        targetPair.leftPage,
        'left',
        total,
        this.contentRevision
      );
      this.leftStaticMat.needsUpdate = true;
    }

    this.turningGroup.visible = true;
    this.turnAnim = {
      direction,
      fromSpread: this.currentSpread,
      toSpread: clamped,
      progress: 0,
      duration: Math.abs(clamped - this.currentSpread) > 1 ? 0.56 : 0.72,
      targetLeftPage: targetPair.leftPage,
      targetRightPage: targetPair.rightPage,
    };
    this.updateTurningLeafPose(direction === 'next' ? 0 : 1);
  }

  private applySpreadTextures(spreadIndex: number): void {
    const pair = getPagesForSpread(spreadIndex, this.pages);
    const total = this.pages.length;

    this.leftStaticMat.map = this.pageCache.getPageTexture(
      pair.leftPage,
      'left',
      total,
      this.contentRevision
    );
    this.leftStaticMat.needsUpdate = true;

    this.rightStaticMat.map = this.pageCache.getPageTexture(
      pair.rightPage,
      'right',
      total,
      this.contentRevision
    );
    this.rightStaticMat.needsUpdate = true;
  }

  private updateCameraGoal(immediate: boolean): void {
    const w = Math.max(1, this.container.clientWidth);
    const h = Math.max(1, this.container.clientHeight);
    const aspect = w / h;
    const isPortrait = aspect < 0.88;

    if (!this.isOpen) {
      // Sculptural closed hero angle showing gold title, thickness, gilded edge, and ribbon
      // Frame the diary comfortably above the bottom opening prompt
      const distScale = isPortrait ? 1.52 : Math.max(1.06, 1.38 / Math.max(aspect, 0.82));
      this.cameraGoalPos.set(
        0.72 * distScale,
        4.65 * distScale,
        3.55 * distScale
      );
      this.cameraGoalTarget.set(0.04, 0.28, 0.36);
    } else if (isPortrait && this.focusSide !== 'both') {
      // Focused crystal-clear single-page reading view on portrait phones!
      const focusX =
        this.focusSide === 'left'
          ? -BOOK_DIMS.pageW * 0.5
          : BOOK_DIMS.pageW * 0.5;
      const dist = Math.max(4.1, 3.6 / Math.max(aspect, 0.45));
      this.cameraGoalPos.set(focusX, dist * 0.96, dist * 0.36);
      this.cameraGoalTarget.set(focusX, 0.22, 0.08);
    } else {
      // Full open 2-page spread framing comfortably across laptop/desktop/tablet/landscape
      const spreadW = BOOK_DIMS.pageW * 2.24;
      const spreadH = BOOK_DIMS.pageH * 1.24;
      const fovRad = THREE.MathUtils.degToRad(this.camera.fov);
      const distForH = spreadH / (2 * Math.tan(fovRad / 2));
      const hFov = 2 * Math.atan(Math.tan(fovRad / 2) * aspect);
      const distForW = spreadW / (2 * Math.tan(hFov / 2));
      const dist = Math.max(distForH, distForW, 4.35);

      this.cameraGoalPos.set(0, dist * 0.92, dist * 0.42);
      this.cameraGoalTarget.set(0, 0.22, 0.12);
    }

    if (immediate) {
      this.camera.position.copy(this.cameraGoalPos);
      this.controls.target.copy(this.cameraGoalTarget);
      this.controls.update();
      this.cameraTweenActive = false;
    } else {
      this.cameraTweenActive = true;
    }
  }

  private getStackHeights(spreadIndex: number): { leftH: number; rightH: number } {
    const totalSpreads = Math.max(1, getTotalSpreads(this.pages.length));
    const progress =
      totalSpreads <= 1 ? 0.15 : Math.min(1, spreadIndex / (totalSpreads - 1));
    const usable = BOOK_DIMS.stackMaxThick - BOOK_DIMS.stackMinVisible * 2;
    const leftH =
      BOOK_DIMS.stackMinVisible + usable * (0.12 + 0.78 * progress);
    const rightH =
      BOOK_DIMS.stackMinVisible + usable * (0.9 - 0.78 * progress);
    return { leftH, rightH };
  }

  private syncGeometryToState(): void {
    const { pageW, coverThick, stackMaxThick } = BOOK_DIMS;
    const openEased = easeInOutCubic(this.openProgress);

    // Slide the whole book so closed cover sits centered at x=0 and open spread sits centered at x=0
    this.bookRoot.position.x = THREE.MathUtils.lerp(-pageW * 0.5, 0, openEased);

    // Hinge front cover cleanly from 0 rad (closed) to ~PI - 0.04 rad (open flat)
    const maxCoverAngle = Math.PI - 0.03;
    const coverAngle = openEased * maxCoverAngle;
    this.frontCoverHinge.rotation.z = coverAngle;

    // Lower front hinge smoothly onto the spine resting height as cover opens
    const closedHingeY = coverThick + stackMaxThick + coverThick * 0.5;
    const openHingeY = coverThick * 0.5;
    this.frontCoverHinge.position.y = THREE.MathUtils.lerp(
      closedHingeY,
      openHingeY,
      openEased
    );

    // Flatten & tuck the curved spine out of sight once opened flat
    const spineScale = THREE.MathUtils.lerp(1, 0.08, openEased);
    this.spineGroup.scale.set(spineScale, spineScale, 1);
    this.spineGroup.visible = openEased < 0.88;

    // Dynamic page stack thicknesses (hide empty side stack on cover/closing endpaper spreads)
    const { leftH, rightH } = this.getStackHeights(this.currentSpread);
    const closedStackH = stackMaxThick;
    const activePair = getPagesForSpread(this.currentSpread, this.pages);

    const hasRightPage = activePair.rightPage !== null;
    const activeRightH = THREE.MathUtils.lerp(
      closedStackH,
      hasRightPage ? rightH : 0.008,
      openEased
    );
    this.rightStackMesh.visible = this.openProgress < 0.5 || hasRightPage;
    this.rightStackMesh.scale.y = activeRightH;
    this.rightStackMesh.position.set(
      pageW / 2,
      coverThick + activeRightH / 2,
      0
    );

    this.rightStaticPage.position.set(
      0,
      coverThick + (hasRightPage ? activeRightH + 0.004 : 0.004),
      0
    );
    this.rightStaticPage.visible = this.openProgress > 0.04 && hasRightPage;

    const hasLeftPage = activePair.leftPage !== null;
    const showLeft = this.openProgress > 0.36;
    this.leftStackMesh.visible = showLeft && hasLeftPage;
    this.leftStaticPage.visible = showLeft && hasLeftPage;
    if (showLeft && hasLeftPage) {
      this.leftStackMesh.scale.y = leftH;
      this.leftStackMesh.position.set(
        -pageW / 2,
        coverThick + leftH / 2,
        0
      );
      this.leftStaticPage.position.set(0, coverThick + leftH + 0.004, 0);
    }

    // Smoothly morph golden bookmark ribbon only when openProgress changes noticeably
    if (Math.abs(openEased - this.ribbonRebuildProgress) > 0.015) {
      this.ribbonRebuildProgress = openEased;
      const oldGeo = this.ribbonMesh.geometry;
      this.ribbonMesh.geometry = createRibbonGeometry(openEased);
      oldGeo.dispose();
    }
  }

  /**
   * Deforms the turning leaf vertices with a realistic spine-to-edge bend,
   * corner lag/twist, and smooth arc lift as t sweeps 0 (right) -> 1 (left).
   */
  private updateTurningLeafPose(t: number): void {
    const { pageW, pageH, coverThick } = BOOK_DIMS;
    const { leftH, rightH } = this.getStackHeights(this.currentSpread);
    const baseY = coverThick + Math.max(leftH, rightH) + 0.025;
    this.turningGroup.position.set(0, baseY, 0);

    const sweep = easeInOutCubic(t);
    const liftSin = Math.sin(t * Math.PI); // peaks at mid-turn
    const theta = sweep * Math.PI; // 0 = flat right (+X), PI = flat left (-X)

    const deform = (
      mesh: THREE.Mesh,
      base: Float32Array,
      normalOffset: number
    ) => {
      const pos = mesh.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pos.count; i += 1) {
        const bx = base[i * 3];
        const bz = base[i * 3 + 2];
        const u = Math.min(1, Math.max(0, bx / pageW)); // 0 spine, 1 outer edge
        const v = (bz / (pageH / 2)) * 0.5; // -0.5 top, +0.5 bottom

        // Subtle organic corner lag so bottom edge peels slightly ahead
        const localAngle =
          theta - liftSin * u * 0.24 + liftSin * v * u * 0.14;
        const cosA = Math.cos(localAngle);
        const sinA = Math.sin(localAngle);

        // Realistic paper belly curl bowing upward during mid-turn
        const curl = Math.sin(u * Math.PI) * liftSin * 0.28;
        const restArch = Math.sin(Math.pow(u, 0.72) * Math.PI) * 0.055 * (1 - liftSin);

        const r = bx;
        const yLocal = curl + restArch;

        const nx = r * cosA - yLocal * sinA;
        const ny = r * sinA + yLocal * cosA;

        // Slight vertical separation between front and back printed faces
        const ox = -sinA * normalOffset;
        const oy = cosA * normalOffset;

        pos.setXYZ(i, nx + ox, ny + oy + liftSin * 0.04, bz);
      }
      pos.needsUpdate = true;
      mesh.geometry.computeVertexNormals();
    };

    deform(this.turningFrontMesh, this.turningFrontBase, 0.0025);
    deform(this.turningBackMesh, this.turningBackBase, -0.0025);
  }

  private animate = (now: number): void => {
    if (this.isDisposed) return;
    this.animFrameId = requestAnimationFrame(this.animate);

    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
    this.lastTime = now;

    // 1. Animate cover opening / closing
    if (Math.abs(this.openProgress - this.targetOpenProgress) > 0.0008) {
      const speed = this.targetOpenProgress > this.openProgress ? 1.15 : 1.35;
      const step = dt * speed;
      if (this.targetOpenProgress > this.openProgress) {
        this.openProgress = Math.min(this.targetOpenProgress, this.openProgress + step);
      } else {
        this.openProgress = Math.max(this.targetOpenProgress, this.openProgress - step);
      }
      this.syncGeometryToState();

      if (Math.abs(this.openProgress - this.targetOpenProgress) <= 0.0008) {
        this.openProgress = this.targetOpenProgress;
        this.syncGeometryToState();
        this.callbacks.onOpenStateComplete?.(this.openProgress >= 0.5);
      }
    }

    // 2. Subtle alive breathing hover tilt on closed book
    if (this.openProgress < 0.05) {
      this.bookRoot.rotation.y = Math.sin(now * 0.00045) * 0.018;
    } else {
      this.bookRoot.rotation.y = THREE.MathUtils.lerp(this.bookRoot.rotation.y, 0, dt * 6);
    }

    // 3. Animate active turning leaf
    if (this.turnAnim) {
      this.turnAnim.progress += dt / this.turnAnim.duration;
      const raw = Math.min(1, this.turnAnim.progress);
      const t = this.turnAnim.direction === 'next' ? raw : 1 - raw;
      this.updateTurningLeafPose(t);

      if (raw >= 1) {
        const finishedSpread = this.turnAnim.toSpread;
        this.currentSpread = finishedSpread;
        this.turnAnim = null;
        this.turningGroup.visible = false;
        this.applySpreadTextures(finishedSpread);
        this.syncGeometryToState();
        this.callbacks.onTurnComplete?.(finishedSpread);

        if (this.pendingSpread !== null && this.pendingSpread !== finishedSpread) {
          const queued = this.pendingSpread;
          this.pendingSpread = null;
          this.goToSpread(queued, true);
        } else {
          this.pendingSpread = null;
        }
      }
    }

    // 4. Smooth camera transition toward responsive goal
    if (this.cameraTweenActive) {
      const lerpAlpha = easeOutCubic(Math.min(1, dt * 4.2));
      this.camera.position.lerp(this.cameraGoalPos, lerpAlpha);
      this.controls.target.lerp(this.cameraGoalTarget, lerpAlpha);
      if (
        this.camera.position.distanceTo(this.cameraGoalPos) < 0.015 &&
        this.controls.target.distanceTo(this.cameraGoalTarget) < 0.015
      ) {
        this.cameraTweenActive = false;
      }
    }

    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  };

  public dispose(): void {
    this.isDisposed = true;
    cancelAnimationFrame(this.animFrameId);
    window.removeEventListener('resize', this.handleResize);
    const canvas = this.renderer.domElement;
    canvas.removeEventListener('pointerdown', this.handlePointerDown);
    canvas.removeEventListener('pointerup', this.handlePointerUp);
    canvas.removeEventListener('pointermove', this.handlePointerMove);
    canvas.removeEventListener('webglcontextlost', this.handleContextLost);

    this.controls.dispose();
    this.leatherTextures.dispose();
    this.gildedTextures.dispose();
    this.deskTextures.dispose();
    this.ribbonTexture.dispose();
    this.pageCache.dispose();

    this.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose());
        } else {
          obj.material.dispose();
        }
      }
    });

    this.renderer.dispose();
    if (canvas.parentElement === this.container) {
      this.container.removeChild(canvas);
    }
  }
}
