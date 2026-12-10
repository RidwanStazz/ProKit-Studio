import React, { useId } from 'react';
import { FONT_OPTIONS } from '../data/presets';
import { JerseyPatternDefs, JerseyPatternStack } from '../svg/JerseyPatterns';
import {
  getShortsPaths,
  SHORTS_VIEWBOX_WIDTH,
} from '../svg/shortsGeometry';
import type { KitDesign } from '../types/kit';

interface ShortsRendererProps {
  design: KitDesign;
  side: 'front' | 'back';
  svgRef?: React.RefObject<SVGSVGElement | null>;
  onEditShortsNumber?: () => void;
}

export const ShortsRenderer: React.FC<ShortsRendererProps> = ({
  design,
  side,
  svgRef,
  onEditShortsNumber,
}) => {
  const rawUid = useId().replace(/:/g, '');
  const uid = `sh-${rawUid}-${side}`;

  const paths = getShortsPaths(design.shorts.cut, side);
  const fontMeta = FONT_OPTIONS.find((f) => f.id === design.typography.fontId) ?? FONT_OPTIONS[0];
  const numX =
    design.shorts.numberSide === 'left'
      ? paths.numberAnchor.rightX // wearer's left leg appears on viewer's right in front view
      : paths.numberAnchor.leftX;

  const innerColor = design.colors.shortsInner || design.colors.shortsWaistband;
  const isSkortOrDouble = design.shorts.cut === 'skort' || design.shorts.cut === 'double-layer';
  const numberFontSize = isSkortOrDouble ? 36 : 44;

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${SHORTS_VIEWBOX_WIDTH} ${paths.viewHeight}`}
      className="w-full h-full select-none overflow-visible drop-shadow-[0_18px_28px_rgba(0,0,0,0.4)]"
      data-testid={`shorts-svg-${side}`}
      data-shorts-cut={design.shorts.cut}
    >
      <defs>
        <clipPath id={`${uid}-shorts-clip`}>
          <path d={paths.fullClipPath} />
        </clipPath>
        {paths.innerShortsPath && (
          <clipPath id={`${uid}-inner-shorts-clip`}>
            <path d={paths.innerShortsPath} />
          </clipPath>
        )}
        <JerseyPatternDefs
          uid={uid}
          patterns={design.patterns}
          baseColor={design.colors.shortsBase}
          viewWidth={SHORTS_VIEWBOX_WIDTH}
          viewHeight={paths.viewHeight}
        />
      </defs>

      {/* 0. Inner Compression Shorts Layer (for Skort & Double-Layer 2-in-1) */}
      {paths.innerShortsPath && (
        <g data-testid={`shorts-inner-${side}`}>
          <g clipPath={`url(#${uid}-inner-shorts-clip)`}>
            <rect
              x={0}
              y={0}
              width={SHORTS_VIEWBOX_WIDTH}
              height={paths.viewHeight}
              fill={innerColor}
            />
            {paths.innerLeftHemPath && (
              <path d={paths.innerLeftHemPath} fill="#000000" fillOpacity={0.18} />
            )}
            {paths.innerRightHemPath && (
              <path d={paths.innerRightHemPath} fill="#000000" fillOpacity={0.18} />
            )}
            <rect
              x={0}
              y={0}
              width={SHORTS_VIEWBOX_WIDTH}
              height={paths.viewHeight}
              fill={`url(#${uid}-garment-shade)`}
              pointerEvents="none"
            />
            {paths.innerCenterSeamPath && (
              <path
                d={paths.innerCenterSeamPath}
                fill="none"
                stroke="#000000"
                strokeOpacity={0.28}
                strokeWidth={1.2}
              />
            )}
            <path
              d="M 136 256 L 232 256 M 268 256 L 364 256 M 138 263 L 230 263 M 270 263 L 362 263"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity={0.14}
              strokeWidth={0.9}
              strokeDasharray="2 2"
            />
          </g>
          <path
            d={paths.innerShortsPath}
            fill="none"
            stroke="#020617"
            strokeOpacity={0.55}
            strokeWidth={1.35}
            pointerEvents="none"
          />
        </g>
      )}

      {/* Outer Garment Layer */}
      <g clipPath={`url(#${uid}-shorts-clip)`}>
        {/* 1. Base Shorts Color */}
        <rect
          x={0}
          y={0}
          width={SHORTS_VIEWBOX_WIDTH}
          height={paths.viewHeight}
          fill={design.colors.shortsBase}
        />

        {/* 2. Combined Pattern Stack */}
        <JerseyPatternStack
          uid={uid}
          patterns={design.patterns}
          surface="shorts"
          viewWidth={SHORTS_VIEWBOX_WIDTH}
          viewHeight={paths.viewHeight}
        />

        {/* 3. Side Panels */}
        {design.shorts.showSidePanels && (
          <g>
            <path d={paths.leftSidePanelPath} fill={design.colors.shortsSidePanels} />
            <path d={paths.leftSidePanelPath} fill={`url(#${uid}-mesh-texture)`} />
            <path d={paths.rightSidePanelPath} fill={design.colors.shortsSidePanels} />
            <path d={paths.rightSidePanelPath} fill={`url(#${uid}-mesh-texture)`} />
          </g>
        )}

        {/* 4. Leg Hem Trim / Skirt Bottom Trim / Training Ankle Cuff */}
        {design.shorts.showHemTrim && (
          <g>
            {paths.leftHemPath && <path d={paths.leftHemPath} fill={design.colors.shortsHem} />}
            {paths.rightHemPath && <path d={paths.rightHemPath} fill={design.colors.shortsHem} />}
          </g>
        )}

        {/* 5. Waistband */}
        <path d={paths.waistbandPath} fill={design.colors.shortsWaistband} />
        {/* Waistband elastic stitching lines */}
        <path
          d={`M 136 38 Q 250 47 364 38 M 136 47 Q 250 56 364 47`}
          fill="none"
          stroke="#000000"
          strokeOpacity={0.22}
          strokeWidth={1}
          strokeDasharray="3 2"
        />

        {/* 6. Subtle Shading & Seam Details */}
        <rect
          x={0}
          y={0}
          width={SHORTS_VIEWBOX_WIDTH}
          height={paths.viewHeight}
          fill={`url(#${uid}-garment-shade)`}
          pointerEvents="none"
        />

        <g fill="none" stroke="#000000" strokeOpacity={0.26} strokeWidth={1.3} pointerEvents="none">
          {paths.centerSeamPath && <path d={paths.centerSeamPath} />}
          {paths.backYokePath && <path d={paths.backYokePath} strokeDasharray="3 2" />}
          {paths.chamoisSeamPath && (
            <path d={paths.chamoisSeamPath} strokeDasharray="3 2" strokeOpacity={0.35} />
          )}
          {paths.detailSeamPaths.map((d, i) => (
            <path key={i} d={d} strokeOpacity={0.28} />
          ))}
        </g>

        {/* 7. Drawstring Cords (Front) */}
        {design.shorts.showDrawstring && paths.drawstringPath && (
          <g fill="none" strokeLinecap="round" pointerEvents="none">
            <path d={paths.drawstringPath} stroke="#0F172A" strokeWidth={4} strokeOpacity={0.45} />
            <path d={paths.drawstringPath} stroke="#F8FAFC" strokeWidth={2.2} />
          </g>
        )}

        {/* 8. Shorts Leg Number (Front) */}
        {side === 'front' &&
          design.shorts.showNumber &&
          design.typography.shortsNumber.trim() && (
            <text
              x={numX}
              y={paths.numberAnchor.y}
              textAnchor="middle"
              dominantBaseline="central"
              fontFamily={fontMeta.family}
              fontWeight={800}
              fontSize={numberFontSize}
              fill={design.typography.fillColor}
              stroke={
                design.typography.strokeWidth > 0 ? design.typography.strokeColor : 'none'
              }
              strokeWidth={design.typography.strokeWidth * 0.7}
              paintOrder="stroke fill"
              letterSpacing={1}
              className={onEditShortsNumber ? 'cursor-pointer' : undefined}
              onClick={(e) => {
                if (!onEditShortsNumber) return;
                e.stopPropagation();
                onEditShortsNumber();
              }}
            >
              {design.typography.shortsNumber}
            </text>
          )}
      </g>

      {/* Crisp Outer Silhouette Edge */}
      <path
        d={paths.fullClipPath}
        fill="none"
        stroke="#020617"
        strokeOpacity={0.55}
        strokeWidth={1.4}
        pointerEvents="none"
      />
    </svg>
  );
};
