import type { CollarType, CutType, SportType } from '../types/kit';

export const SVG_VIEWBOX_WIDTH = 500;
export const SVG_VIEWBOX_HEIGHT = 620;
export const CANVAS_CENTER_X = 250;
export const SNAP_THRESHOLD_X = 8;

export interface GarmentPaths {
  fullClipPath: string;
  torsoPath: string;
  leftSleevePath: string;
  rightSleevePath: string;
  leftCuffPath: string;
  rightCuffPath: string;
  leftSidePanelPath: string;
  rightSidePanelPath: string;
  shoulderSeamLeft: string;
  shoulderSeamRight: string;
  hemStitchPath: string;
  hemTrimPath: string;
  yokeSeamPath: string;
  shoulderStripesLeft: string[];
  shoulderStripesRight: string[];
  armholeTrimLeft: string;
  armholeTrimRight: string;
  backPocketPath: string;
  isRaglanCut: boolean;
}

export interface CollarPaths {
  outerBand: string;
  trimBand?: string;
  innerOpening: string;
  detailLines: string[];
  laces?: string[];
  buttons?: Array<{ cx: number; cy: number; r: number }>;
  zipperLine?: string;
}

export function snapToCenterX(x: number, threshold = SNAP_THRESHOLD_X): { x: number; snapped: boolean } {
  if (Math.abs(x - CANVAS_CENTER_X) <= threshold) {
    return { x: CANVAS_CENTER_X, snapped: true };
  }
  return { x, snapped: false };
}

export function clampLayerPosition(x: number, y: number): { x: number; y: number } {
  return {
    x: Math.max(40, Math.min(460, Math.round(x))),
    y: Math.max(70, Math.min(550, Math.round(y))),
  };
}

