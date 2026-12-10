import type { ShortsCutType } from '../types/kit';

export const SHORTS_VIEWBOX_WIDTH = 500;
export const SHORTS_VIEWBOX_HEIGHT = 320;
export const PANTS_VIEWBOX_HEIGHT = 560;

export function getShortsViewHeight(cut: ShortsCutType): number {
  return cut === 'training-pants' ? PANTS_VIEWBOX_HEIGHT : SHORTS_VIEWBOX_HEIGHT;
}

export interface ShortsPaths {
  viewHeight: number;
  fullClipPath: string;
  bodyPath: string;
  waistbandPath: string;
  leftSidePanelPath: string;
  rightSidePanelPath: string;
  leftHemPath: string;
  rightHemPath: string;
  centerSeamPath: string;
  backYokePath: string;
  chamoisSeamPath: string;
  drawstringPath: string;
  detailSeamPaths: string[];
  innerShortsPath?: string;
  innerLeftHemPath?: string;
  innerRightHemPath?: string;
  innerCenterSeamPath?: string;
  numberAnchor: { leftX: number; rightX: number; y: number };
}

export function getShortsPaths(
  cut: ShortsCutType,
  side: 'front' | 'back'
): ShortsPaths {
  const viewHeight = getShortsViewHeight(cut);
  const isCyclingOrTight = cut === 'cycling' || cut === 'compression-tight';
  const isWideCourt = cut === 'basket' || cut === 'street-court';
  const waistLeftX = isCyclingOrTight ? 148 : cut === 'training-pants' ? 138 : 136;
  const waistRightX = 500 - waistLeftX;
  const waistTopY = 26;
  const waistBottomY = cut === 'street-court' ? 62 : cut === 'training-pants' ? 58 : 56;
  const waistDip = side === 'front' ? 35 : 28;
  const waistBottomDip =
    side === 'front'
      ? cut === 'street-court'
        ? 70
        : cut === 'training-pants'
          ? 66
          : 64
      : 58;

  const waistbandPath = [
    `M ${waistLeftX} ${waistTopY}`,
    `Q 250 ${waistDip} ${waistRightX} ${waistTopY}`,
    `L ${waistRightX} ${waistBottomY}`,
    `Q 250 ${waistBottomDip} ${waistLeftX} ${waistBottomY}`,
    `Z`,
  ].join(' ');

  const drawstringPath =
    side === 'front' && !isCyclingOrTight
      ? `M 244 43 Q 241 64 236 86 M 256 43 Q 259 64 264 86`
      : '';

  const backYokePath =
    side === 'back'
      ? `M ${waistLeftX + 10} ${waistBottomY + 14} Q 250 ${waistBottomY + 34} ${waistRightX - 10} ${waistBottomY + 14}`
      : '';

  // 1. Rok Olahraga + Inner Short (Skort)
  if (cut === 'skort') {
    const skirtLeftX = 94;
    const skirtRightX = 406;
    const skirtHemY = 224;
    const skirtMidHemY = 238;

    const fullClipPath = [
      `M ${waistLeftX} ${waistTopY}`,
      `Q 250 ${waistDip} ${waistRightX} ${waistTopY}`,
      `Q 386 124 ${skirtRightX} ${skirtHemY}`,
      `Q 250 ${skirtMidHemY} ${skirtLeftX} ${skirtHemY}`,
      `Q 114 124 ${waistLeftX} ${waistTopY}`,
      `Z`,
    ].join(' ');

    const innerShortsPath = [
      `M 142 36`,
      `Q 250 44 358 36`,
      `Q 368 138 362 268`,
      `L 270 268`,
      `Q 260 192 250 178`,
      `Q 240 192 230 268`,
      `L 138 268`,
      `Q 132 138 142 36`,
      `Z`,
    ].join(' ');

    const innerLeftHemPath = `M 138 256 L 230 256 L 230 268 L 138 268 Z`;
    const innerRightHemPath = `M 270 256 L 362 256 L 362 268 L 270 268 Z`;
    const innerCenterSeamPath = `M 250 62 L 250 178`;

    const leftSidePanelPath = [
      `M ${waistLeftX} ${waistBottomY}`,
      `Q 114 124 ${skirtLeftX} ${skirtHemY}`,
      `L ${skirtLeftX + 18} ${skirtHemY + 2}`,
      `Q 132 124 ${waistLeftX + 16} ${waistBottomY + 1}`,
      `Z`,
    ].join(' ');

    const rightSidePanelPath = [
      `M ${waistRightX} ${waistBottomY}`,
      `Q 386 124 ${skirtRightX} ${skirtHemY}`,
      `L ${skirtRightX - 18} ${skirtHemY + 2}`,
      `Q 368 124 ${waistRightX - 16} ${waistBottomY + 1}`,
      `Z`,
    ].join(' ');

    const leftHemPath = [
      `M ${skirtLeftX} ${skirtHemY - 11}`,
      `Q 250 ${skirtMidHemY - 11} ${skirtRightX} ${skirtHemY - 11}`,
      `L ${skirtRightX} ${skirtHemY}`,
      `Q 250 ${skirtMidHemY} ${skirtLeftX} ${skirtHemY}`,
      `Z`,
    ].join(' ');

    const detailSeamPaths =
      side === 'front'
        ? [
            `M 176 74 L 146 229`,
            `M 212 76 L 198 234`,
            `M 288 76 L 302 234`,
            `M 324 74 L 354 229`,
          ]
        : [
            `M 178 82 L 154 229`,
            `M 322 82 L 346 229`,
          ];

    return {
      viewHeight,
      fullClipPath,
      bodyPath: fullClipPath,
      waistbandPath,
      leftSidePanelPath,
      rightSidePanelPath,
      leftHemPath,
      rightHemPath: '',
      centerSeamPath: '',
      backYokePath,
      chamoisSeamPath: '',
      drawstringPath,
      detailSeamPaths,
      innerShortsPath,
      innerLeftHemPath,
      innerRightHemPath,
      innerCenterSeamPath,
      numberAnchor: { leftX: 170, rightX: 330, y: 186 },
    };
  }

  // 2. Celana Double Pendek (2-in-1 Outer Split + Inner Compression Short)
  if (cut === 'double-layer') {
    const outerHemY = 216;
    const notchTopY = 182;
    const outerHemLeftX = 104;
    const outerHemRightX = 396;
    const innerHemLeftX = 224;
    const innerHemRightX = 276;
    const crotchY = 176;

    const fullClipPath = [
      `M ${waistLeftX} ${waistTopY}`,
      `Q 250 ${waistDip} ${waistRightX} ${waistTopY}`,
      `Q 384 118 ${outerHemRightX} ${notchTopY}`,
      `Q ${outerHemRightX - 10} ${outerHemY - 10} ${outerHemRightX - 24} ${outerHemY}`,
      `L ${innerHemRightX} ${outerHemY}`,
      `Q 262 ${crotchY + 12} 250 ${crotchY}`,
      `Q 238 ${crotchY + 12} ${innerHemLeftX} ${outerHemY}`,
      `L ${outerHemLeftX + 24} ${outerHemY}`,
      `Q ${outerHemLeftX + 10} ${outerHemY - 10} ${outerHemLeftX} ${notchTopY}`,
      `Q 116 118 ${waistLeftX} ${waistTopY}`,
      `Z`,
    ].join(' ');

    const innerShortsPath = [
      `M 144 36`,
      `Q 250 44 356 36`,
      `Q 366 138 360 276`,
      `L 272 276`,
      `Q 262 192 250 178`,
      `Q 238 192 228 276`,
      `L 140 276`,
      `Q 134 138 144 36`,
      `Z`,
    ].join(' ');

    const innerLeftHemPath = `M 140 263 L 228 263 L 228 276 L 140 276 Z`;
    const innerRightHemPath = `M 272 263 L 360 263 L 360 276 L 272 276 Z`;
    const innerCenterSeamPath = `M 250 62 L 250 178`;

    const leftSidePanelPath = [
      `M ${waistLeftX} ${waistBottomY}`,
      `Q 116 118 ${outerHemLeftX} ${notchTopY}`,
      `L ${outerHemLeftX + 18} ${notchTopY + 4}`,
      `Q 132 118 ${waistLeftX + 18} ${waistBottomY}`,
      `Z`,
    ].join(' ');

    const rightSidePanelPath = [
      `M ${waistRightX} ${waistBottomY}`,
      `Q 384 118 ${outerHemRightX} ${notchTopY}`,
      `L ${outerHemRightX - 18} ${notchTopY + 4}`,
      `Q 368 118 ${waistRightX - 18} ${waistBottomY}`,
      `Z`,
    ].join(' ');

    const leftHemPath = `M ${outerHemLeftX + 20} ${outerHemY - 11} L ${innerHemLeftX} ${outerHemY - 11} L ${innerHemLeftX} ${outerHemY} L ${outerHemLeftX + 20} ${outerHemY} Z`;
    const rightHemPath = `M ${innerHemRightX} ${outerHemY - 11} L ${outerHemRightX - 20} ${outerHemY - 11} L ${outerHemRightX - 20} ${outerHemY} L ${innerHemRightX} ${outerHemY} Z`;

    return {
      viewHeight,
      fullClipPath,
      bodyPath: fullClipPath,
      waistbandPath,
      leftSidePanelPath,
      rightSidePanelPath,
      leftHemPath,
      rightHemPath,
      centerSeamPath: `M 250 ${waistBottomDip - 2} L 250 ${crotchY}`,
      backYokePath,
      chamoisSeamPath: '',
      drawstringPath,
      detailSeamPaths: [],
      innerShortsPath,
      innerLeftHemPath,
      innerRightHemPath,
      innerCenterSeamPath,
      numberAnchor: { leftX: 168, rightX: 332, y: 174 },
    };
  }

  // 3. Celana Panjang (Training / Track Pants)
  if (cut === 'training-pants') {
    const ankleY = 534;
    const cuffH = 22;
    const crotchY = 196;
    const outerAnkleLeftX = 144;
    const outerAnkleRightX = 356;
    const innerAnkleLeftX = 214;
    const innerAnkleRightX = 286;

    const fullClipPath = [
      `M ${waistLeftX} ${waistTopY}`,
      `Q 250 ${waistDip} ${waistRightX} ${waistTopY}`,
      `Q 388 134 382 230`,
      `Q 372 365 ${outerAnkleRightX} ${ankleY}`,
      `L ${innerAnkleRightX} ${ankleY}`,
      `Q 274 360 264 234`,
      `Q 256 208 250 ${crotchY}`,
      `Q 244 208 236 234`,
      `Q 226 360 ${innerAnkleLeftX} ${ankleY}`,
      `L ${outerAnkleLeftX} ${ankleY}`,
      `Q 128 365 118 230`,
      `Q 112 134 ${waistLeftX} ${waistTopY}`,
      `Z`,
    ].join(' ');

    const panelW = 16;
    const leftSidePanelPath = [
      `M ${waistLeftX} ${waistBottomY}`,
      `Q 112 134 118 230`,
      `Q 128 365 ${outerAnkleLeftX} ${ankleY}`,
      `L ${outerAnkleLeftX + panelW} ${ankleY}`,
      `Q ${128 + panelW} 365 ${118 + panelW} 230`,
      `Q ${112 + panelW} 134 ${waistLeftX + panelW} ${waistBottomY}`,
      `Z`,
    ].join(' ');

    const rightSidePanelPath = [
      `M ${waistRightX} ${waistBottomY}`,
      `Q 388 134 382 230`,
      `Q 372 365 ${outerAnkleRightX} ${ankleY}`,
      `L ${outerAnkleRightX - panelW} ${ankleY}`,
      `Q ${372 - panelW} 365 ${382 - panelW} 230`,
      `Q ${388 - panelW} 134 ${waistRightX - panelW} ${waistBottomY}`,
      `Z`,
    ].join(' ');

    const leftHemPath = `M ${outerAnkleLeftX} ${ankleY - cuffH} L ${innerAnkleLeftX} ${ankleY - cuffH} L ${innerAnkleLeftX} ${ankleY} L ${outerAnkleLeftX} ${ankleY} Z`;
    const rightHemPath = `M ${innerAnkleRightX} ${ankleY - cuffH} L ${outerAnkleRightX} ${ankleY - cuffH} L ${outerAnkleRightX} ${ankleY} L ${innerAnkleRightX} ${ankleY} Z`;

    const detailSeamPaths =
      side === 'front'
        ? [
            // Front zip pockets
            `M 142 70 L 166 146`,
            `M 358 70 L 334 146`,
            // Knee articulation darts
            `M 134 334 Q 178 346 222 334`,
            `M 278 334 Q 322 346 366 334`,
            // Ankle cuff top stitches
            `M ${outerAnkleLeftX} ${ankleY - cuffH} L ${innerAnkleLeftX} ${ankleY - cuffH}`,
            `M ${innerAnkleRightX} ${ankleY - cuffH} L ${outerAnkleRightX} ${ankleY - cuffH}`,
          ]
        : [
            // Back welt pocket
            `M 284 96 L 336 96`,
            // Back knee seams
            `M 134 334 Q 178 326 222 334`,
            `M 278 334 Q 322 326 366 334`,
            // Ankle cuff top stitches
            `M ${outerAnkleLeftX} ${ankleY - cuffH} L ${innerAnkleLeftX} ${ankleY - cuffH}`,
            `M ${innerAnkleRightX} ${ankleY - cuffH} L ${outerAnkleRightX} ${ankleY - cuffH}`,
          ];

    return {
      viewHeight,
      fullClipPath,
      bodyPath: fullClipPath,
      waistbandPath,
      leftSidePanelPath,
      rightSidePanelPath,
      leftHemPath,
      rightHemPath,
      centerSeamPath: `M 250 ${waistBottomDip - 2} L 250 ${crotchY}`,
      backYokePath,
      chamoisSeamPath: '',
      drawstringPath,
      detailSeamPaths,
      numberAnchor: { leftX: 178, rightX: 322, y: 204 },
    };
  }

  // Standard / Pro-Split / Basket / Street-Court / Running / Cycling / Compression-Tight
  const hipLeftX =
    cut === 'basket'
      ? 112
      : cut === 'street-court'
        ? 110
        : cut === 'running'
          ? 124
          : isCyclingOrTight
            ? 136
            : 122;
  const hipRightX = 500 - hipLeftX;

  const hemY =
    cut === 'basket'
      ? 302
      : cut === 'street-court'
        ? 294
        : cut === 'running'
          ? 232
          : cut === 'cycling'
            ? 286
            : cut === 'compression-tight'
              ? 282
              : cut === 'pro-split'
                ? 268
                : 272;

  const outerHemLeftX =
    cut === 'basket'
      ? 92
      : cut === 'street-court'
        ? 96
        : cut === 'running'
          ? 106
          : isCyclingOrTight
            ? 144
            : 108;
  const outerHemRightX = 500 - outerHemLeftX;

  const innerHemLeftX =
    cut === 'basket'
      ? 228
      : cut === 'street-court'
        ? 226
        : cut === 'running'
          ? 222
          : isCyclingOrTight
            ? 228
            : 226;
  const innerHemRightX = 500 - innerHemLeftX;

  const crotchY =
    cut === 'running'
      ? 168
      : isCyclingOrTight
        ? 176
        : isWideCourt
          ? 190
          : 180;

  let fullClipPath = '';

  if (cut === 'running') {
    const notchTopY = hemY - 38;
    fullClipPath = [
      `M ${waistLeftX} ${waistTopY}`,
      `Q 250 ${waistDip} ${waistRightX} ${waistTopY}`,
      `Q ${hipRightX} 126 ${outerHemRightX} ${notchTopY}`,
      `Q ${outerHemRightX - 10} ${hemY - 12} ${outerHemRightX - 24} ${hemY}`,
      `L ${innerHemRightX} ${hemY}`,
      `Q 262 ${crotchY + 12} 250 ${crotchY}`,
      `Q 238 ${crotchY + 12} ${innerHemLeftX} ${hemY}`,
      `L ${outerHemLeftX + 24} ${hemY}`,
      `Q ${outerHemLeftX + 10} ${hemY - 12} ${outerHemLeftX} ${notchTopY}`,
      `Q ${hipLeftX} 126 ${waistLeftX} ${waistTopY}`,
      `Z`,
    ].join(' ');
  } else if (cut === 'pro-split') {
    const slitApexY = hemY - 30;
    fullClipPath = [
      `M ${waistLeftX} ${waistTopY}`,
      `Q 250 ${waistDip} ${waistRightX} ${waistTopY}`,
      `Q ${hipRightX} 135 ${outerHemRightX} ${hemY - 4}`,
      `L ${outerHemRightX - 12} ${slitApexY}`,
      `L ${outerHemRightX - 18} ${hemY}`,
      `L ${innerHemRightX} ${hemY}`,
      `Q 262 ${crotchY + 14} 250 ${crotchY}`,
      `Q 238 ${crotchY + 14} ${innerHemLeftX} ${hemY}`,
      `L ${outerHemLeftX + 18} ${hemY}`,
      `L ${outerHemLeftX + 12} ${slitApexY}`,
      `L ${outerHemLeftX} ${hemY - 4}`,
      `Q ${hipLeftX} 135 ${waistLeftX} ${waistTopY}`,
      `Z`,
    ].join(' ');
  } else {
    fullClipPath = [
      `M ${waistLeftX} ${waistTopY}`,
      `Q 250 ${waistDip} ${waistRightX} ${waistTopY}`,
      `Q ${hipRightX} 135 ${outerHemRightX} ${hemY}`,
      `L ${innerHemRightX} ${hemY}`,
      `Q 262 ${crotchY + 14} 250 ${crotchY}`,
      `Q 238 ${crotchY + 14} ${innerHemLeftX} ${hemY}`,
      `L ${outerHemLeftX} ${hemY}`,
      `Q ${hipLeftX} 135 ${waistLeftX} ${waistTopY}`,
      `Z`,
    ].join(' ');
  }

  const panelWidth = isWideCourt ? 24 : isCyclingOrTight ? 14 : 20;
  const panelEndY = cut === 'running' ? hemY - 36 : hemY;
  const leftSidePanelPath =
    cut === 'pro-split'
      ? [
          `M ${waistLeftX} ${waistBottomY}`,
          `Q ${hipLeftX} 135 ${outerHemLeftX} ${hemY - 4}`,
          `L ${outerHemLeftX + 12} ${hemY - 30}`,
          `L ${outerHemLeftX + 18} ${hemY}`,
          `L ${outerHemLeftX + panelWidth} ${hemY}`,
          `Q ${hipLeftX + panelWidth} 135 ${waistLeftX + panelWidth} ${waistBottomY}`,
          `Z`,
        ].join(' ')
      : [
          `M ${waistLeftX} ${waistBottomY}`,
          `Q ${hipLeftX} 135 ${outerHemLeftX} ${panelEndY}`,
          `L ${outerHemLeftX + panelWidth} ${panelEndY}`,
          `Q ${hipLeftX + panelWidth} 135 ${waistLeftX + panelWidth} ${waistBottomY}`,
          `Z`,
        ].join(' ');

  const rightSidePanelPath =
    cut === 'pro-split'
      ? [
          `M ${waistRightX} ${waistBottomY}`,
          `Q ${hipRightX} 135 ${outerHemRightX} ${hemY - 4}`,
          `L ${outerHemRightX - 12} ${hemY - 30}`,
          `L ${outerHemRightX - 18} ${hemY}`,
          `L ${outerHemRightX - panelWidth} ${hemY}`,
          `Q ${hipRightX - panelWidth} 135 ${waistRightX - panelWidth} ${waistBottomY}`,
          `Z`,
        ].join(' ')
      : [
          `M ${waistRightX} ${waistBottomY}`,
          `Q ${hipRightX} 135 ${outerHemRightX} ${panelEndY}`,
          `L ${outerHemRightX - panelWidth} ${panelEndY}`,
          `Q ${hipRightX - panelWidth} 135 ${waistRightX - panelWidth} ${waistBottomY}`,
          `Z`,
        ].join(' ');

  const hemHeight = isCyclingOrTight ? 16 : 12;
  const leftHemStartX = cut === 'running' || cut === 'pro-split' ? outerHemLeftX + 16 : outerHemLeftX;
  const rightHemStartX = cut === 'running' || cut === 'pro-split' ? outerHemRightX - 16 : outerHemRightX;

  const leftHemPath = `M ${leftHemStartX} ${hemY - hemHeight} L ${innerHemLeftX} ${hemY - hemHeight} L ${innerHemLeftX} ${hemY} L ${leftHemStartX} ${hemY} Z`;
  const rightHemPath = `M ${innerHemRightX} ${hemY - hemHeight} L ${rightHemStartX} ${hemY - hemHeight} L ${rightHemRightX(rightHemStartX)} ${hemY} L ${innerHemRightX} ${hemY} Z`;

  const centerSeamPath = `M 250 ${waistBottomDip - 2} L 250 ${crotchY}`;

  const chamoisSeamPath =
    cut === 'cycling' && side === 'back'
      ? `M 218 118 Q 250 142 282 118 Q 288 158 250 176 Q 212 158 218 118 Z`
      : '';

  const numberAnchor = {
    leftX: Math.round((outerHemLeftX + innerHemLeftX) / 2 + 6),
    rightX: Math.round((outerHemRightX + innerHemRightX) / 2 - 6),
    y: Math.round(hemY - 48),
  };

  return {
    viewHeight,
    fullClipPath,
    bodyPath: fullClipPath,
    waistbandPath,
    leftSidePanelPath,
    rightSidePanelPath,
    leftHemPath,
    rightHemPath,
    centerSeamPath,
    backYokePath,
    chamoisSeamPath,
    drawstringPath,
    detailSeamPaths: [],
    numberAnchor,
  };
}

function rightHemRightX(x: number): number {
  return x;
}
