import type { CustomPatternRepeat, PatternLayer, PatternType } from '../types/kit';

export const MAX_PATTERN_LAYERS = 4;
export const MIN_PATTERN_OPACITY = 0.05;
export const MAX_PATTERN_OPACITY = 1;

export function clampPatternOpacity(value: number): number {
  if (!Number.isFinite(value)) return 0.85;
  const clamped = Math.max(MIN_PATTERN_OPACITY, Math.min(MAX_PATTERN_OPACITY, value));
  return Math.round(clamped * 100) / 100;
}

export function createPatternLayer(
  type: PatternType,
  primaryColor: string,
  secondaryColor: string,
  overrides: Partial<PatternLayer> = {}
): PatternLayer {
  return {
    id: `pat-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
    type,
    primaryColor,
    secondaryColor,
    scale: 1,
    rotation: 0,
    opacity: clampPatternOpacity(overrides.opacity ?? 0.85),
    blendMode: 'normal',
    target: 'both',
    visible: true,
    ...overrides,
  };
}

export function createCustomPatternLayer(
  customImageSrc: string,
  customImageName: string,
  primaryColor = '#FFFFFF',
  secondaryColor = '#38BDF8',
  overrides: Partial<PatternLayer> = {}
): PatternLayer {
  const cleanName = customImageName.trim() || 'Motif Custom';
  const repeat: CustomPatternRepeat = overrides.customRepeat ?? 'tile';
  return createPatternLayer('custom', primaryColor, secondaryColor, {
    opacity: 0.85,
    blendMode: 'normal',
    target: 'both',
    ...overrides,
    type: 'custom',
    customImageSrc,
    customImageName: cleanName,
    customRepeat: repeat,
  });
}

export function getPatternDisplayName(
  layer: PatternLayer,
  presets: Array<{ id: PatternType; label: string }>
): string {
  if (layer.type === 'custom') {
    return layer.customImageName?.trim()
      ? `Upload: ${layer.customImageName.trim()}`
      : 'Motif Upload Sendiri';
  }
  return presets.find((p) => p.id === layer.type)?.label ?? layer.type;
}

export function addPatternLayer(
  layers: PatternLayer[],
  newLayer: PatternLayer
): PatternLayer[] {
  if (layers.length >= MAX_PATTERN_LAYERS) {
    return layers;
  }
  return [...layers, newLayer];
}

export function removePatternLayer(
  layers: PatternLayer[],
  id: string
): PatternLayer[] {
  if (layers.length <= 1) {
    return layers;
  }
  return layers.filter((l) => l.id !== id);
}

export function movePatternLayer(
  layers: PatternLayer[],
  id: string,
  direction: 'up' | 'down'
): PatternLayer[] {
  const index = layers.findIndex((l) => l.id === id);
  if (index === -1) return layers;
  const targetIndex = direction === 'up' ? index + 1 : index - 1;
  if (targetIndex < 0 || targetIndex >= layers.length) return layers;
  const copy = [...layers];
  const [moved] = copy.splice(index, 1);
  copy.splice(targetIndex, 0, moved);
  return copy;
}
