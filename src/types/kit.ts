export type SportType =
  | 'futsal'
  | 'minisoccer'
  | 'basket'
  | 'badminton'
  | 'padel'
  | 'sepeda'
  | 'esports'
  | 'lari'
  | 'maraton'
  | 'voli'
  | 'fitness';

export type CutType =
  | 'set-in'
  | 'raglan'
  | 'long-sleeve'
  | 'raglan-long'
  | 'drop-shoulder'
  | 'pro-authentic'
  | 'sleeveless'
  | 'muscle-tank'
  | 'compression';

export type ShortsCutType =
  | 'standard'
  | 'pro-split'
  | 'basket'
  | 'running'
  | 'cycling'
  | 'compression-tight'
  | 'street-court'
  | 'skort'
  | 'double-layer'
  | 'training-pants';

export type CollarType =
  | 'o-neck-basic'
  | 'o-neck-variasi'
  | 'o-neck-1'
  | 'v-neck-stack'
  | 'v-neck-triangle'
  | 'v-neck-outside'
  | 'v-neck-2-warna'
  | 'v-neck-basic'
  | 'v-neck-silang'
  | 'v-neck-variasi'
  | 'cricket-variasi'
  | 'polo-triangle'
  | 'cricket'
  | 'polo-v-neck'
  | 'polo-inside'
  | 'polo-tali'
  | 'polo-basic'
  | 'polo-zipper'
  | 'sanghai-zipper'
  | 'puma';

export type PatternType =
  | 'solid'
  | 'stripes'
  | 'hoops'
  | 'diagonal'
  | 'half'
  | 'chevron'
  | 'gradient'
  | 'geometric'
  | 'pinstripes'
  | 'batik'
  | 'camo'
  | 'honeycomb'
  | 'lightning'
  | 'wave'
  | 'checker'
  | 'halftone'
  | 'radial'
  | 'crosshatch'
  | 'topography'
  | 'glitch'
  | 'marble'
  | 'argyle'
  | 'sunburst'
  | 'sash-cross'
  | 'brush'
  | 'pixel'
  | 'terrazzo'
  | 'mesh-grad'
  | 'split-arch'
  | 'zigzag'
  | 'custom';

export type PatternBlendMode = 'normal' | 'multiply' | 'screen' | 'overlay';

export type PatternTarget = 'both' | 'jersey' | 'shorts';

export type CustomPatternRepeat = 'tile' | 'cover';

export interface PatternLayer {
  id: string;
  type: PatternType;
  primaryColor: string;
  secondaryColor: string;
  scale: number; // 0.5 to 2.0
  rotation: number; // -180 to 180
  opacity: number; // 0.05 to 1.0
  blendMode: PatternBlendMode;
  target: PatternTarget;
  visible: boolean;
  customImageSrc?: string;
  customImageName?: string;
  customRepeat?: CustomPatternRepeat;
}

export type JerseyFontId =
  | 'barlow'
  | 'oswald'
  | 'russo'
  | 'teko'
  | 'blackops'
  | 'anton'
  | 'bebas'
  | 'chakra';

export type ViewMode = 'front' | 'back' | 'split';
export type GarmentFocus = 'full' | 'jersey' | 'shorts';

export type StudioTab =
  | 'sport'
  | 'pattern'
  | 'colors'
  | 'logos'
  | 'typography'
  | 'fabric';

export type LogoSlotType =
  | 'crest'
  | 'apparel'
  | 'sponsor-front'
  | 'sponsor-sleeve'
  | 'sponsor-back'
  | 'shorts-leg';

export interface ColorZones {
  base: string;
  pattern1: string;
  pattern2: string;
  collar: string;
  collarTrim?: string;
  sleeves: string;
  sidePanels: string;
  shortsBase: string;
  shortsWaistband: string;
  shortsSidePanels: string;
  shortsHem: string;
  shortsInner?: string;
}

export interface ShortsConfig {
  enabled: boolean;
  cut: ShortsCutType;
  showSidePanels: boolean;
  showHemTrim: boolean;
  showDrawstring: boolean;
  showNumber: boolean;
  numberSide: 'left' | 'right';
}

export interface LogoLayer {
  id: string;
  slot: LogoSlotType;
  name: string;
  src: string; // data URL or inline SVG data URI
  view: 'front' | 'back';
  garment?: 'jersey' | 'shorts';
  x: number;
  y: number;
  scale: number;
  rotation: number;
  opacity: number;
  visible: boolean;
}

export type JerseySize = 'XS' | 'S' | 'M' | 'L' | 'XL' | '2XL' | '3XL';

export interface RosterPlayer {
  id: string;
  name: string;
  backNumber: string;
  frontNumber: string;
  shortsNumber: string;
  size: JerseySize;
}

export interface TypographyConfig {
  playerName: string;
  backNumber: string;
  frontNumber: string;
  shortsNumber: string;
  showPlayerName: boolean;
  showBackNumber: boolean;
  showFrontNumber: boolean;
  fontId: JerseyFontId;
  fillColor: string;
  strokeColor: string;
  strokeWidth: number; // 0 to 8
  archedName: boolean;
  uppercaseName?: boolean;
  backNameY: number;
  backNameScale: number;
  backNumberY: number;
  backNumberScale: number;
  frontNumberX: number;
  frontNumberY: number;
  frontNumberScale: number;
}

export type FabricMaterial =
  | 'Dryfit Milano'
  | 'Dryfit Brazil'
  | 'Dryfit Emboss 3D'
  | 'Dryfit Jacquard Waffle'
  | 'Dryfit Nike Dot'
  | 'Dryfit Benzema'
  | 'Dryfit Jarum'
  | 'Serena Super'
  | 'Poly-Spandex Aero'
  | 'Anti-UV Coolmax Mesh';

export type PrintMethod =
  | 'Full Printing Sublimasi'
  | 'Sablon Polyflex PU'
  | 'Sablon DTF High-Res'
  | 'Sablon Plastisol HD'
  | '3D Silicone / Rubber Patch'
  | 'Sublimasi + Reflective 3M'
  | 'Kombinasi Sublimasi + Polyflex';

export interface FabricSpec {
  projectName: string;
  material: FabricMaterial;
  printMethod: PrintMethod;
  sizeBreakdown: string;
  productionNotes: string;
}

export interface KitDesign {
  id: string;
  sport: SportType;
  cut: CutType;
  collar: CollarType;
  showCuffs: boolean;
  showSidePanels: boolean;
  frontZipper: boolean;
  showShoulderStripes?: boolean;
  showHemTrim?: boolean;
  showChestYokeSeam?: boolean;
  colors: ColorZones;
  patterns: PatternLayer[];
  shorts: ShortsConfig;
  logos: LogoLayer[];
  typography: TypographyConfig;
  roster: RosterPlayer[];
  spec: FabricSpec;
}

export type SelectedElement =
  | { kind: 'logo'; id: string }
  | { kind: 'back-name' }
  | { kind: 'back-number' }
  | { kind: 'front-number' }
  | null;
