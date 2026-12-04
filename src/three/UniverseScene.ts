import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import {
  CHARACTERS,
  FACTION_META,
  RELATIONSHIPS,
  RELATION_META,
  STORY_EDGES,
  STORY_NODES,
} from '../data/gtaData';
import {
  SIDE_MISSIONS,
  SIDE_MISSION_CATEGORY_META,
} from '../data/sideMissionsData';
import { loc, SHORT_STORY_LABELS } from '../i18n/translations';
import {
  HoveredEntity,
  Language,
  LayerVisibility,
  SelectionState,
  ViewMode,
} from '../types/universe';
import { HighlightResult } from '../utils/graphTraversal';

export type CameraPreset = 'overview' | 'prologue' | 'vicecity' | 'endings';
export type QualityMode = 'auto' | 'high' | 'performance';

export interface SceneStats {
  fps: number;
  bloomActive: boolean;
}

interface LabelCandidate {
  kind: 'character' | 'relationship' | 'story' | 'sideMission';
  id: string;
  entry: LabelEntry;
  x: number;
  y: number;
  priority: number;
  width: number;
  height: number;
}

interface VisibleLabelBox {
  kind: 'character' | 'relationship' | 'story' | 'sideMission';
  id: string;
  l: number;
  r: number;
  t: number;
  b: number;
}

interface LabelEntry {
  el: HTMLDivElement;
  estWidth: number;
  lastOpacity: string;
  lastTransform: string;
  lastSelected: boolean;
}

interface CharVisual {
  group: THREE.Group;
  sphere: THREE.Mesh;
  mat: THREE.MeshLambertMaterial;
  corona: THREE.Sprite;
  ring?: THREE.Mesh;
  ringMat?: THREE.MeshBasicMaterial;
  hitMesh: THREE.Mesh;
  baseColor: THREE.Color;
  baseRadius: number;
  label: LabelEntry;
  isMajor: boolean;
}

interface RelVisual {
  group: THREE.Group;
  tube: THREE.Mesh;
  tubeMat: THREE.MeshBasicMaterial;
  cubeGroup: THREE.Group;
  cubeMesh: THREE.Mesh;
  cubeMat: THREE.MeshLambertMaterial;
  wire: THREE.LineSegments;
  wireMat: THREE.LineBasicMaterial;
  hitMesh: THREE.Mesh;
  baseColor: THREE.Color;
  midpoint: THREE.Vector3;
  label: LabelEntry;
}

interface StoryNodeVisual {
  group: THREE.Group;
  core: THREE.Mesh;
  mat: THREE.MeshLambertMaterial;
  halo: THREE.Sprite;
  ring?: THREE.Mesh;
  ringMat?: THREE.MeshBasicMaterial;
  hitMesh: THREE.Mesh;
  baseColor: THREE.Color;
  label: LabelEntry;
  alwaysShowLabel: boolean;
}

interface StoryEdgeVisual {
  id: string;
  fromId: string;
  toId: string;
  curve: THREE.QuadraticBezierCurve3;
  tube: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  pulseMesh: THREE.Mesh;
  pulseMat: THREE.MeshBasicMaterial;
  pulseOffset: number;
}

interface SideMissionVisual {
  group: THREE.Group;
  sphere: THREE.Mesh;
  mat: THREE.MeshLambertMaterial;
  corona: THREE.Sprite;
  ring: THREE.Mesh;
  ringMat: THREE.MeshBasicMaterial;
  hitMesh: THREE.Mesh;
  baseColor: THREE.Color;
  baseRadius: number;
  label: LabelEntry;
}

interface SideLinkVisual {
  key: string;
  sideId: string;
  storyId: string;
  mat: THREE.MeshBasicMaterial;
  baseColor: THREE.Color;
}

interface SceneCallbacks {
  onSelect: (selection: SelectionState) => void;
  onHover: (hovered: HoveredEntity | null) => void;
  onStats?: (stats: SceneStats) => void;
}

const MAJOR_CHARACTER_IDS = new Set([
  'jason',
  'lucia',
  'tomas',
  'cal',
  'brian',
  'mattia',
  'drequan',
  'raul',
  'valentina',
  'kordell',
  'gallo',
  'niko',
  'mendez',
  'abe',
  'rocco',
]);

export class UniverseScene {
  private container: HTMLElement;
  private labelLayer: HTMLDivElement;
  private callbacks: SceneCallbacks;

  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private composer: EffectComposer;
  private bloomPass: UnrealBloomPass;
  private controls: OrbitControls;

  private starField!: THREE.Points;
  private glowTexture: THREE.CanvasTexture;
  private characterLayer = new THREE.Group();
  private relationshipLayer = new THREE.Group();
  private storyLayer = new THREE.Group();
  private sideMissionsLayer = new THREE.Group();

  private charVisuals = new Map<string, CharVisual>();
  private relVisuals = new Map<string, RelVisual>();
  private storyNodeVisuals = new Map<string, StoryNodeVisual>();
  private storyEdgeVisuals = new Map<string, StoryEdgeVisual>();
  private sideMissionVisuals = new Map<string, SideMissionVisual>();
  private sideLinkVisuals: SideLinkVisual[] = [];

  private targetsCharacters: THREE.Object3D[] = [];
  private targetsRelationships: THREE.Object3D[] = [];
  private targetsStory: THREE.Object3D[] = [];
  private targetsSideMissions: THREE.Object3D[] = [];
  private activeTargets: THREE.Object3D[] = [];

  private disposableGeos: THREE.BufferGeometry[] = [];
  private disposableMats: THREE.Material[] = [];

  private raycaster = new THREE.Raycaster();
  private pointerNdc = new THREE.Vector2(-99, -99);
  private pointerScreen = { x: 0, y: 0 };
  private activePointers = new Map<
    number,
    { x: number; y: number; time: number; pointerType: string }
  >();
  private multiTouchGesture = false;
  private hoveredKey: string | null = null;
  private hoverDirty = false;
  private lastHoverCheckMs = 0;
  private isOrbitDragging = false;
  private visibleLabelBoxes: VisibleLabelBox[] = [];

  private viewportWidth = 1280;
  private viewportHeight = 720;
  private canvasRect: { left: number; top: number; width: number; height: number } = {
    left: 0,
    top: 0,
    width: 1280,
    height: 720,
  };
  private tempProj = new THREE.Vector3();
  private labelsDirty = true;

  private viewMode: ViewMode = 'all';
  private language: Language = 'en';
  private showMainStory = true;
  private showSideMissions = false;
  private qualityMode: QualityMode = 'auto';
  private useBloom = true;
  private currentSelection: SelectionState = null;
  private currentHighlight: HighlightResult | null = null;

  private fpsFrames = 0;
  private fpsLastReportMs = performance.now();
  private perfWindowFrames = 0;
  private perfWindowStartMs = performance.now();
  private lowFpsWindows = 0;

  private cameraAnim: {
    active: boolean;
    startTime: number;
    duration: number;
    fromPos: THREE.Vector3;
    toPos: THREE.Vector3;
    fromTarget: THREE.Vector3;
    toTarget: THREE.Vector3;
  } | null = null;

  private animFrameId = 0;
  private clock = new THREE.Clock();
  private disposed = false;
  private isHidden = false;