export function getGarmentPaths(
  cut: CutType,
  sport: SportType,
  side: 'front' | 'back',
  collar: CollarType = 'o-neck-basic'
): GarmentPaths {
  const isCycling = sport === 'sepeda';
  const isCompression = cut === 'compression';
  const isProAuthentic = cut === 'pro-authentic';
  const isDropShoulder = cut === 'drop-shoulder';
  const isSleeveless = cut === 'sleeveless' || cut === 'muscle-tank';
  const isMuscleTank = cut === 'muscle-tank';
  const isRaglan = cut === 'raglan' || cut === 'raglan-long';
  const isLongSleeve = cut === 'long-sleeve' || cut === 'raglan-long';

  // Hem drop is slightly longer on back for cycling aero & pro authentic jersey
  const hemY =
    isCycling && side === 'back'
      ? 560
      : isProAuthentic && side === 'back'
        ? 552
        : 542;
  const hemCenterY =
    isCycling && side === 'back'
      ? 576
      : isProAuthentic
        ? side === 'back'
          ? 570
          : 558
        : 554;

  // Neckline shoulder anchors
  const neckLeftX = cut === 'sleeveless' ? 196 : 204;
  const neckRightX = cut === 'sleeveless' ? 304 : 296;
  const neckTopY = 68;
  const backNeckDipY = 82;

  // Neck curve top edge matches the exact collar cutout so chest fabric never peeks through
  let neckCurve = `M ${neckLeftX} ${neckTopY} Q 250 ${backNeckDipY} ${neckRightX} ${neckTopY}`;
  if (side === 'front') {
    if (collar === 'o-neck-basic' || collar === 'o-neck-variasi') {
      neckCurve = `M ${neckLeftX} ${neckTopY} C ${neckLeftX + 3} 101, 225 119, 250 119 C 275 119, ${neckRightX - 3} 101, ${neckRightX} ${neckTopY}`;
    } else if (collar === 'o-neck-1') {
      neckCurve = `M ${neckLeftX} ${neckTopY} L ${neckLeftX + 4} ${neckTopY} C ${neckLeftX + 6} 99, 226 116, 250 116 C 274 116, ${neckRightX - 6} 99, ${neckRightX - 4} ${neckTopY} L ${neckRightX} ${neckTopY}`;
    } else if (collar === 'v-neck-triangle') {
      neckCurve = `M ${neckLeftX} ${neckTopY} Q 218 104 240 118 L 250 126 L 260 118 Q 282 104 ${neckRightX} ${neckTopY}`;
    } else if (collar === 'v-neck-2-warna') {
      neckCurve = `M ${neckLeftX} ${neckTopY} Q 216 86 226 94 L 250 118 L 274 94 Q 284 86 ${neckRightX} ${neckTopY}`;
    } else if (
      collar === 'v-neck-stack' ||
      collar === 'v-neck-outside' ||
      collar === 'v-neck-basic'
    ) {
      neckCurve = `M ${neckLeftX} ${neckTopY} L 250 125 L ${neckRightX} ${neckTopY}`;
    } else if (collar === 'v-neck-silang') {
      neckCurve = `M ${neckLeftX} ${neckTopY} Q 220 105 250 124 Q 280 105 ${neckRightX} ${neckTopY}`;
    } else if (collar === 'v-neck-variasi') {
      neckCurve = `M ${neckLeftX} ${neckTopY} L 234 114 L 266 114 L ${neckRightX} ${neckTopY}`;
    } else if (
      collar === 'cricket-variasi' ||
      collar === 'polo-triangle' ||
      collar === 'cricket' ||
      collar === 'polo-v-neck' ||
      collar === 'polo-inside'
    ) {
      neckCurve = `M ${neckLeftX} ${neckTopY} L 232 108 L 250 124 L 268 108 L ${neckRightX} ${neckTopY}`;
    } else if (collar === 'polo-tali') {
      neckCurve = `M ${neckLeftX} ${neckTopY} L 234 112 L 250 124 L 266 112 L ${neckRightX} ${neckTopY}`;
    } else if (collar === 'polo-basic') {
      neckCurve = `M ${neckLeftX} ${neckTopY} L 234 106 L 250 108 L 266 106 L ${neckRightX} ${neckTopY}`;
    } else if (collar === 'polo-zipper') {
      neckCurve = `M ${neckLeftX} ${neckTopY} L 230 104 L 250 96 L 270 104 L ${neckRightX} ${neckTopY}`;
    } else if (collar === 'sanghai-zipper') {
      neckCurve = `M ${neckLeftX} ${neckTopY} L 232 88 L 268 88 L ${neckRightX} ${neckTopY}`;
    } else if (collar === 'puma') {
      neckCurve = `M ${neckLeftX} ${neckTopY} C 208 103, 229 129, 250 129 C 271 129, 292 103, ${neckRightX} ${neckTopY}`;
    }
  }

  const shoulderLeftX =
    cut === 'sleeveless'
      ? 152
      : isMuscleTank
        ? 136
        : isDropShoulder
          ? 114
          : 132;
  const shoulderRightX = 500 - shoulderLeftX;
  const shoulderY =
    cut === 'sleeveless'
      ? 86
      : isMuscleTank
        ? 88
        : isDropShoulder
          ? 112
          : 98;

  const underarmLeftX =
    cut === 'sleeveless'
      ? 142
      : isMuscleTank
        ? 144
        : isDropShoulder
          ? 122
          : isProAuthentic
            ? 142
            : 138;
  const underarmRightX = 500 - underarmLeftX;
  const underarmY =
    cut === 'sleeveless'
      ? 236
      : isMuscleTank
        ? 228
        : isDropShoulder
          ? 240
          : 224;

  const waistLeftX = isCompression
    ? 156
    : isProAuthentic
      ? 152
      : isCycling
        ? 148
        : isDropShoulder
          ? 124
          : 144;
  const waistRightX = 500 - waistLeftX;

  const hemLeftX = isCompression
    ? 150
    : isProAuthentic
      ? 146
      : isCycling
        ? 144
        : isDropShoulder
          ? 122
          : 134;
  const hemRightX = 500 - hemLeftX;

  // Torso path
  let torsoPath = '';
  if (isSleeveless) {
    const curveMidXLeft = isMuscleTank ? 160 : 168;
    const curveMidXRight = 500 - curveMidXLeft;
    torsoPath = [
      neckCurve,
      `L ${shoulderRightX} ${shoulderY}`,
      `Q ${curveMidXRight} 162 ${underarmRightX} ${underarmY}`,
      `Q ${waistRightX + 4} 380 ${hemRightX} ${hemY}`,
      `Q 250 ${hemCenterY} ${hemLeftX} ${hemY}`,
      `Q ${waistLeftX - 4} 380 ${underarmLeftX} ${underarmY}`,
      `Q ${curveMidXLeft} 162 ${shoulderLeftX} ${shoulderY}`,
      `Z`,
    ].join(' ');
  } else {
    const armCtrlLeftX = isDropShoulder ? 118 : 142;
    const armCtrlRightX = 500 - armCtrlLeftX;
    torsoPath = [
      neckCurve,
      `L ${shoulderRightX} ${shoulderY}`,
      `Q ${armCtrlRightX} 164 ${underarmRightX} ${underarmY}`,
      `Q ${waistRightX} 380 ${hemRightX} ${hemY}`,
      `Q 250 ${hemCenterY} ${hemLeftX} ${hemY}`,
      `Q ${waistLeftX} 380 ${underarmLeftX} ${underarmY}`,
      `Q ${armCtrlLeftX} 164 ${shoulderLeftX} ${shoulderY}`,
      `Z`,
    ].join(' ');
  }

  // Sleeves & Cuffs
  let leftSleevePath = '';
  let rightSleevePath = '';
  let leftCuffPath = '';
  let rightCuffPath = '';
  let armholeTrimLeft = '';
  let armholeTrimRight = '';
  let shoulderStripesLeft: string[] = [];
  let shoulderStripesRight: string[] = [];

  if (isSleeveless) {
    const curveMidXLeft = isMuscleTank ? 160 : 168;
    const curveMidXRight = 500 - curveMidXLeft;
    armholeTrimLeft = `M ${shoulderLeftX} ${shoulderY} Q ${curveMidXLeft} 162 ${underarmLeftX} ${underarmY} L ${underarmLeftX + 10} ${underarmY - 3} Q ${curveMidXLeft + 10} 164 ${shoulderLeftX + 11} ${shoulderY + 2} Z`;
    armholeTrimRight = `M ${shoulderRightX} ${shoulderY} Q ${curveMidXRight} 162 ${underarmRightX} ${underarmY} L ${underarmRightX - 10} ${underarmY - 3} Q ${curveMidXRight - 10} 164 ${shoulderRightX - 11} ${shoulderY + 2} Z`;
    shoulderStripesLeft = [
      `M ${neckLeftX} ${neckTopY + 2} L ${shoulderLeftX + 2} ${shoulderY + 2}`,
      `M ${neckLeftX - 4} ${neckTopY + 7} L ${shoulderLeftX + 1} ${shoulderY + 8}`,
      `M ${neckLeftX - 8} ${neckTopY + 12} L ${shoulderLeftX} ${shoulderY + 14}`,
    ];
    shoulderStripesRight = [
      `M ${neckRightX} ${neckTopY + 2} L ${shoulderRightX - 2} ${shoulderY + 2}`,
      `M ${neckRightX + 4} ${neckTopY + 7} L ${shoulderRightX - 1} ${shoulderY + 8}`,
      `M ${neckRightX + 8} ${neckTopY + 12} L ${shoulderRightX} ${shoulderY + 14}`,
    ];
  } else if (isLongSleeve) {
    const startLeftX = isRaglan ? neckLeftX : shoulderLeftX;
    const startLeftY = isRaglan ? neckTopY : shoulderY;
    const startRightX = isRaglan ? neckRightX : shoulderRightX;
    const startRightY = isRaglan ? neckTopY : shoulderY;
    const ctrlLeft = isRaglan ? `Q 164 148 ${startLeftX} ${startLeftY}` : `Q 142 164 ${shoulderLeftX} ${shoulderY}`;
    const ctrlRight = isRaglan ? `Q 336 148 ${startRightX} ${startRightY}` : `Q 358 164 ${shoulderRightX} ${shoulderY}`;

    leftSleevePath = `M ${startLeftX} ${startLeftY} ${isRaglan ? `L ${shoulderLeftX} ${shoulderY} ` : ''}L 28 338 L 68 364 L ${underarmLeftX} ${underarmY} ${ctrlLeft} Z`;
    rightSleevePath = `M ${startRightX} ${startRightY} ${isRaglan ? `L ${shoulderRightX} ${shoulderY} ` : ''}L 472 338 L 432 364 L ${underarmRightX} ${underarmY} ${ctrlRight} Z`;
    leftCuffPath = `M 28 338 L 68 364 L 77 350 L 37 324 Z`;
    rightCuffPath = `M 472 338 L 432 364 L 423 350 L 463 324 Z`;

    shoulderStripesLeft = [
      `M ${neckLeftX - 2} ${neckTopY + 4} L 34 334`,
      `M ${neckLeftX - 5} ${neckTopY + 10} L 40 340`,
      `M ${neckLeftX - 8} ${neckTopY + 16} L 46 346`,
    ];
    shoulderStripesRight = [
      `M ${neckRightX + 2} ${neckTopY + 4} L 466 334`,
      `M ${neckRightX + 5} ${neckTopY + 10} L 460 340`,
      `M ${neckRightX + 8} ${neckTopY + 16} L 454 346`,
    ];
  } else if (isRaglan) {
    // Raglan connects smoothly from collar edge into underarm
    leftSleevePath = `M ${neckLeftX} ${neckTopY} L ${shoulderLeftX} ${shoulderY} L 52 184 L 90 250 L ${underarmLeftX} ${underarmY} Q 164 148 ${neckLeftX} ${neckTopY} Z`;
    rightSleevePath = `M ${neckRightX} ${neckTopY} L ${shoulderRightX} ${shoulderY} L 448 184 L 410 250 L ${underarmRightX} ${underarmY} Q 336 148 ${neckRightX} ${neckTopY} Z`;
    leftCuffPath = `M 52 184 L 90 250 L 101 243 L 63 177 Z`;
    rightCuffPath = `M 448 184 L 410 250 L 399 243 L 437 177 Z`;
    shoulderStripesLeft = [
      `M ${neckLeftX - 2} ${neckTopY + 4} L 58 186`,
      `M ${neckLeftX - 5} ${neckTopY + 10} L 64 195`,
      `M ${neckLeftX - 8} ${neckTopY + 16} L 70 204`,
    ];
    shoulderStripesRight = [
      `M ${neckRightX + 2} ${neckTopY + 4} L 442 186`,
      `M ${neckRightX + 5} ${neckTopY + 10} L 436 195`,
      `M ${neckRightX + 8} ${neckTopY + 16} L 430 204`,
    ];
  } else {
    // Set-in, compression, pro-authentic, or drop-shoulder short sleeve
    const sleeveEndXLeft = isCompression ? 66 : isDropShoulder ? 40 : isProAuthentic ? 56 : 52;
    const sleeveEndXRight = 500 - sleeveEndXLeft;
    const sleeveEndY = isCompression ? 176 : isDropShoulder ? 210 : 186;
    const sleeveBottomXLeft = isCompression ? 98 : isDropShoulder ? 78 : isProAuthentic ? 92 : 90;
    const sleeveBottomXRight = 500 - sleeveBottomXLeft;
    const sleeveBottomY = isCompression ? 236 : isDropShoulder ? 270 : 250;
    const armCtrlLeftX = isDropShoulder ? 118 : 142;
    const armCtrlRightX = 500 - armCtrlLeftX;

    leftSleevePath = `M ${shoulderLeftX} ${shoulderY} L ${sleeveEndXLeft} ${sleeveEndY} L ${sleeveBottomXLeft} ${sleeveBottomY} L ${underarmLeftX} ${underarmY} Q ${armCtrlLeftX} 164 ${shoulderLeftX} ${shoulderY} Z`;
    rightSleevePath = `M ${shoulderRightX} ${shoulderY} L ${sleeveEndXRight} ${sleeveEndY} L ${sleeveBottomXRight} ${sleeveBottomY} L ${underarmRightX} ${underarmY} Q ${armCtrlRightX} 164 ${shoulderRightX} ${shoulderY} Z`;
    leftCuffPath = `M ${sleeveEndXLeft} ${sleeveEndY} L ${sleeveBottomXLeft} ${sleeveBottomY} L ${sleeveBottomXLeft + 11} ${sleeveBottomY - 7} L ${sleeveEndXLeft + 11} ${sleeveEndY - 7} Z`;
    rightCuffPath = `M ${sleeveEndXRight} ${sleeveEndY} L ${sleeveBottomXRight} ${sleeveBottomY} L ${sleeveBottomXRight - 11} ${sleeveBottomY - 7} L ${sleeveEndXRight - 11} ${sleeveEndY - 7} Z`;

    shoulderStripesLeft = [
      `M ${neckLeftX - 2} ${neckTopY + 4} L ${sleeveEndXLeft + 6} ${sleeveEndY + 4}`,
      `M ${neckLeftX - 5} ${neckTopY + 10} L ${sleeveEndXLeft + 11} ${sleeveEndY + 13}`,
      `M ${neckLeftX - 8} ${neckTopY + 16} L ${sleeveEndXLeft + 16} ${sleeveEndY + 22}`,
    ];
    shoulderStripesRight = [
      `M ${neckRightX + 2} ${neckTopY + 4} L ${sleeveEndXRight - 6} ${sleeveEndY + 4}`,
      `M ${neckRightX + 5} ${neckTopY + 10} L ${sleeveEndXRight - 11} ${sleeveEndY + 13}`,
      `M ${neckRightX + 8} ${neckTopY + 16} L ${sleeveEndXRight - 16} ${sleeveEndY + 22}`,
    ];
  }

  // Unified outer garment clipPath (covers torso + sleeves seamlessly)
  let fullClipPath = '';
  if (isSleeveless) {
    fullClipPath = torsoPath;
  } else if (isLongSleeve) {
    fullClipPath = [
      neckCurve,
      `L ${shoulderRightX} ${shoulderY}`,
      `L 472 338`,
      `L 432 364`,
      `L ${underarmRightX} ${underarmY}`,
      `Q ${waistRightX} 380 ${hemRightX} ${hemY}`,
      `Q 250 ${hemCenterY} ${hemLeftX} ${hemY}`,
      `Q ${waistLeftX} 380 ${underarmLeftX} ${underarmY}`,
      `L 68 364`,
      `L 28 338`,
      `L ${shoulderLeftX} ${shoulderY}`,
      `Z`,
    ].join(' ');
  } else {
    const sleeveEndXLeft = isCompression ? 66 : isDropShoulder ? 40 : isProAuthentic ? 56 : 52;
    const sleeveEndXRight = 500 - sleeveEndXLeft;
    const sleeveEndY = isCompression ? 176 : isDropShoulder ? 210 : 186;
    const sleeveBottomXLeft = isCompression ? 98 : isDropShoulder ? 78 : isProAuthentic ? 92 : 90;
    const sleeveBottomXRight = 500 - sleeveBottomXLeft;
    const sleeveBottomY = isCompression ? 236 : isDropShoulder ? 270 : 250;

    fullClipPath = [
      neckCurve,
      `L ${shoulderRightX} ${shoulderY}`,
      `L ${sleeveEndXRight} ${sleeveEndY}`,
      `L ${sleeveBottomXRight} ${sleeveBottomY}`,
      `L ${underarmRightX} ${underarmY}`,
      `Q ${waistRightX} 380 ${hemRightX} ${hemY}`,
      `Q 250 ${hemCenterY} ${hemLeftX} ${hemY}`,
      `Q ${waistLeftX} 380 ${underarmLeftX} ${underarmY}`,
      `L ${sleeveBottomXLeft} ${sleeveBottomY}`,
      `L ${sleeveEndXLeft} ${sleeveEndY}`,
      `L ${shoulderLeftX} ${shoulderY}`,
      `Z`,
    ].join(' ');
  }

  // Side mesh panels
  const panelInset = isCompression || isProAuthentic ? 18 : 24;
  const leftSidePanelPath = `M ${underarmLeftX} ${underarmY} Q ${waistLeftX + panelInset} 380 ${hemLeftX + panelInset} ${hemY + 2} L ${hemLeftX} ${hemY} Q ${waistLeftX} 380 ${underarmLeftX} ${underarmY} Z`;
  const rightSidePanelPath = `M ${underarmRightX} ${underarmY} Q ${waistRightX - panelInset} 380 ${hemRightX - panelInset} ${hemY + 2} L ${hemRightX} ${hemY} Q ${waistRightX} 380 ${underarmRightX} ${underarmY} Z`;

  // Shoulder / raglan seams
  const shoulderSeamLeft = isRaglan
    ? `M ${neckLeftX} ${neckTopY} Q 164 148 ${underarmLeftX} ${underarmY}`
    : isSleeveless
      ? `M ${neckLeftX} ${neckTopY} L ${shoulderLeftX} ${shoulderY}`
      : `M ${shoulderLeftX} ${shoulderY} Q ${isDropShoulder ? 118 : 142} 164 ${underarmLeftX} ${underarmY}`;

  const shoulderSeamRight = isRaglan
    ? `M ${neckRightX} ${neckTopY} Q 336 148 ${underarmRightX} ${underarmY}`
    : isSleeveless
      ? `M ${neckRightX} ${neckTopY} L ${shoulderRightX} ${shoulderY}`
      : `M ${shoulderRightX} ${shoulderY} Q ${isDropShoulder ? 382 : 358} 164 ${underarmRightX} ${underarmY}`;

  const hemStitchPath = `M ${hemLeftX + 2} ${hemY - 9} Q 250 ${hemCenterY - 9} ${hemRightX - 2} ${hemY - 9}`;
  const hemTrimPath = `M ${hemLeftX - 4} ${hemY - 14} Q 250 ${hemCenterY - 14} ${hemRightX + 4} ${hemY - 14} L ${hemRightX + 4} ${hemY + 12} Q 250 ${hemCenterY + 12} ${hemLeftX - 4} ${hemY + 12} Z`;

  const yokeSeamPath =
    side === 'front'
      ? `M ${underarmLeftX + 4} 152 Q 250 174 ${underarmRightX - 4} 152`
      : `M ${underarmLeftX + 4} 138 Q 250 156 ${underarmRightX - 4} 138`;

  // Cycling back 3-pocket contour
  const backPocketPath =
    isCycling && side === 'back'
      ? `M 164 416 Q 250 424 336 416 L 336 508 Q 250 518 164 508 Z M 220 420 L 220 513 M 280 420 L 280 513`
      : '';

  return {
    fullClipPath,
    torsoPath,
    leftSleevePath,
    rightSleevePath,
    leftCuffPath,
    rightCuffPath,
    leftSidePanelPath,
    rightSidePanelPath,
    shoulderSeamLeft,
    shoulderSeamRight,
    hemStitchPath,
    hemTrimPath,
    yokeSeamPath,
    shoulderStripesLeft,
    shoulderStripesRight,
    armholeTrimLeft,
    armholeTrimRight,
    backPocketPath,
    isRaglanCut: isRaglan,
  };
}