  constructor(
    container: HTMLElement,
    labelLayer: HTMLDivElement,
    callbacks: SceneCallbacks
  ) {
    this.container = container;
    this.labelLayer = labelLayer;
    this.callbacks = callbacks;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#06030d');
    this.scene.fog = new THREE.FogExp2('#070312', 0.003);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    this.viewportWidth = width;
    this.viewportHeight = height;

    const initialPose = this.getPresetPose('overview');
    this.camera = new THREE.PerspectiveCamera(
      this.isPortrait() ? 58 : 48,
      width / height,
      0.2,
      600
    );
    this.camera.position.set(...initialPose.pos);

    this.renderer = new THREE.WebGLRenderer({
      antialias: false,
      powerPreference: 'high-performance',
      stencil: false,
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    container.appendChild(this.renderer.domElement);
    this.updateCachedViewport();

    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    // Half-resolution bloom reduces fill-rate cost by ~75% while preserving glow
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(
        Math.max(1, Math.floor(width * 0.5)),
        Math.max(1, Math.floor(height * 0.5))
      ),
      0.52,
      0.4,
      0.3
    );
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.07;
    this.controls.minDistance = 6;
    this.controls.maxDistance = 300;
    this.controls.rotateSpeed = this.isMobileLayout() ? 0.72 : 1.0;
    this.controls.touches = {
      ONE: THREE.TOUCH.ROTATE,
      TWO: THREE.TOUCH.DOLLY_PAN,
    };
    this.controls.target.set(...initialPose.target);
    this.controls.addEventListener('start', () => {
      this.isOrbitDragging = true;
      this.cameraAnim = null;
    });
    this.controls.addEventListener('end', () => {
      this.isOrbitDragging = false;
    });
    this.controls.addEventListener('change', () => {
      this.labelsDirty = true;
    });

    this.glowTexture = this.createGlowTexture();

    this.setupLights();
    this.buildCosmicBackdrop();
    this.buildCharacters();
    this.buildRelationships();
    this.buildStoryConstellation();
    this.buildSideMissions();

    this.sideMissionsLayer.visible = false;
    this.scene.add(this.characterLayer);
    this.scene.add(this.relationshipLayer);
    this.scene.add(this.storyLayer);
    this.scene.add(this.sideMissionsLayer);

    this.updateLayerVisibility();

    this.bindEvents();
    this.startLoop();
  }

  private isMobileLayout(): boolean {
    return this.viewportWidth <= 768;
  }

  private isPortrait(): boolean {
    return this.viewportHeight > this.viewportWidth;
  }

  private getPresetPose(preset: CameraPreset): {
    pos: [number, number, number];
    target: [number, number, number];
  } {
    const portrait = this.isPortrait();
    if (preset === 'overview') {
      return portrait
        ? { pos: [22, 22, 188], target: [22, 0, 0] }
        : { pos: [22, 26, 134], target: [22, 0, 0] };
    }
    const base: Record<
      Exclude<CameraPreset, 'overview'>,
      { pos: [number, number, number]; target: [number, number, number] }
    > = {
      prologue: { pos: [-40, 14, 42], target: [-42, 4, 0] },
      vicecity: { pos: [10, 14, 46], target: [10, 0, 0] },
      endings: { pos: [82, 8, 68], target: [84, 0, 0] },
    };
    const p = base[preset];
    if (!portrait) return p;
    return {
      pos: [p.pos[0], p.pos[1], p.pos[2] * 1.28],
      target: p.target,
    };
  }

  private updateCachedViewport(): void {
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.viewportWidth = w;
    this.viewportHeight = h;
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.canvasRect = {
      left: rect.left,
      top: rect.top,
      width: rect.width || w,
      height: rect.height || h,
    };
  }

  private createGlowTexture(): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d')!;
    const grad = ctx.createRadialGradient(32, 32, 1, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.24, 'rgba(255, 255, 255, 0.7)');
    grad.addColorStop(0.58, 'rgba(255, 255, 255, 0.16)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }

  private setupLights(): void {
    const hemi = new THREE.HemisphereLight('#ff8ad4', '#00b4d8', 1.15);
    this.scene.add(hemi);

    const dir = new THREE.DirectionalLight('#ffe8f6', 0.9);
    dir.position.set(25, 45, 65);
    this.scene.add(dir);
  }

  private buildCosmicBackdrop(): void {
    const count = 1600;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#ffffff'),
      new THREE.Color('#ffd6ef'),
      new THREE.Color('#b6f9ff'),
      new THREE.Color('#ffe2a8'),
      new THREE.Color('#d2b5ff'),
    ];

    for (let i = 0; i < count; i++) {
      const r = 115 + Math.random() * 185;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta) + 18;
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      positions[i * 3 + 2] = r * Math.cos(phi);

      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    this.disposableGeos.push(starGeo);

    const starMat = new THREE.PointsMaterial({
      size: 0.85,
      map: this.glowTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.disposableMats.push(starMat);

    this.starField = new THREE.Points(starGeo, starMat);
    this.scene.add(this.starField);

    // Three balanced Vice City neon nebula clouds (minimal overdraw)
    const nebulaConfigs: Array<{
      pos: [number, number, number];
      scale: number;
      color: string;
      opacity: number;
    }> = [
      { pos: [-50, 14, -60], scale: 90, color: '#ff2e97', opacity: 0.14 },
      { pos: [16, -12, -68], scale: 105, color: '#5e17eb', opacity: 0.15 },
      { pos: [76, 12, -58], scale: 95, color: '#00f0ff', opacity: 0.13 },
    ];

    for (const cfg of nebulaConfigs) {
      const spriteMat = new THREE.SpriteMaterial({
        map: this.glowTexture,
        color: cfg.color,
        transparent: true,
        opacity: cfg.opacity,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      this.disposableMats.push(spriteMat);
      const sprite = new THREE.Sprite(spriteMat);
      sprite.position.set(...cfg.pos);
      sprite.scale.set(cfg.scale, cfg.scale * 0.75, 1);
      this.scene.add(sprite);
    }

    const grid = new THREE.GridHelper(220, 36, '#3a1660', '#1b0b30');
    grid.position.set(18, -29, 0);
    const gridMat = grid.material as THREE.Material;
    gridMat.transparent = true;
    gridMat.opacity = 0.2;
    this.disposableGeos.push(grid.geometry);
    this.disposableMats.push(gridMat);
    this.scene.add(grid);
  }

  private createDomLabel(
    text: string,
    variant: 'char' | 'rel' | 'story' | 'ending' | 'side'
  ): LabelEntry {
    const el = document.createElement('div');
    el.className = `universe-label universe-label--${variant}`;
    el.textContent = text;
    this.labelLayer.appendChild(el);
    const estWidth = Math.min(210, Math.max(54, text.length * 6.4 + 16));
    return {
      el,
      estWidth,
      lastOpacity: '0',
      lastTransform: '',
      lastSelected: false,
    };
  }

  private buildCharacters(): void {
    const unitSphereGeo = new THREE.SphereGeometry(1, 18, 18);
    const hitSphereGeo = new THREE.SphereGeometry(1, 8, 8);
    const unitRingGeo = new THREE.TorusGeometry(1.65, 0.045, 6, 32);
    const invisibleHitMat = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    this.disposableGeos.push(unitSphereGeo, hitSphereGeo, unitRingGeo);
    this.disposableMats.push(invisibleHitMat);

    for (const char of CHARACTERS) {
      const faction = FACTION_META[char.faction];
      const baseColor = new THREE.Color(faction.color);

      const group = new THREE.Group();
      group.position.set(...char.position);

      const mat = new THREE.MeshLambertMaterial({
        color: baseColor,
        emissive: baseColor,
        emissiveIntensity: 0.85,
        transparent: true,
        opacity: 1,
      });
      this.disposableMats.push(mat);

      const sphere = new THREE.Mesh(unitSphereGeo, mat);
      sphere.scale.setScalar(char.starRadius);
      group.add(sphere);

      const coronaMat = new THREE.SpriteMaterial({
        map: this.glowTexture,
        color: faction.glow,
        transparent: true,
        opacity: 0.52,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      this.disposableMats.push(coronaMat);

      const corona = new THREE.Sprite(coronaMat);
      corona.scale.setScalar(char.starRadius * 4.4);
      group.add(corona);

      let ring: THREE.Mesh | undefined;
      let ringMat: THREE.MeshBasicMaterial | undefined;
      if (['jason', 'lucia', 'tomas', 'raul', 'gallo', 'mendez'].includes(char.id)) {
        ringMat = new THREE.MeshBasicMaterial({
          color: baseColor,
          transparent: true,
          opacity: 0.65,
        });
        this.disposableMats.push(ringMat);
        ring = new THREE.Mesh(unitRingGeo, ringMat);
        ring.scale.setScalar(char.starRadius);
        ring.rotation.x = Math.PI * 0.38;
        ring.rotation.y = Math.PI * 0.15;
        group.add(ring);
      }

      const hitMesh = new THREE.Mesh(hitSphereGeo, invisibleHitMat);
      hitMesh.scale.setScalar(char.starRadius * 2.3);
      hitMesh.userData = { kind: 'character', id: char.id };
      group.add(hitMesh);

      this.targetsCharacters.push(hitMesh);

      this.characterLayer.add(group);

      const label = this.createDomLabel(loc(char.name, this.language), 'char');
      this.charVisuals.set(char.id, {
        group,
        sphere,
        mat,
        corona,
        ring,
        ringMat,
        hitMesh,
        baseColor,
        baseRadius: char.starRadius,
        label,
        isMajor: MAJOR_CHARACTER_IDS.has(char.id),
      });
    }
  }

  private buildRelationships(): void {
    const charPosMap = new Map<string, THREE.Vector3>(
      CHARACTERS.map((c) => [c.id, new THREE.Vector3(...c.position)])
    );

    const boxGeo = new THREE.BoxGeometry(0.95, 0.95, 0.95);
    const edgesGeo = new THREE.EdgesGeometry(boxGeo);
    const hitBoxGeo = new THREE.BoxGeometry(2.35, 2.35, 2.35);
    const invisibleHitMat = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    this.disposableGeos.push(boxGeo, edgesGeo, hitBoxGeo);
    this.disposableMats.push(invisibleHitMat);

    for (const rel of RELATIONSHIPS) {
      const pA = charPosMap.get(rel.fromId);
      const pB = charPosMap.get(rel.toId);
      if (!pA || !pB) continue;

      const relColor = new THREE.Color(RELATION_META[rel.type].color);
      const group = new THREE.Group();

      const mid = new THREE.Vector3().addVectors(pA, pB).multiplyScalar(0.5);
      if (rel.curveOffset) {
        mid.add(new THREE.Vector3(...rel.curveOffset));
      } else {
        mid.y += 1.4;
      }

      const curve = new THREE.QuadraticBezierCurve3(pA, mid, pB);
      const tubeGeo = new THREE.TubeGeometry(curve, 14, 0.055, 5, false);
      const tubeMat = new THREE.MeshBasicMaterial({
        color: relColor,
        transparent: true,
        opacity: 0.42,
      });
      this.disposableGeos.push(tubeGeo);
      this.disposableMats.push(tubeMat);

      const tube = new THREE.Mesh(tubeGeo, tubeMat);
      group.add(tube);

      const cubePoint = curve.getPoint(0.5);
      const cubeGroup = new THREE.Group();
      cubeGroup.position.copy(cubePoint);

      const cubeMat = new THREE.MeshLambertMaterial({
        color: relColor,
        emissive: relColor,
        emissiveIntensity: 0.85,
        transparent: true,
        opacity: 0.88,
      });
      this.disposableMats.push(cubeMat);

      const cubeMesh = new THREE.Mesh(boxGeo, cubeMat);
      cubeGroup.add(cubeMesh);

      const wireMat = new THREE.LineBasicMaterial({
        color: '#ffffff',
        transparent: true,
        opacity: 0.85,
      });
      this.disposableMats.push(wireMat);

      const wire = new THREE.LineSegments(edgesGeo, wireMat);
      wire.scale.setScalar(1.06);
      cubeGroup.add(wire);

      const hitMesh = new THREE.Mesh(hitBoxGeo, invisibleHitMat);
      hitMesh.userData = { kind: 'relationship', id: rel.id };
      cubeGroup.add(hitMesh);

      this.targetsRelationships.push(hitMesh);

      group.add(cubeGroup);
      this.relationshipLayer.add(group);

      const label = this.createDomLabel(loc(rel.title, this.language), 'rel');
      this.relVisuals.set(rel.id, {
        group,
        tube,
        tubeMat,
        cubeGroup,
        cubeMesh,
        cubeMat,
        wire,
        wireMat,
        hitMesh,
        baseColor: relColor,
        midpoint: cubePoint,
        label,
      });
    }
  }

  private buildStoryConstellation(): void {
    const nodePosMap = new Map<string, THREE.Vector3>(
      STORY_NODES.map((n) => [n.id, new THREE.Vector3(...n.position)])
    );

    const unitOctaGeo = new THREE.OctahedronGeometry(1, 0);
    const unitStartGeo = new THREE.OctahedronGeometry(1, 1);
    const unitDodecaGeo = new THREE.DodecahedronGeometry(1, 0);
    const unitRingGeo = new THREE.TorusGeometry(1.55, 0.055, 6, 30);
    const hitSphereGeo = new THREE.SphereGeometry(1, 8, 8);
    const pulseGeo = new THREE.SphereGeometry(0.28, 8, 8);
    const invisibleHitMat = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    this.disposableGeos.push(
      unitOctaGeo,
      unitStartGeo,
      unitDodecaGeo,
      unitRingGeo,
      hitSphereGeo,
      pulseGeo
    );
    this.disposableMats.push(invisibleHitMat);

    for (const node of STORY_NODES) {
      const baseColor = new THREE.Color(node.color);
      const group = new THREE.Group();
      group.position.set(...node.position);

      let radius = 0.82;
      let coreGeo: THREE.BufferGeometry = unitOctaGeo;
      if (node.kind === 'start') {
        radius = 1.35;
        coreGeo = unitStartGeo;
      } else if (node.kind === 'decision') {
        radius = 1.08;
      } else if (node.kind === 'ending' || node.kind === 'epilogue') {
        radius = 1.18;
        coreGeo = unitDodecaGeo;
      }

      const mat = new THREE.MeshLambertMaterial({
        color: baseColor,
        emissive: baseColor,
        emissiveIntensity: 0.95,
        transparent: true,
        opacity: 0.96,
      });
      this.disposableMats.push(mat);

      const core = new THREE.Mesh(coreGeo, mat);
      core.scale.setScalar(radius);
      group.add(core);

      const haloMat = new THREE.SpriteMaterial({
        map: this.glowTexture,
        color: baseColor,
        transparent: true,
        opacity: 0.52,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      this.disposableMats.push(haloMat);

      const halo = new THREE.Sprite(haloMat);
      halo.scale.setScalar(radius * 4.4);
      group.add(halo);

      let ring: THREE.Mesh | undefined;
      let ringMat: THREE.MeshBasicMaterial | undefined;
      if (node.kind === 'start' || node.kind === 'decision' || node.kind === 'ending') {
        ringMat = new THREE.MeshBasicMaterial({
          color: baseColor,
          transparent: true,
          opacity: 0.72,
        });
        this.disposableMats.push(ringMat);
        ring = new THREE.Mesh(unitRingGeo, ringMat);
        ring.scale.setScalar(radius);
        ring.rotation.x = Math.PI * 0.45;
        group.add(ring);
      }

      const hitMesh = new THREE.Mesh(hitSphereGeo, invisibleHitMat);
      hitMesh.scale.setScalar(radius * 2.4);
      hitMesh.userData = { kind: 'story', id: node.id };
      group.add(hitMesh);

      this.targetsStory.push(hitMesh);

      this.storyLayer.add(group);

      const variant = node.kind === 'ending' || node.kind === 'epilogue' ? 'ending' : 'story';
      const label = this.createDomLabel(
        loc(SHORT_STORY_LABELS[node.id] ?? node.title, this.language),
        variant
      );
      const alwaysShowLabel =
        node.kind === 'start' ||
        node.kind === 'decision' ||
        node.kind === 'ending' ||
        node.kind === 'epilogue' ||
        node.id === 's_ch3_vc' ||
        node.id === 's_ch4_pnr';

      this.storyNodeVisuals.set(node.id, {
        group,
        core,
        mat,
        halo,
        ring,
        ringMat,
        hitMesh,
        baseColor,
        label,
        alwaysShowLabel,
      });
    }

    for (let idx = 0; idx < STORY_EDGES.length; idx++) {
      const edge = STORY_EDGES[idx];
      const pFrom = nodePosMap.get(edge.fromId);
      const pTo = nodePosMap.get(edge.toId);
      if (!pFrom || !pTo) continue;

      const mid = new THREE.Vector3().addVectors(pFrom, pTo).multiplyScalar(0.5);
      const dy = pTo.y - pFrom.y;
      const dz = pTo.z - pFrom.z;
      mid.y += dy * 0.14;
      mid.z += dz * 0.14 + (Math.abs(dy) < 0.5 ? 0.6 : 0);

      const curve = new THREE.QuadraticBezierCurve3(pFrom, mid, pTo);
      const tubeGeo = new THREE.TubeGeometry(curve, 14, 0.11, 5, false);
      const mat = new THREE.MeshBasicMaterial({
        color: '#6e52a6',
        transparent: true,
        opacity: 0.45,
      });
      this.disposableGeos.push(tubeGeo);
      this.disposableMats.push(mat);

      const tube = new THREE.Mesh(tubeGeo, mat);
      this.storyLayer.add(tube);

      const pulseMat = new THREE.MeshBasicMaterial({
        color: '#00f0ff',
        transparent: true,
        opacity: 0,
      });
      this.disposableMats.push(pulseMat);

      const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat);
      pulseMesh.visible = false;
      this.storyLayer.add(pulseMesh);

      this.storyEdgeVisuals.set(edge.id, {
        id: edge.id,
        fromId: edge.fromId,
        toId: edge.toId,
        curve,
        tube,
        mat,
        pulseMesh,
        pulseMat,
        pulseOffset: (idx * 0.17) % 1,
      });
    }
  }

  private buildSideMissions(): void {
    const storyPosMap = new Map<string, THREE.Vector3>(
      STORY_NODES.map((n) => [n.id, new THREE.Vector3(...n.position)])
    );

    const unitSphereGeo = new THREE.SphereGeometry(1, 16, 16);
    const hitSphereGeo = new THREE.SphereGeometry(1, 8, 8);
    const unitRingGeo = new THREE.TorusGeometry(1.55, 0.04, 6, 26);
    const invisibleHitMat = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    this.disposableGeos.push(unitSphereGeo, hitSphereGeo, unitRingGeo);
    this.disposableMats.push(invisibleHitMat);

    for (const sm of SIDE_MISSIONS) {
      const catMeta = SIDE_MISSION_CATEGORY_META[sm.category];
      const baseColor = new THREE.Color(catMeta.color);
      const group = new THREE.Group();
      group.position.set(...sm.position);

      const mat = new THREE.MeshLambertMaterial({
        color: baseColor,
        emissive: baseColor,
        emissiveIntensity: 0.9,
        transparent: true,
        opacity: 1,
      });
      this.disposableMats.push(mat);

      const sphere = new THREE.Mesh(unitSphereGeo, mat);
      sphere.scale.setScalar(sm.starRadius);
      group.add(sphere);

      const coronaMat = new THREE.SpriteMaterial({
        map: this.glowTexture,
        color: catMeta.glow,
        transparent: true,
        opacity: 0.52,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      this.disposableMats.push(coronaMat);

      const corona = new THREE.Sprite(coronaMat);
      corona.scale.setScalar(sm.starRadius * 4.2);
      group.add(corona);

      const ringMat = new THREE.MeshBasicMaterial({
        color: baseColor,
        transparent: true,
        opacity: sm.missable ? 0.78 : 0.45,
      });
      this.disposableMats.push(ringMat);

      const ring = new THREE.Mesh(unitRingGeo, ringMat);
      ring.scale.setScalar(sm.starRadius);
      ring.rotation.x = Math.PI * 0.42;
      ring.rotation.y = Math.PI * 0.18;
      group.add(ring);

      const hitMesh = new THREE.Mesh(hitSphereGeo, invisibleHitMat);
      hitMesh.scale.setScalar(sm.starRadius * 2.4);
      hitMesh.userData = { kind: 'sideMission', id: sm.id };
      group.add(hitMesh);

      this.targetsSideMissions.push(hitMesh);
      this.sideMissionsLayer.add(group);

      const label = this.createDomLabel(loc(sm.shortLabel, this.language), 'side');
      this.sideMissionVisuals.set(sm.id, {
        group,
        sphere,
        mat,
        corona,
        ring,
        ringMat,
        hitMesh,
        baseColor,
        baseRadius: sm.starRadius,
        label,
      });

      // Curved link beams from this side mission star to each linked main-story node
      const pSide = new THREE.Vector3(...sm.position);
      for (const storyId of sm.linkedStoryNodeIds) {
        const pStory = storyPosMap.get(storyId);
        if (!pStory) continue;

        const mid = new THREE.Vector3().addVectors(pSide, pStory).multiplyScalar(0.5);
        mid.y += pSide.y > 0 ? 2.5 : -2.5;
        const curve = new THREE.QuadraticBezierCurve3(pSide, mid, pStory);
        const tubeGeo = new THREE.TubeGeometry(curve, 12, 0.05, 5, false);
        const linkMat = new THREE.MeshBasicMaterial({
          color: baseColor,
          transparent: true,
          opacity: 0.36,
        });
        this.disposableGeos.push(tubeGeo);
        this.disposableMats.push(linkMat);

        const tube = new THREE.Mesh(tubeGeo, linkMat);
        this.sideMissionsLayer.add(tube);

        this.sideLinkVisuals.push({
          key: `${sm.id}->${storyId}`,
          sideId: sm.id,
          storyId,
          mat: linkMat,
          baseColor,
        });
      }
    }
  }

  private updateLayerVisibility(): void {
    const showCharsAndRels = this.showMainStory && this.viewMode !== 'story';
    const showStory = this.showMainStory && this.viewMode !== 'characters';
    this.characterLayer.visible = showCharsAndRels;
    this.relationshipLayer.visible = showCharsAndRels;
    this.storyLayer.visible = showStory;
    this.sideMissionsLayer.visible = this.showSideMissions;

    const nextTargets: THREE.Object3D[] = [];
    if (showCharsAndRels) {
      nextTargets.push(...this.targetsCharacters, ...this.targetsRelationships);
    }
    if (showStory) {
      nextTargets.push(...this.targetsStory);
    }
    if (this.showSideMissions) {
      nextTargets.push(...this.targetsSideMissions);
    }
    this.activeTargets = nextTargets;
    this.labelsDirty = true;
  }

  public setLayerVisibility(layers: LayerVisibility): void {
    this.showMainStory = layers.mainStory;
    this.showSideMissions = layers.sideMissions;
    this.updateLayerVisibility();
  }

  public setViewMode(mode: ViewMode): void {
    this.viewMode = mode;
    this.updateLayerVisibility();
  }

  private setLabelText(entry: LabelEntry, text: string): void {
    entry.el.textContent = text;
    entry.estWidth = Math.min(210, Math.max(54, text.length * 6.4 + 16));
  }

  public setLanguage(lang: Language): void {
    if (this.language === lang) return;
    this.language = lang;

    for (const c of CHARACTERS) {
      const vis = this.charVisuals.get(c.id);
      if (vis) this.setLabelText(vis.label, loc(c.name, lang));
    }
    for (const r of RELATIONSHIPS) {
      const vis = this.relVisuals.get(r.id);
      if (vis) this.setLabelText(vis.label, loc(r.title, lang));
    }
    for (const n of STORY_NODES) {
      const vis = this.storyNodeVisuals.get(n.id);
      if (vis) {
        this.setLabelText(vis.label, loc(SHORT_STORY_LABELS[n.id] ?? n.title, lang));
      }
    }
    for (const sm of SIDE_MISSIONS) {
      const vis = this.sideMissionVisuals.get(sm.id);
      if (vis) this.setLabelText(vis.label, loc(sm.shortLabel, lang));
    }
    this.labelsDirty = true;
  }

  public setQualityMode(mode: QualityMode): void {
    this.qualityMode = mode;
    this.lowFpsWindows = 0;
    if (mode === 'performance') {
      this.useBloom = false;
      this.renderer.setPixelRatio(1);
    } else if (mode === 'high') {
      this.useBloom = true;
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    } else {
      this.useBloom = true;
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    }
    this.onResize();
  }

  public applyHighlight(
    selection: SelectionState,
    highlight: HighlightResult
  ): void {
    this.currentSelection = selection;
    this.currentHighlight = highlight;
    const hasSel = highlight.hasSelection;

    const cyan = new THREE.Color('#00f0ff');
    const hotPink = new THREE.Color('#ff2e97');
    const gold = new THREE.Color('#ffb347');
    const white = new THREE.Color('#ffffff');

    for (const [id, vis] of this.charVisuals.entries()) {
      const isSelected =
        selection?.kind === 'character' && selection.id === id;
      const isActive = !hasSel || highlight.activeCharacterIds.has(id);

      if (isSelected) {
        vis.mat.color.copy(white).lerp(vis.baseColor, 0.35);
        vis.mat.emissive.copy(vis.baseColor);
        vis.mat.emissiveIntensity = 1.6;
        vis.mat.opacity = 1;
        vis.corona.material.opacity = 0.9;
        vis.group.scale.setScalar(1.36);
      } else if (isActive) {
        vis.mat.color.copy(vis.baseColor);
        vis.mat.emissive.copy(vis.baseColor);
        vis.mat.emissiveIntensity = hasSel ? 1.2 : 0.85;
        vis.mat.opacity = 1;
        vis.corona.material.opacity = hasSel ? 0.68 : 0.52;
        vis.group.scale.setScalar(hasSel ? 1.14 : 1.0);
      } else {
        vis.mat.color.copy(vis.baseColor);
        vis.mat.emissive.copy(vis.baseColor);
        vis.mat.emissiveIntensity = 0.15;
        vis.mat.opacity = 0.2;
        vis.corona.material.opacity = 0.08;
        vis.group.scale.setScalar(0.82);
      }
      if (vis.ringMat) {
        vis.ringMat.opacity = isActive ? 0.75 : 0.1;
      }
    }

    const cubeMobileScale = this.isMobileLayout() ? 1.2 : 1.0;

    for (const [id, vis] of this.relVisuals.entries()) {
      const isSelected =
        selection?.kind === 'relationship' && selection.id === id;
      const isActive = !hasSel || highlight.activeRelationshipIds.has(id);

      if (isSelected) {
        vis.tubeMat.color.copy(white);
        vis.tubeMat.opacity = 1;

        vis.cubeMat.color.copy(gold);
        vis.cubeMat.emissive.copy(hotPink);
        vis.cubeMat.emissiveIntensity = 1.75;
        vis.cubeMat.opacity = 1;
        vis.wireMat.color.copy(white);
        vis.wireMat.opacity = 1;
        vis.cubeGroup.scale.setScalar(1.65 * cubeMobileScale);
      } else if (isActive) {
        vis.tubeMat.color.copy(vis.baseColor);
        vis.tubeMat.opacity = hasSel ? 0.82 : 0.42;

        vis.cubeMat.color.copy(vis.baseColor);
        vis.cubeMat.emissive.copy(vis.baseColor);
        vis.cubeMat.emissiveIntensity = hasSel ? 1.15 : 0.85;
        vis.cubeMat.opacity = 0.92;
        vis.wireMat.color.copy(white);
        vis.wireMat.opacity = 0.9;
        vis.cubeGroup.scale.setScalar((hasSel ? 1.24 : 1.0) * cubeMobileScale);
      } else {
        vis.tubeMat.color.copy(vis.baseColor);
        vis.tubeMat.opacity = 0.08;

        vis.cubeMat.color.copy(vis.baseColor);
        vis.cubeMat.emissive.copy(vis.baseColor);
        vis.cubeMat.emissiveIntensity = 0.1;
        vis.cubeMat.opacity = 0.16;
        vis.wireMat.opacity = 0.14;
        vis.cubeGroup.scale.setScalar(0.75 * cubeMobileScale);
      }
    }

    for (const [id, vis] of this.storyNodeVisuals.entries()) {
      const isPivot = highlight.pivotStoryNodeIds.has(id);
      const isPast = highlight.pastStoryNodeIds.has(id);
      const isFuture = highlight.futureStoryNodeIds.has(id);

      if (!hasSel) {
        vis.mat.color.copy(vis.baseColor);
        vis.mat.emissive.copy(vis.baseColor);
        vis.mat.emissiveIntensity = 0.95;
        vis.mat.opacity = 0.96;
        vis.halo.material.color.copy(vis.baseColor);
        vis.halo.material.opacity = 0.52;
        vis.group.scale.setScalar(1.0);
        if (vis.ringMat) vis.ringMat.opacity = 0.72;
      } else if (isPivot) {
        vis.mat.color.copy(white);
        vis.mat.emissive.copy(gold);
        vis.mat.emissiveIntensity = 1.75;
        vis.mat.opacity = 1;
        vis.halo.material.color.copy(gold);
        vis.halo.material.opacity = 0.92;
        vis.group.scale.setScalar(1.42);
        if (vis.ringMat) vis.ringMat.opacity = 1;
      } else if (isPast) {
        vis.mat.color.copy(cyan);
        vis.mat.emissive.copy(cyan);
        vis.mat.emissiveIntensity = 1.35;
        vis.mat.opacity = 1;
        vis.halo.material.color.copy(cyan);
        vis.halo.material.opacity = 0.78;
        vis.group.scale.setScalar(1.18);
        if (vis.ringMat) vis.ringMat.opacity = 0.9;
      } else if (isFuture) {
        vis.mat.color.copy(vis.baseColor).lerp(hotPink, 0.35);
        vis.mat.emissive.copy(hotPink);
        vis.mat.emissiveIntensity = 1.4;
        vis.mat.opacity = 1;
        vis.halo.material.color.copy(hotPink);
        vis.halo.material.opacity = 0.82;
        vis.group.scale.setScalar(1.22);
        if (vis.ringMat) vis.ringMat.opacity = 0.92;
      } else {
        vis.mat.color.copy(vis.baseColor);
        vis.mat.emissive.copy(vis.baseColor);
        vis.mat.emissiveIntensity = 0.12;
        vis.mat.opacity = 0.16;
        vis.halo.material.opacity = 0.06;
        vis.group.scale.setScalar(0.8);
        if (vis.ringMat) vis.ringMat.opacity = 0.08;
      }
    }

    for (const [id, vis] of this.storyEdgeVisuals.entries()) {
      const isPast = highlight.pastStoryEdgeIds.has(id);
      const isFuture = highlight.futureStoryEdgeIds.has(id);

      if (!hasSel) {
        vis.mat.color.set('#7e62bd');
        vis.mat.opacity = 0.45;
        vis.pulseMesh.visible = false;
      } else if (isPast) {
        vis.mat.color.copy(cyan);
        vis.mat.opacity = 0.98;
        vis.pulseMesh.visible = true;
        vis.pulseMat.color.set('#b8fbff');
        vis.pulseMat.opacity = 0.95;
      } else if (isFuture) {
        vis.mat.color.copy(hotPink).lerp(gold, 0.25);
        vis.mat.opacity = 0.98;
        vis.pulseMesh.visible = true;
        vis.pulseMat.color.set('#ffd0ea');
        vis.pulseMat.opacity = 0.95;
      } else {
        vis.mat.color.set('#382954');
        vis.mat.opacity = 0.12;
        vis.pulseMesh.visible = false;
      }
    }

    for (const [id, vis] of this.sideMissionVisuals.entries()) {
      const isSelected =
        selection?.kind === 'sideMission' && selection.id === id;
      const isActive = !hasSel || highlight.activeSideMissionIds.has(id);

      if (isSelected) {
        vis.mat.color.copy(white).lerp(vis.baseColor, 0.3);
        vis.mat.emissive.copy(gold);
        vis.mat.emissiveIntensity = 1.65;
        vis.mat.opacity = 1;
        vis.corona.material.opacity = 0.92;
        vis.ringMat.opacity = 1;
        vis.group.scale.setScalar(1.42);
      } else if (isActive) {
        vis.mat.color.copy(vis.baseColor);
        vis.mat.emissive.copy(vis.baseColor);
        vis.mat.emissiveIntensity = hasSel ? 1.25 : 0.9;
        vis.mat.opacity = 1;
        vis.corona.material.opacity = hasSel ? 0.72 : 0.52;
        vis.ringMat.opacity = hasSel ? 0.85 : 0.55;
        vis.group.scale.setScalar(hasSel ? 1.18 : 1.0);
      } else {
        vis.mat.color.copy(vis.baseColor);
        vis.mat.emissive.copy(vis.baseColor);
        vis.mat.emissiveIntensity = 0.14;
        vis.mat.opacity = 0.18;
        vis.corona.material.opacity = 0.08;
        vis.ringMat.opacity = 0.12;
        vis.group.scale.setScalar(0.82);
      }
    }

    for (const link of this.sideLinkVisuals) {
      const isActive = !hasSel || highlight.activeSideLinkKeys.has(link.key);
      if (!hasSel) {
        link.mat.color.copy(link.baseColor);
        link.mat.opacity = 0.36;
      } else if (isActive) {
        link.mat.color.copy(gold).lerp(link.baseColor, 0.35);
        link.mat.opacity = 0.95;
      } else {
        link.mat.color.copy(link.baseColor);
        link.mat.opacity = 0.06;
      }
    }

    this.labelsDirty = true;
  }

  public focusCameraPreset(preset: CameraPreset): void {
    const p = this.getPresetPose(preset);
    this.flyTo(new THREE.Vector3(...p.pos), new THREE.Vector3(...p.target));
  }

  public focusOnEntity(selection: SelectionState): void {
    if (!selection) return;
    let center: THREE.Vector3 | null = null;
    let dist = 28;

    if (selection.kind === 'character') {
      const vis = this.charVisuals.get(selection.id);
      if (vis) {
        center = vis.group.position.clone();
        dist = 24;
      }
    } else if (selection.kind === 'relationship') {
      const vis = this.relVisuals.get(selection.id);
      if (vis) {
        center = vis.midpoint.clone();
        dist = 22;
      }
    } else if (selection.kind === 'story') {
      const vis = this.storyNodeVisuals.get(selection.id);
      if (vis) {
        center = vis.group.position.clone();
        dist = 34;
      }
    } else if (selection.kind === 'sideMission') {
      const vis = this.sideMissionVisuals.get(selection.id);
      if (vis) {
        center = vis.group.position.clone();
        dist = 28;
      }
    }

    if (!center) return;
    if (this.isPortrait()) {
      dist *= 1.22;
    }
    if (this.isMobileLayout()) {
      center.y -= 3.0;
    }
    const dir = new THREE.Vector3()
      .subVectors(this.camera.position, this.controls.target)
      .normalize();
    if (dir.lengthSq() < 0.01) dir.set(0, 0.3, 1).normalize();
    const toPos = center.clone().add(dir.multiplyScalar(dist));
    this.flyTo(toPos, center);
  }

  private flyTo(toPos: THREE.Vector3, toTarget: THREE.Vector3): void {
    this.cameraAnim = {
      active: true,
      startTime: performance.now(),
      duration: 750,
      fromPos: this.camera.position.clone(),
      toPos,
      fromTarget: this.controls.target.clone(),
      toTarget,
    };
  }

  private onResize = (): void => {
    if (this.disposed) return;
    this.updateCachedViewport();
    const w = this.viewportWidth;
    const h = this.viewportHeight;
    this.camera.fov = this.isPortrait() ? 58 : 48;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.controls.rotateSpeed = this.isMobileLayout() ? 0.72 : 1.0;
    this.renderer.setSize(w, h);
    this.composer.setSize(w, h);
    this.bloomPass.setSize(
      Math.max(1, Math.floor(w * 0.5)),
      Math.max(1, Math.floor(h * 0.5))
    );
    if (this.currentHighlight) {
      this.applyHighlight(this.currentSelection, this.currentHighlight);
    }
    this.labelsDirty = true;
  };

  private bindEvents(): void {
    const dom = this.renderer.domElement;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      this.pointerScreen.x = e.clientX;
      this.pointerScreen.y = e.clientY;
      this.pointerNdc.x =
        ((e.clientX - this.canvasRect.left) / this.canvasRect.width) * 2 - 1;
      this.pointerNdc.y =
        -((e.clientY - this.canvasRect.top) / this.canvasRect.height) * 2 + 1;
      this.hoverDirty = true;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        this.updateCachedViewport();
      }
      this.activePointers.set(e.pointerId, {
        x: e.clientX,
        y: e.clientY,
        time: performance.now(),
        pointerType: e.pointerType,
      });
      if (this.activePointers.size > 1) {
        this.multiTouchGesture = true;
      }
    };

    const onPointerCancel = (e: PointerEvent) => {
      this.activePointers.delete(e.pointerId);
      if (this.activePointers.size === 0) {
        this.multiTouchGesture = false;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      const start = this.activePointers.get(e.pointerId);
      this.activePointers.delete(e.pointerId);

      if (this.multiTouchGesture) {
        if (this.activePointers.size === 0) {
          this.multiTouchGesture = false;
        }
        return;
      }
      if (this.activePointers.size > 0) return;

      const isTouch = e.pointerType === 'touch' || start?.pointerType === 'touch';
      const dx = e.clientX - (start?.x ?? e.clientX);
      const dy = e.clientY - (start?.y ?? e.clientY);
      const elapsedMs = performance.now() - (start?.time ?? performance.now());
      const maxMove = isTouch ? 18 : 6;
      const maxTime = isTouch ? 450 : 600;
      if (Math.hypot(dx, dy) > maxMove || elapsedMs > maxTime) return;

      const hit = this.pickEntityAtScreen(e.clientX, e.clientY, isTouch);
      if (hit) {
        this.spawnTapRipple(hit.screenX, hit.screenY, hit.color);
        if (isTouch) {
          this.hoveredKey = null;
          this.callbacks.onHover(null);
        }
        this.callbacks.onSelect({ kind: hit.kind, id: hit.id });
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        this.isHidden = true;
        cancelAnimationFrame(this.animFrameId);
      } else {
        this.isHidden = false;
        this.clock.getDelta();
        this.fpsLastReportMs = performance.now();
        this.perfWindowStartMs = performance.now();
        this.fpsFrames = 0;
        this.perfWindowFrames = 0;
        this.startLoop();
      }
    };

    dom.addEventListener('pointermove', onPointerMove, { passive: true });
    dom.addEventListener('pointerdown', onPointerDown, { passive: true });
    dom.addEventListener('pointerup', onPointerUp, { passive: true });
    dom.addEventListener('pointercancel', onPointerCancel, { passive: true });
    window.addEventListener('resize', this.onResize, { passive: true });
    window.visualViewport?.addEventListener('resize', this.onResize, {
      passive: true,
    });
    document.addEventListener('visibilitychange', onVisibilityChange);

    this.cleanupListeners = () => {
      dom.removeEventListener('pointermove', onPointerMove);
      dom.removeEventListener('pointerdown', onPointerDown);
      dom.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('pointercancel', onPointerCancel);
      window.removeEventListener('resize', this.onResize);
      window.visualViewport?.removeEventListener('resize', this.onResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }

  private cleanupListeners: () => void = () => {};

  private spawnTapRipple(screenX: number, screenY: number, color: string): void {
    const el = document.createElement('div');
    el.className = 'tap-ripple';
    el.style.left = `${screenX.toFixed(1)}px`;
    el.style.top = `${screenY.toFixed(1)}px`;
    el.style.setProperty('--ripple-color', color);
    this.labelLayer.appendChild(el);
    window.setTimeout(() => {
      el.remove();
    }, 420);
  }

  private getEntityColor(
    kind: 'character' | 'relationship' | 'story' | 'sideMission',
    id: string
  ): string {
    if (kind === 'character') {
      const c = this.charVisuals.get(id);
      return c ? `#${c.baseColor.getHexString()}` : '#00f0ff';
    }
    if (kind === 'relationship') {
      const r = this.relVisuals.get(id);
      return r ? `#${r.baseColor.getHexString()}` : '#ff2e97';
    }
    if (kind === 'story') {
      const s = this.storyNodeVisuals.get(id);
      return s ? `#${s.baseColor.getHexString()}` : '#ffb347';
    }
    const sm = this.sideMissionVisuals.get(id);
    return sm ? `#${sm.baseColor.getHexString()}` : '#c77dff';
  }

  private getEntityWorldPos(
    kind: 'character' | 'relationship' | 'story' | 'sideMission',
    id: string
  ): THREE.Vector3 | null {
    if (kind === 'character') {
      return this.charVisuals.get(id)?.group.position ?? null;
    }
    if (kind === 'relationship') {
      return this.relVisuals.get(id)?.midpoint ?? null;
    }
    if (kind === 'story') {
      return this.storyNodeVisuals.get(id)?.group.position ?? null;
    }
    return this.sideMissionVisuals.get(id)?.group.position ?? null;
  }

  private isEntityHighlighted(
    kind: 'character' | 'relationship' | 'story' | 'sideMission',
    id: string
  ): boolean {
    if (!this.currentHighlight?.hasSelection) return false;
    if (kind === 'character') {
      return this.currentHighlight.activeCharacterIds.has(id);
    }
    if (kind === 'relationship') {
      return this.currentHighlight.activeRelationshipIds.has(id);
    }
    if (kind === 'story') {
      return (
        this.currentHighlight.pivotStoryNodeIds.has(id) ||
        this.currentHighlight.pastStoryNodeIds.has(id) ||
        this.currentHighlight.futureStoryNodeIds.has(id)
      );
    }
    return this.currentHighlight.activeSideMissionIds.has(id);
  }

  private pickEntityAtScreen(
    clientX: number,
    clientY: number,
    isTouch: boolean
  ): {
    kind: 'character' | 'relationship' | 'story' | 'sideMission';
    id: string;
    screenX: number;
    screenY: number;
    color: string;
  } | null {
    const localX = clientX - this.canvasRect.left;
    const localY = clientY - this.canvasRect.top;
    const cw = this.canvasRect.width || this.viewportWidth;
    const ch = this.canvasRect.height || this.viewportHeight;

    this.pointerNdc.x = (localX / cw) * 2 - 1;
    this.pointerNdc.y = -(localY / ch) * 2 + 1;

    const directHit = this.pickEntity();

    interface ScreenCandidate {
      kind: 'character' | 'relationship' | 'story' | 'sideMission';
      id: string;
      sx: number;
      sy: number;
      distPx: number;
      camDist: number;
      color: string;
    }

    const candidates: ScreenCandidate[] = [];
    const proj = this.tempProj;

    const pushCandidate = (
      kind: 'character' | 'relationship' | 'story' | 'sideMission',
      id: string,
      worldPos: THREE.Vector3,
      color: string
    ) => {
      proj.copy(worldPos).project(this.camera);
      if (proj.z < -1 || proj.z > 1) return;
      const sx = (proj.x * 0.5 + 0.5) * cw;
      const sy = (-proj.y * 0.5 + 0.5) * ch;
      const distPx = Math.hypot(sx - localX, sy - localY);
      const camDist = this.camera.position.distanceTo(worldPos);
      candidates.push({ kind, id, sx, sy, distPx, camDist, color });
    };

    if (this.characterLayer.visible) {
      for (const [id, vis] of this.charVisuals.entries()) {
        pushCandidate(
          'character',
          id,
          vis.group.position,
          `#${vis.baseColor.getHexString()}`
        );
      }
    }
    if (this.relationshipLayer.visible) {
      for (const [id, vis] of this.relVisuals.entries()) {
        pushCandidate(
          'relationship',
          id,
          vis.midpoint,
          `#${vis.baseColor.getHexString()}`
        );
      }
    }
    if (this.storyLayer.visible) {
      for (const [id, vis] of this.storyNodeVisuals.entries()) {
        pushCandidate(
          'story',
          id,
          vis.group.position,
          `#${vis.baseColor.getHexString()}`
        );
      }
    }
    if (this.sideMissionsLayer.visible) {
      for (const [id, vis] of this.sideMissionVisuals.entries()) {
        pushCandidate(
          'sideMission',
          id,
          vis.group.position,
          `#${vis.baseColor.getHexString()}`
        );
      }
    }

    const labelPad = 3;
    const labelHit = this.visibleLabelBoxes.find(
      (b) =>
        localX >= b.l - labelPad &&
        localX <= b.r + labelPad &&
        localY >= b.t - labelPad &&
        localY <= b.b + labelPad
    );

    const hasTightDifferentEntity = labelHit
      ? candidates.some(
          (c) =>
            c.distPx <= 14 &&
            !(c.kind === labelHit.kind && c.id === labelHit.id)
        )
      : false;

    const projectSingle = (
      kind: 'character' | 'relationship' | 'story' | 'sideMission',
      id: string
    ) => {
      const worldPos = this.getEntityWorldPos(kind, id);
      let screenX = localX;
      let screenY = localY;
      if (worldPos) {
        proj.copy(worldPos).project(this.camera);
        if (proj.z >= -1 && proj.z <= 1) {
          screenX = (proj.x * 0.5 + 0.5) * cw;
          screenY = (-proj.y * 0.5 + 0.5) * ch;
        }
      }
      return {
        kind,
        id,
        screenX,
        screenY,
        color: this.getEntityColor(kind, id),
      };
    };

    if (!isTouch) {
      if (directHit) {
        return projectSingle(directHit.kind, directHit.id);
      }
      if (labelHit && !hasTightDifferentEntity) {
        return projectSingle(labelHit.kind, labelHit.id);
      }
      let bestMouse: ScreenCandidate | null = null;
      for (const c of candidates) {
        if (c.distPx <= 14 && (!bestMouse || c.distPx < bestMouse.distPx)) {
          bestMouse = c;
        }
      }
      if (bestMouse) {
        return {
          kind: bestMouse.kind,
          id: bestMouse.id,
          screenX: bestMouse.sx,
          screenY: bestMouse.sy,
          color: bestMouse.color,
        };
      }
      return null;
    }

    if (labelHit && !hasTightDifferentEntity) {
      return projectSingle(labelHit.kind, labelHit.id);
    }

    let bestTouch: ScreenCandidate | null = null;
    let bestScore = Infinity;

    for (const c of candidates) {
      const matchesDirect =
        directHit?.kind === c.kind && directHit.id === c.id;
      if (c.distPx > 44 && !matchesDirect) continue;

      let score = c.distPx;
      if (matchesDirect) score -= 7;
      if (c.kind === 'relationship' && c.distPx <= 28) score -= 3.5;
      if (this.isEntityHighlighted(c.kind, c.id)) score -= 4;
      score += Math.min(c.camDist * 0.02, 6);

      if (score < bestScore) {
        bestScore = score;
        bestTouch = c;
      }
    }

    if (bestTouch) {
      return {
        kind: bestTouch.kind,
        id: bestTouch.id,
        screenX: bestTouch.sx,
        screenY: bestTouch.sy,
        color: bestTouch.color,
      };
    }

    return directHit ? projectSingle(directHit.kind, directHit.id) : null;
  }

  private pickEntity(): {
    kind: 'character' | 'relationship' | 'story' | 'sideMission';
    id: string;
  } | null {
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    const hits = this.raycaster.intersectObjects(this.activeTargets, false);
    if (hits.length === 0) return null;
    const data = hits[0].object.userData as {
      kind?: 'character' | 'relationship' | 'story' | 'sideMission';
      id?: string;
    };
    if (!data.kind || !data.id) return null;
    return { kind: data.kind, id: data.id };
  }

  private performHoverRaycast(): void {
    const hit = this.pickEntity();
    if (hit) {
      const key = `${hit.kind}:${hit.id}`;
      if (this.hoveredKey !== key) {
        this.hoveredKey = key;
        this.renderer.domElement.style.cursor = 'pointer';
        this.labelsDirty = true;
      }
      this.callbacks.onHover({
        kind: hit.kind,
        id: hit.id,
        screenX: this.pointerScreen.x,
        screenY: this.pointerScreen.y,
      });
    } else if (this.hoveredKey !== null) {
      this.hoveredKey = null;
      this.renderer.domElement.style.cursor = 'grab';
      this.labelsDirty = true;
      this.callbacks.onHover(null);
    }
  }

  private setLabelHidden(entry: LabelEntry): void {
    if (entry.lastOpacity !== '0') {
      entry.el.style.opacity = '0';
      entry.lastOpacity = '0';
    }
  }

  private updateLabels(): void {
    this.labelsDirty = false;
    this.visibleLabelBoxes = [];
    const w = this.viewportWidth;
    const h = this.viewportHeight;
    const hasSel = Boolean(this.currentHighlight?.hasSelection);
    const mobile = this.isMobileLayout();
    const drawerGuardX = !mobile && this.currentSelection ? w - 412 : w - 12;
    const topGuardY = mobile ? 98 : 78;
    const bottomGuardY = mobile
      ? this.currentSelection
        ? Math.round(h * 0.55)
        : h - 62
      : h - 22;
    const proj = this.tempProj;

    const candidates: LabelCandidate[] = [];

    const tryQueueLabel = (
      kind: 'character' | 'relationship' | 'story' | 'sideMission',
      id: string,
      entry: LabelEntry,
      worldPos: THREE.Vector3,
      yOffsetPx: number,
      show: boolean,
      priority: number,
      isSelectedStyle: boolean
    ) => {
      if (entry.lastSelected !== isSelectedStyle) {
        entry.el.classList.toggle('is-selected', isSelectedStyle);
        entry.lastSelected = isSelectedStyle;
      }
      if (!show) {
        this.setLabelHidden(entry);
        return;
      }
      proj.copy(worldPos).project(this.camera);
      if (proj.z > 1 || proj.z < -1) {
        this.setLabelHidden(entry);
        return;
      }
      const x = (proj.x * 0.5 + 0.5) * w;
      const y = (-proj.y * 0.5 + 0.5) * h + yOffsetPx;
      const estW = entry.estWidth;
      const estH = 22;

      if (
        x - estW * 0.5 < 12 ||
        x + estW * 0.5 > drawerGuardX ||
        y - estH < topGuardY ||
        y > bottomGuardY
      ) {
        this.setLabelHidden(entry);
        return;
      }

      candidates.push({
        kind,
        id,
        entry,
        x,
        y,
        priority,
        width: estW,
        height: estH,
      });
    };

    for (const [id, vis] of this.charVisuals.entries()) {
      const isHovered = this.hoveredKey === `character:${id}`;
      const isSelected =
        this.currentSelection?.kind === 'character' &&
        this.currentSelection.id === id;
      const isActive = Boolean(this.currentHighlight?.activeCharacterIds.has(id));
      const show =
        this.characterLayer.visible &&
        (isHovered || isSelected || (hasSel ? isActive : vis.isMajor));
      const prio =
        isSelected || isHovered
          ? 100
          : ['jason', 'lucia', 'tomas'].includes(id)
            ? 80
            : 40;
      tryQueueLabel(
        'character',
        id,
        vis.label,
        vis.group.position,
        -18,
        show,
        prio,
        isSelected
      );
    }

    for (const [id, vis] of this.relVisuals.entries()) {
      const isHovered = this.hoveredKey === `relationship:${id}`;
      const isSelected =
        this.currentSelection?.kind === 'relationship' &&
        this.currentSelection.id === id;
      const show = this.relationshipLayer.visible && (isSelected || isHovered);
      tryQueueLabel(
        'relationship',
        id,
        vis.label,
        vis.midpoint,
        -16,
        show,
        110,
        isSelected
      );
    }

    for (const [id, vis] of this.storyNodeVisuals.entries()) {
      const isHovered = this.hoveredKey === `story:${id}`;
      const isSelected =
        this.currentSelection?.kind === 'story' &&
        this.currentSelection.id === id;
      const isPivot = Boolean(this.currentHighlight?.pivotStoryNodeIds.has(id));
      const isPast = Boolean(this.currentHighlight?.pastStoryNodeIds.has(id));
      const isFuture = Boolean(this.currentHighlight?.futureStoryNodeIds.has(id));
      const show =
        this.storyLayer.visible &&
        (isHovered ||
          isSelected ||
          isPivot ||
          (hasSel ? isPast || isFuture : vis.alwaysShowLabel));
      const prio =
        isSelected || isHovered || isPivot
          ? 105
          : isFuture
            ? 75
            : isPast
              ? 60
              : 55;
      tryQueueLabel(
        'story',
        id,
        vis.label,
        vis.group.position,
        -20,
        show,
        prio,
        isSelected || isPivot
      );
    }

    for (const [id, vis] of this.sideMissionVisuals.entries()) {
      const isHovered = this.hoveredKey === `sideMission:${id}`;
      const isSelected =
        this.currentSelection?.kind === 'sideMission' &&
        this.currentSelection.id === id;
      const isActive = Boolean(this.currentHighlight?.activeSideMissionIds.has(id));
      const show =
        this.sideMissionsLayer.visible &&
        (isHovered || isSelected || !hasSel || isActive);
      const prio = isSelected || isHovered ? 108 : isActive && hasSel ? 72 : 35;
      tryQueueLabel(
        'sideMission',
        id,
        vis.label,
        vis.group.position,
        -18,
        show,
        prio,
        isSelected
      );
    }

    candidates.sort((a, b) => b.priority - a.priority);
    const placed: Array<{ l: number; r: number; t: number; b: number }> = [];
    const pad = 5;

    for (const c of candidates) {
      const box = {
        l: c.x - c.width * 0.5 - pad,
        r: c.x + c.width * 0.5 + pad,
        t: c.y - c.height - pad,
        b: c.y + pad,
      };
      const overlaps = placed.some(
        (p) => !(box.r < p.l || box.l > p.r || box.b < p.t || box.t > p.b)
      );
      if (overlaps) {
        this.setLabelHidden(c.entry);
      } else {
        placed.push(box);
        this.visibleLabelBoxes.push({
          kind: c.kind,
          id: c.id,
          l: c.x - c.width * 0.5,
          r: c.x + c.width * 0.5,
          t: c.y - c.height,
          b: c.y,
        });
        const tf = `translate3d(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px, 0) translate(-50%, -100%)`;
        if (c.entry.lastTransform !== tf) {
          c.entry.el.style.transform = tf;
          c.entry.lastTransform = tf;
        }
        if (c.entry.lastOpacity !== '1') {
          c.entry.el.style.opacity = '1';
          c.entry.lastOpacity = '1';
        }
      }
    }
  }

  private startLoop(): void {
    cancelAnimationFrame(this.animFrameId);
    if (!this.disposed && !this.isHidden) {
      this.animFrameId = requestAnimationFrame(this.animate);
    }
  }

  private animate = (): void => {
    if (this.disposed || this.isHidden) return;
    this.animFrameId = requestAnimationFrame(this.animate);

    const now = performance.now();
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.elapsedTime;

    // Adaptive FPS & stats monitor
    this.fpsFrames++;
    this.perfWindowFrames++;
    const reportDelta = now - this.fpsLastReportMs;
    if (reportDelta >= 1000) {
      const fps = Math.round((this.fpsFrames * 1000) / reportDelta);
      this.fpsFrames = 0;
      this.fpsLastReportMs = now;
      this.callbacks.onStats?.({ fps, bloomActive: this.useBloom });
    }

    if (this.qualityMode === 'auto' && this.useBloom) {
      const winDelta = now - this.perfWindowStartMs;
      if (winDelta >= 1500) {
        const winFps = (this.perfWindowFrames * 1000) / winDelta;
        this.perfWindowFrames = 0;
        this.perfWindowStartMs = now;
        if (winFps < 42) {
          this.lowFpsWindows++;
          if (this.lowFpsWindows >= 2) {
            this.useBloom = false;
            this.renderer.setPixelRatio(1);
            this.onResize();
          }
        } else {
          this.lowFpsWindows = 0;
        }
      }
    }

    // Throttled hover raycast (max ~30Hz, skipped during orbit drag)
    if (this.hoverDirty && !this.isOrbitDragging && now - this.lastHoverCheckMs >= 32) {
      this.hoverDirty = false;
      this.lastHoverCheckMs = now;
      this.performHoverRaycast();
    }

    // Smooth camera fly-to
    if (this.cameraAnim && this.cameraAnim.active) {
      const tRaw = (now - this.cameraAnim.startTime) / this.cameraAnim.duration;
      const t = Math.min(1, tRaw);
      const ease = 1 - Math.pow(1 - t, 3);
      this.camera.position.lerpVectors(
        this.cameraAnim.fromPos,
        this.cameraAnim.toPos,
        ease
      );
      this.controls.target.lerpVectors(
        this.cameraAnim.fromTarget,
        this.cameraAnim.toTarget,
        ease
      );
      this.labelsDirty = true;
      if (t >= 1) {
        this.cameraAnim.active = false;
      }
    }

    if (this.starField) {
      this.starField.rotation.y += dt * 0.008;
    }

    if (this.characterLayer.visible) {
      for (const [id, vis] of this.charVisuals.entries()) {
        if (vis.ring) {
          vis.ring.rotation.z += dt * 0.45;
        }
        if (this.hoveredKey === `character:${id}`) {
          vis.corona.scale.setScalar(vis.baseRadius * 5.2);
        } else {
          const pulse = 1 + Math.sin(elapsed * 2.1 + vis.group.position.x * 0.2) * 0.06;
          vis.corona.scale.setScalar(vis.baseRadius * 4.4 * pulse);
        }
      }

      const hasSel = Boolean(this.currentHighlight?.hasSelection);
      const cubeMobileScale = this.isMobileLayout() ? 1.2 : 1.0;
      for (const [id, vis] of this.relVisuals.entries()) {
        const isHovered = this.hoveredKey === `relationship:${id}`;
        const isSelected =
          this.currentSelection?.kind === 'relationship' &&
          this.currentSelection.id === id;
        const speed = isHovered || isSelected ? 1.85 : 0.55;
        vis.cubeGroup.rotation.x += dt * speed * 0.8;
        vis.cubeGroup.rotation.y += dt * speed;
        if (isHovered && !isSelected) {
          vis.cubeGroup.scale.setScalar(1.42 * cubeMobileScale);
        } else if (!isSelected) {
          const isActive =
            !hasSel || Boolean(this.currentHighlight?.activeRelationshipIds.has(id));
          vis.cubeGroup.scale.setScalar(
            (isActive ? (hasSel ? 1.24 : 1.0) : 0.75) * cubeMobileScale
          );
        }
      }
    }

    if (this.storyLayer.visible) {
      for (const vis of this.storyNodeVisuals.values()) {
        vis.core.rotation.y += dt * 0.65;
        if (vis.ring) {
          vis.ring.rotation.z -= dt * 0.5;
        }
      }

      for (const edge of this.storyEdgeVisuals.values()) {
        if (edge.pulseMesh.visible) {
          const t = (elapsed * 0.52 + edge.pulseOffset) % 1;
          edge.curve.getPointAt(t, edge.pulseMesh.position);
        }
      }
    }

    if (this.sideMissionsLayer.visible) {
      for (const [id, vis] of this.sideMissionVisuals.entries()) {
        vis.ring.rotation.z += dt * 0.55;
        if (this.hoveredKey === `sideMission:${id}`) {
          vis.corona.scale.setScalar(vis.baseRadius * 5.0);
        } else {
          const pulse = 1 + Math.sin(elapsed * 2.3 + vis.group.position.x * 0.25) * 0.06;
          vis.corona.scale.setScalar(vis.baseRadius * 4.2 * pulse);
        }
      }
    }

    this.controls.update();
    if (this.labelsDirty) {
      this.updateLabels();
    }

    if (this.useBloom) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  };

  public dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.animFrameId);
    this.cleanupListeners();
    this.controls.dispose();
    this.composer.dispose();
    this.renderer.dispose();
    this.glowTexture.dispose();
    for (const geo of this.disposableGeos) geo.dispose();
    for (const mat of this.disposableMats) mat.dispose();
    this.labelLayer.innerHTML = '';
    if (this.renderer.domElement.parentElement === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