export function getCollarPaths(
  collar: CollarType,
  cut: CutType,
  side: 'front' | 'back'
): CollarPaths {
  const isNarrowNeck = cut === 'sleeveless';
  const L = isNarrowNeck ? 196 : 204;
  const R = isNarrowNeck ? 304 : 296;

  if (side === 'back') {
    const isPoloBack =
      collar === 'cricket-variasi' ||
      collar === 'polo-triangle' ||
      collar === 'cricket' ||
      collar === 'polo-v-neck' ||
      collar === 'polo-inside' ||
      collar === 'polo-tali' ||
      collar === 'polo-basic' ||
      collar === 'polo-zipper';
    const outerHeight = isPoloBack ? 18 : collar === 'sanghai-zipper' ? 16 : 12;
    const outerBand = `M ${L - 4} 66 Q 250 82 ${R + 4} 66 L ${R + 2} ${66 + outerHeight} Q 250 ${82 + outerHeight} ${L - 2} ${66 + outerHeight} Z`;
    const innerOpening = `M ${L} 64 Q 250 78 ${R} 64 L ${R - 4} 58 Q 250 68 ${L + 4} 58 Z`;
    return {
      outerBand,
      innerOpening,
      detailLines: [
        `M ${L - 1} ${66 + outerHeight - 3} Q 250 ${82 + outerHeight - 3} ${R + 1} ${66 + outerHeight - 3}`,
      ],
    };
  }

  switch (collar) {
    case 'o-neck-variasi': {
      return {
        outerBand: `M ${L - 4} 68 Q ${L} 60 ${L + 8} 62 Q 250 71 ${R - 8} 62 Q ${R} 60 ${R + 4} 68 C ${R + 2} 95, 284 114, 268 121 L 265 111 C 279 104, ${R - 10} 89, ${R - 6} 69 Q 250 78 ${L + 6} 69 C ${L + 10} 89, 221 104, 235 111 L 232 121 C 216 114, ${L - 2} 95, ${L - 4} 68 Z`,
        trimBand: `M 232 121 Q 250 125 268 121 L 265 111 Q 250 115 235 111 Z`,
        innerOpening: `M ${L + 4} 66 Q 250 75 ${R - 4} 66 C ${R - 8} 100, 274 116, 250 116 C 226 116, ${L + 8} 100, ${L + 4} 66 Z`,
        detailLines: [`M 232 121 L 235 111`, `M 268 121 L 265 111`],
      };
    }
    case 'o-neck-1': {
      return {
        outerBand: `M ${L + 2} 66 Q ${L + 4} 57 ${L + 12} 59 Q 250 67 ${R - 12} 59 Q ${R - 4} 57 ${R - 2} 66 C ${R} 102, 276 122, 250 122 C 224 122, ${L} 102, ${L + 2} 66 Z M ${L + 11} 68 Q 250 76 ${R - 11} 68 C ${R - 13} 97, 271 110, 250 110 C 229 110, ${L + 13} 97, ${L + 11} 68 Z`,
        innerOpening: `M ${L + 9} 66 Q 250 74 ${R - 9} 66 C ${R - 11} 98, 271 112, 250 112 C 229 112, ${L + 11} 98, ${L + 9} 66 Z`,
        detailLines: [`M 244 110 Q 248 117 251 122`],
      };
    }
    case 'v-neck-stack': {
      return {
        outerBand: `M ${L - 4} 68 Q ${L} 61 ${L + 8} 63 Q 250 72 ${R - 8} 63 Q ${R} 61 ${R + 4} 68 L 267 118 L 260 108 L ${R - 7} 70 Q 250 78 ${L + 7} 70 L 240 108 L 233 118 Z`,
        trimBand: `M 233 118 L 250 133 L 267 118 L 260 108 L 250 119 L 240 108 Z`,
        innerOpening: `M ${L + 5} 67 Q 250 76 ${R - 5} 67 L 250 120 Z`,
        detailLines: [`M 233 118 L 240 108`, `M 267 118 L 260 108`, `M 245 128 L 252 117`],
      };
    }
    case 'v-neck-triangle': {
      return {
        outerBand: `M ${L - 4} 68 Q ${L} 60 ${L + 8} 62 Q 250 71 ${R - 8} 62 Q ${R} 60 ${R + 4} 68 Q ${R - 8} 108 262 122 L 258 113 Q 274 100 ${R - 7} 69 Q 250 77 ${L + 7} 69 Q 226 100 242 113 L 238 122 Q ${L + 8} 108 ${L - 4} 68 Z`,
        trimBand: `M 238 122 L 250 130 L 262 122 L 258 113 L 242 113 Z`,
        innerOpening: `M ${L + 5} 66 Q 250 75 ${R - 5} 66 Q 274 100 258 115 L 242 115 Q 226 100 ${L + 5} 66 Z`,
        detailLines: [`M 242 113 L 258 113`, `M 238 122 L 242 113`, `M 262 122 L 258 113`],
      };
    }
    case 'v-neck-outside': {
      return {
        trimBand: `M ${L - 5} 69 L 250 134 L ${R + 5} 69 L ${R} 68 L 250 128 L ${L} 68 Z`,
        outerBand: `M ${L - 4} 68 Q ${L} 61 ${L + 8} 63 Q 250 71 ${R - 8} 63 Q ${R} 61 ${R + 4} 68 L 250 129 Z M ${L + 7} 69 Q 250 76 ${R - 7} 69 L 250 118 Z`,
        innerOpening: `M ${L + 5} 67 Q 250 75 ${R - 5} 67 L 250 120 Z`,
        detailLines: [`M 250 118 L 250 134`],
      };
    }
    case 'v-neck-2-warna': {
      return {
        outerBand: `M ${L - 2} 64 Q ${L + 2} 56 ${L + 10} 58 Q 250 66 ${R - 10} 58 Q ${R - 2} 56 ${R + 2} 64 Q ${R + 7} 79 278 96 L 271 89 Q 286 78 ${R - 6} 67 Q 250 74 ${L + 6} 67 Q 214 78 229 89 L 222 96 Q ${L - 7} 79 ${L - 2} 64 Z`,
        trimBand: `M 222 96 L 250 124 L 278 96 L 271 89 L 250 112 L 229 89 Z`,
        innerOpening: `M ${L + 4} 64 Q 250 72 ${R - 4} 64 Q 285 78 271 91 L 250 114 L 229 91 Q 215 78 ${L + 4} 64 Z`,
        detailLines: [`M 222 96 L 229 89`, `M 278 96 L 271 89`, `M 250 112 L 250 124`],
      };
    }
    case 'v-neck-basic': {
      return {
        outerBand: `M ${L - 4} 68 Q ${L} 60 ${L + 8} 62 Q 250 70 ${R - 8} 62 Q ${R} 60 ${R + 4} 68 L 250 132 Z M ${L + 7} 69 Q 250 76 ${R - 7} 69 L 250 118 Z`,
        innerOpening: `M ${L + 5} 67 Q 250 75 ${R - 5} 67 L 250 120 Z`,
        detailLines: [`M 250 118 L 250 132`],
      };
    }
    case 'v-neck-silang': {
      return {
        outerBand: `M ${L - 4} 68 Q ${L} 60 ${L + 8} 62 Q 250 70 ${R - 8} 62 Q ${R} 60 ${R + 4} 68 Q ${R - 6} 106 252 128 Q 246 132 243 128 Q ${L + 8} 108 ${L - 4} 68 Z M ${L + 7} 69 Q 250 76 ${R - 7} 69 Q ${R - 14} 101 250 117 Q ${L + 14} 101 ${L + 7} 69 Z`,
        innerOpening: `M ${L + 5} 67 Q 250 75 ${R - 5} 67 Q ${R - 12} 102 250 119 Q ${L + 12} 102 ${L + 5} 67 Z`,
        detailLines: [`M 244 129 Q 251 122 257 115`],
      };
    }
    case 'v-neck-variasi': {
      return {
        outerBand: `M ${L - 4} 66 Q ${L} 58 ${L + 10} 59 Q 250 67 ${R - 10} 59 Q ${R} 58 ${R + 4} 66 Q ${R - 4} 102 271 120 L 229 120 Q ${L + 4} 102 ${L - 4} 66 Z M ${L + 11} 68 Q 250 75 ${R - 11} 68 L 250 114 Z`,
        innerOpening: `M ${L + 9} 66 Q 250 74 ${R - 9} 66 L 250 116 Z`,
        detailLines: [`M 250 114 L 250 120`],
      };
    }
    case 'cricket-variasi': {
      return {
        trimBand: `M 228 103 L 250 128 L 272 103 L 267 100 L 250 120 L 233 100 Z`,
        outerBand: `M ${L - 2} 66 Q ${L + 6} 57 ${L + 15} 58 Q 250 63 ${R - 15} 58 Q ${R - 6} 57 ${R + 2} 66 L 295 108 L 265 102 L 261 73 Q 250 76 239 73 L 235 102 L 205 108 Z M 237 105 L 263 105 L 250 120 Z`,
        innerOpening: `M ${L + 8} 64 Q 250 70 ${R - 8} 64 L 264 106 L 250 122 L 236 106 Z`,
        detailLines: [`M 233 100 L 250 120 L 267 100`, `M 239 73 Q 250 77 261 73`],
      };
    }
    case 'polo-triangle': {
      return {
        trimBand: `M 225 104 L 245 129 L 255 129 L 275 104 L 269 101 L 250 122 L 231 101 Z`,
        outerBand: `M ${L - 4} 64 Q ${L + 3} 57 ${L + 12} 58 Q 250 65 ${R - 12} 58 Q ${R - 3} 57 ${R + 4} 64 L 298 113 L 269 110 L 264 73 Q 250 77 236 73 L 231 110 L 202 113 Z M 240 118 L 260 118 L 250 129 Z`,
        innerOpening: `M ${L + 7} 63 Q 250 70 ${R - 7} 63 L 268 106 L 250 123 L 232 106 Z`,
        detailLines: [`M 240 118 L 260 118`, `M 236 73 Q 250 77 264 73`],
      };
    }
    case 'cricket': {
      return {
        trimBand: `M 228 100 L 250 127 L 272 100 L 267 97 L 250 120 L 233 97 Z`,
        outerBand: `M ${L - 2} 65 Q ${L + 5} 58 ${L + 13} 59 Q 250 65 ${R - 13} 59 Q ${R - 5} 58 ${R + 2} 65 L 292 110 L 265 105 L 260 73 Q 250 77 240 73 L 235 105 L 208 110 Z`,
        innerOpening: `M ${L + 7} 64 Q 250 71 ${R - 7} 64 L 268 106 L 250 123 L 232 106 Z`,
        detailLines: [`M 250 120 L 250 127`],
      };
    }
    case 'polo-v-neck': {
      return {
        trimBand: `M 223 104 L 250 130 L 257 122 L 231 98 Z M 277 104 L 245 130 L 238 122 L 269 98 Z`,
        outerBand: `M ${L - 4} 64 Q ${L + 3} 57 ${L + 12} 58 Q 250 64 ${R - 12} 58 Q ${R - 3} 57 ${R + 4} 64 L 296 112 L 265 107 L 261 73 Q 250 77 239 73 L 235 107 L 204 112 Z`,
        innerOpening: `M ${L + 7} 63 Q 250 70 ${R - 7} 63 L 266 105 L 250 123 L 234 105 Z`,
        detailLines: [`M 244 130 L 257 117`],
      };
    }
    case 'polo-inside': {
      return {
        trimBand: `M 232 110 L 250 128 L 268 110 L 263 105 L 250 119 L 237 105 Z`,
        outerBand: `M ${L - 4} 63 Q ${L + 4} 56 ${L + 13} 57 Q 250 64 ${R - 13} 57 Q ${R - 4} 56 ${R + 4} 63 L 299 116 L 265 113 L 263 72 Q 250 76 237 72 L 235 113 L 201 116 Z`,
        innerOpening: `M ${L + 7} 62 Q 250 69 ${R - 7} 62 L 266 107 L 250 123 L 234 107 Z`,
        detailLines: [`M 245 127 L 256 115`],
      };
    }
    case 'polo-tali': {
      return {
        outerBand: `M ${L - 2} 62 Q ${L + 5} 55 ${L + 14} 56 Q 250 61 ${R - 14} 56 Q ${R - 5} 55 ${R + 2} 62 L 296 114 L 266 114 L 263 70 Q 250 74 237 70 L 234 114 L 204 114 Z M 241 112 Q 250 124 259 112 L 259 154 Q 259 158 250 158 Q 241 158 241 154 Z`,
        innerOpening: `M ${L + 8} 60 Q 250 67 ${R - 8} 60 L 266 110 L 250 125 L 234 110 Z`,
        detailLines: [`M 241 112 L 241 154 Q 241 158 250 158 Q 259 158 259 154 L 259 112`],
        laces: [
          `M 242 106 L 258 117`,
          `M 258 106 L 242 117`,
          `M 242 117 L 258 128`,
          `M 258 117 L 242 128`,
          `M 250 124 L 244 140`,
          `M 250 124 L 256 140`,
        ],
      };
    }
    case 'polo-basic': {
      return {
        outerBand: `M ${L - 2} 65 Q ${L + 5} 57 ${L + 14} 58 Q 250 65 ${R - 14} 58 Q ${R - 5} 57 ${R + 2} 65 Q ${R + 2} 102 288 114 Q 266 119 256 99 L 256 158 Q 256 162 250 162 Q 244 162 244 158 L 244 99 Q 234 119 212 114 Q ${L - 2} 102 ${L - 2} 65 Z M ${L + 10} 67 Q 250 74 ${R - 10} 67 Q 272 86 254 96 Q 250 98 246 96 Q 228 86 ${L + 10} 67 Z`,
        innerOpening: `M ${L + 8} 65 Q 250 73 ${R - 8} 65 L 262 104 L 238 104 Z`,
        detailLines: [
          `M 244 99 L 244 158 Q 244 162 250 162 Q 256 162 256 158 L 256 99`,
          `M 250 97 L 250 158`,
        ],
        buttons: [
          { cx: 250, cy: 122, r: 3.1 },
          { cx: 250, cy: 144, r: 3.1 },
        ],
      };
    }
    case 'polo-zipper': {
      return {
        outerBand: `M ${L - 2} 65 Q ${L + 5} 56 ${L + 16} 57 Q 250 63 ${R - 16} 57 Q ${R - 5} 56 ${R + 2} 65 Q ${R - 2} 96 283 111 Q 264 106 251 94 L 251 86 Q 266 80 ${R - 8} 67 Q 250 74 ${L + 8} 67 Q 234 80 249 86 L 249 94 Q 236 106 217 111 Q ${L + 2} 96 ${L - 2} 65 Z`,
        innerOpening: `M ${L + 6} 62 Q 250 71 ${R - 6} 62 L 266 96 L 250 93 L 234 96 Z`,
        detailLines: [`M 218 110 Q 250 88 282 110`],
        zipperLine: `M 250 92 L 250 162`,
      };
    }
    case 'sanghai-zipper': {
      return {
        outerBand: `M ${L - 2} 62 Q ${L + 3} 52 ${L + 16} 54 Q 250 60 ${R - 16} 54 Q ${R - 3} 52 ${R + 2} 62 L ${R + 4} 81 Q 274 94 251.5 94 L 251.5 76 Q 272 76 ${R - 5} 62 Q 250 71 ${L + 5} 62 Q 228 76 248.5 76 L 248.5 94 Q 226 94 ${L - 4} 81 Z`,
        innerOpening: `M ${L + 4} 58 Q 250 68 ${R - 4} 58 L 264 88 L 236 88 Z`,
        detailLines: [
          `M ${L - 1} 75 Q 228 87 248 88`,
          `M ${R + 1} 75 Q 272 87 252 88`,
        ],
        zipperLine: `M 250 76 L 250 162`,
      };
    }
    case 'puma': {
      return {
        outerBand: `M ${L - 4} 68 Q ${L} 60 ${L + 8} 61 Q 250 68 ${R - 8} 61 Q ${R} 60 ${R + 4} 68 C 296 106, 272 132, 250 132 C 228 132, 204 106, ${L - 4} 68 Z M ${L + 7} 67 Q 250 75 ${R - 7} 67 C 288 100, 266 126, 250 126 C 234 126, 212 100, ${L + 7} 67 Z`,
        innerOpening: `M ${L + 5} 65 Q 250 74 ${R - 5} 65 C 288 100, 266 127, 250 127 C 234 127, 212 100, ${L + 5} 65 Z`,
        detailLines: [
          `M ${L + 2} 76 L ${L + 10} 74`,
          `M ${R - 2} 76 L ${R - 10} 74`,
          `M 250 126 L 250 132`,
        ],
      };
    }
    case 'o-neck-basic':
    default: {
      return {
        outerBand: `M ${L - 4} 68 Q ${L - 1} 61 ${L + 6} 62 Q 250 71 ${R - 6} 62 Q ${R + 1} 61 ${R + 4} 68 C ${R - 2} 104, 276 124, 250 124 C 224 124, ${L + 2} 104, ${L - 4} 68 Z M ${L + 6} 69 Q 250 78 ${R - 6} 69 C ${R - 10} 98, 274 114, 250 114 C 226 114, ${L + 10} 98, ${L + 6} 69 Z`,
        innerOpening: `M ${L + 4} 66 Q 250 75 ${R - 4} 66 C ${R - 8} 100, 274 116, 250 116 C 226 116, ${L + 8} 100, ${L + 4} 66 Z`,
        detailLines: [`M ${L + 1} 70 C ${L + 4} 102, 225 119, 250 119 C 275 119, ${R - 4} 102, ${R - 1} 70`],
      };
    }
  }
}
