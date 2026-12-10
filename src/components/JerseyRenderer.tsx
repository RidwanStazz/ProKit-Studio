import React, { useId, useRef, useState } from 'react';
import { FONT_OPTIONS } from '../data/presets';
import {
  CANVAS_CENTER_X,
  clampLayerPosition,
  getCollarPaths,
  getGarmentPaths,
  snapToCenterX,
  SVG_VIEWBOX_HEIGHT,
  SVG_VIEWBOX_WIDTH,
} from '../svg/jerseyGeometry';
import { JerseyPatternDefs, JerseyPatternStack } from '../svg/JerseyPatterns';
import type { KitDesign, LogoLayer, SelectedElement } from '../types/kit';

interface JerseyRendererProps {
  design: KitDesign;
  side: 'front' | 'back';
  selected?: SelectedElement;
  onSelect?: (sel: SelectedElement) => void;
  onUpdateLogoPosition?: (id: string, x: number, y: number) => void;
  onUpdateTypographyPosition?: (
    target: 'back-name' | 'back-number' | 'front-number',
    coords: { x?: number; y?: number }
  ) => void;
  onEditTypography?: (target: 'back-name' | 'back-number' | 'front-number') => void;
  readOnly?: boolean;
  svgRef?: React.RefObject<SVGSVGElement | null>;
}

type DragState =
  | {
      kind: 'logo';
      id: string;
      startClientX: number;
      startClientY: number;
      origX: number;
      origY: number;
    }
  | {
      kind: 'back-name' | 'back-number' | 'front-number';
      startClientX: number;
      startClientY: number;
      origX: number;
      origY: number;
    };

export const JerseyRenderer: React.FC<JerseyRendererProps> = ({
  design,
  side,
  selected = null,
  onSelect,
  onUpdateLogoPosition,
  onUpdateTypographyPosition,
  onEditTypography,
  readOnly = false,
  svgRef,
}) => {
  const rawUid = useId().replace(/:/g, '');
  const uid = `jk-${rawUid}-${side}`;
  const internalSvgRef = useRef<SVGSVGElement | null>(null);
  const activeSvgRef = svgRef ?? internalSvgRef;

  const [dragState, setDragState] = useState<DragState | null>(null);
  const [snapGuideX, setSnapGuideX] = useState<number | null>(null);

  const garment = getGarmentPaths(design.cut, design.sport, side, design.collar);
  const collar = getCollarPaths(design.collar, design.cut, side);

  const fontMeta = FONT_OPTIONS.find((f) => f.id === design.typography.fontId) ?? FONT_OPTIONS[0];

  const clientDeltaToSvg = (dxClient: number, dyClient: number) => {
    const svg = activeSvgRef.current;
    if (!svg) return { dx: dxClient, dy: dyClient };
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return { dx: dxClient, dy: dyClient };
    return {
      dx: (dxClient / rect.width) * SVG_VIEWBOX_WIDTH,
      dy: (dyClient / rect.height) * SVG_VIEWBOX_HEIGHT,
    };
  };

  const handlePointerDownLogo = (e: React.PointerEvent, logo: LogoLayer) => {
    if (readOnly) return;
    e.stopPropagation();
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    onSelect?.({ kind: 'logo', id: logo.id });
    setDragState({
      kind: 'logo',
      id: logo.id,
      startClientX: e.clientX,
      startClientY: e.clientY,
      origX: logo.x,
      origY: logo.y,
    });
  };

  const handlePointerDownText = (
    e: React.PointerEvent,
    kind: 'back-name' | 'back-number' | 'front-number',
    origX: number,
    origY: number
  ) => {
    if (readOnly) return;
    e.stopPropagation();
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    onSelect?.({ kind });
    setDragState({
      kind,
      startClientX: e.clientX,
      startClientY: e.clientY,
      origX,
      origY,
    });
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragState || readOnly) return;
    const { dx, dy } = clientDeltaToSvg(
      e.clientX - dragState.startClientX,
      e.clientY - dragState.startClientY
    );
    const rawX = dragState.origX + dx;
    const rawY = dragState.origY + dy;
    const snapped = snapToCenterX(rawX);
    const clamped = clampLayerPosition(snapped.x, rawY);

    setSnapGuideX(snapped.snapped ? CANVAS_CENTER_X : null);

    if (dragState.kind === 'logo') {
      onUpdateLogoPosition?.(dragState.id, clamped.x, clamped.y);
    } else if (dragState.kind === 'front-number') {
      onUpdateTypographyPosition?.('front-number', { x: clamped.x, y: clamped.y });
    } else if (dragState.kind === 'back-name') {
      onUpdateTypographyPosition?.('back-name', { y: Math.max(115, Math.min(260, clamped.y)) });
    } else if (dragState.kind === 'back-number') {
      onUpdateTypographyPosition?.('back-number', { y: Math.max(220, Math.min(440, clamped.y)) });
    }
  };

  const handlePointerUp = () => {
    if (dragState) {
      setDragState(null);
      setSnapGuideX(null);
    }
  };

  const viewLogos = design.logos.filter((l) => l.visible && l.view === side);

  // Subtle stroke color for garment seams so white and dark jerseys both show crisp stitch lines
  const seamStroke = '#000000';

  return (
    <svg
      ref={activeSvgRef}
      viewBox={`0 0 ${SVG_VIEWBOX_WIDTH} ${SVG_VIEWBOX_HEIGHT}`}
      className="w-full h-full select-none overflow-visible drop-shadow-[0_24px_38px_rgba(0,0,0,0.45)]"
      data-testid={`jersey-svg-${side}`}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onClick={() => {
        if (!readOnly && !dragState) {
          onSelect?.(null);
        }
      }}
    >
      <defs>
        <clipPath id={`${uid}-full-clip`}>
          <path d={garment.fullClipPath} />
        </clipPath>
        <clipPath id={`${uid}-torso-clip`}>
          <path d={garment.torsoPath} />
        </clipPath>
        <JerseyPatternDefs
          uid={uid}
          patterns={design.patterns}
          baseColor={design.colors.base}
        />
        {/* Arch path for curved back player name */}
        <path
          id={`${uid}-name-arch`}
          d={`M 135 ${design.typography.backNameY + 14} Q 250 ${design.typography.backNameY - 26} 365 ${design.typography.backNameY + 14}`}
        />
        <linearGradient id={`${uid}-neck-shade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#020617" stopOpacity="0.96" />
          <stop offset="65%" stopColor="#1E293B" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#334155" stopOpacity="0.82" />
        </linearGradient>
        <clipPath id={`${uid}-inner-neck-clip`}>
          <path d={collar.innerOpening} />
        </clipPath>
      </defs>

      {/* Inner Neck Lining (behind front/back neckline) */}
      <path d={collar.innerOpening} fill={`url(#${uid}-neck-shade)`} />
      {side === 'front' && (
        <g clipPath={`url(#${uid}-inner-neck-clip)`} pointerEvents="none">
          <path
            d="M 206 70 Q 250 79 294 70"
            fill="none"
            stroke="#94A3B8"
            strokeOpacity={0.28}
            strokeWidth={2}
          />
          <rect
            x={243}
            y={76}
            width={14}
            height={5}
            rx={1}
            fill="#CBD5E1"
            fillOpacity={0.45}
          />
        </g>
      )}

      {/* Main Garment Clipped Layer */}
      <g clipPath={`url(#${uid}-full-clip)`}>
        {/* 1. Base Color */}
        <rect x={0} y={0} width={SVG_VIEWBOX_WIDTH} height={SVG_VIEWBOX_HEIGHT} fill={design.colors.base} />

        {/* 2. Sleeves Color Zone (for raglan or contrasting sleeves) */}
        {garment.leftSleevePath && (
          <path d={garment.leftSleevePath} fill={design.colors.sleeves} />
        )}
        {garment.rightSleevePath && (
          <path d={garment.rightSleevePath} fill={design.colors.sleeves} />
        )}

        {/* 3. Pattern Stack (clipped inside torso for raglan or full silhouette for set-in/singlet) */}
        <g clipPath={garment.isRaglanCut ? `url(#${uid}-torso-clip)` : undefined}>
          <JerseyPatternStack uid={uid} patterns={design.patterns} surface="jersey" />
        </g>

        {/* 4. Side Mesh Panels */}
        {design.showSidePanels && (
          <g>
            <path d={garment.leftSidePanelPath} fill={design.colors.sidePanels} />
            <path d={garment.leftSidePanelPath} fill={`url(#${uid}-mesh-texture)`} />
            <path d={garment.rightSidePanelPath} fill={design.colors.sidePanels} />
            <path d={garment.rightSidePanelPath} fill={`url(#${uid}-mesh-texture)`} />
          </g>
        )}

        {/* 4b. Pro Shoulder 3-Stripe Trim & Bottom Hem Band */}
        {design.showShoulderStripes && (
          <g fill="none" stroke={design.colors.collar} strokeWidth={4.5} strokeLinecap="round">
            {garment.shoulderStripesLeft.map((p, i) => (
              <path key={`sl-${i}`} d={p} />
            ))}
            {garment.shoulderStripesRight.map((p, i) => (
              <path key={`sr-${i}`} d={p} />
            ))}
          </g>
        )}

        {design.showHemTrim && (
          <path d={garment.hemTrimPath} fill={design.colors.collar} />
        )}

        {/* 5. Sleeve Cuffs / Armhole Ribbing */}
        {design.showCuffs && (
          <g>
            {garment.leftCuffPath && (
              <path d={garment.leftCuffPath} fill={design.colors.collar} />
            )}
            {garment.rightCuffPath && (
              <path d={garment.rightCuffPath} fill={design.colors.collar} />
            )}
            {garment.armholeTrimLeft && (
              <path d={garment.armholeTrimLeft} fill={design.colors.sleeves} />
            )}
            {garment.armholeTrimRight && (
              <path d={garment.armholeTrimRight} fill={design.colors.sleeves} />
            )}
          </g>
        )}

        {/* 6. Subtle Garment Shading & Seam Details */}
        <rect
          x={0}
          y={0}
          width={SVG_VIEWBOX_WIDTH}
          height={SVG_VIEWBOX_HEIGHT}
          fill={`url(#${uid}-garment-shade)`}
          pointerEvents="none"
        />

        {/* Shoulder / Raglan / Yoke / Hem Stitch Lines */}
        <g fill="none" stroke={seamStroke} strokeOpacity={0.22} strokeWidth={1.3} pointerEvents="none">
          <path d={garment.shoulderSeamLeft} strokeDasharray={garment.isRaglanCut ? '4 2' : undefined} />
          <path d={garment.shoulderSeamRight} strokeDasharray={garment.isRaglanCut ? '4 2' : undefined} />
          {design.showChestYokeSeam && (
            <path d={garment.yokeSeamPath} strokeDasharray="3 2" strokeOpacity={0.3} />
          )}
          <path d={garment.hemStitchPath} strokeDasharray="3 2" />
          {garment.backPocketPath && <path d={garment.backPocketPath} strokeOpacity={0.28} />}
        </g>

        {/* Cycling Front Zipper */}
        {design.frontZipper && side === 'front' && (
          <g pointerEvents="none">
            <line
              x1={250}
              y1={collar.outerBand ? 94 : 84}
              x2={250}
              y2={550}
              stroke="#0F172A"
              strokeWidth={3.2}
              strokeOpacity={0.6}
            />
            <line
              x1={250}
              y1={collar.outerBand ? 94 : 84}
              x2={250}
              y2={550}
              stroke="#E2E8F0"
              strokeWidth={1.6}
              strokeDasharray="2 3"
              strokeOpacity={0.85}
            />
            {/* Zipper puller */}
            <rect x={246} y={98} width={8} height={13} rx={2} fill="#334155" stroke="#CBD5E1" strokeWidth={0.8} />
          </g>
        )}

        {/* 7. Logos & Sponsors (clipped cleanly inside garment silhouette) */}
        {viewLogos.map((logo) => {
          const baseSize = 76 * logo.scale;
          const isSelected = !readOnly && selected?.kind === 'logo' && selected.id === logo.id;
          return (
            <g
              key={logo.id}
              transform={`translate(${logo.x}, ${logo.y}) rotate(${logo.rotation})`}
              opacity={logo.opacity}
              className={readOnly ? undefined : 'cursor-grab active:cursor-grabbing'}
              onPointerDown={(e) => handlePointerDownLogo(e, logo)}
              onClick={(e) => e.stopPropagation()}
            >
              <image
                href={logo.src}
                x={-baseSize / 2}
                y={-baseSize / 2}
                width={baseSize}
                height={baseSize}
                preserveAspectRatio="xMidYMid meet"
              />
              {isSelected && (
                <rect
                  x={-baseSize / 2 - 5}
                  y={-baseSize / 2 - 5}
                  width={baseSize + 10}
                  height={baseSize + 10}
                  rx={4}
                  fill="rgba(59, 130, 246, 0.08)"
                  stroke="#3B82F6"
                  strokeWidth={1.5}
                  strokeDasharray="4 3"
                />
              )}
            </g>
          );
        })}

        {/* 8. Typography: Front Small Number */}
        {side === 'front' && design.typography.showFrontNumber && design.typography.frontNumber.trim() && (
          <g
            transform={`translate(${design.typography.frontNumberX}, ${design.typography.frontNumberY}) scale(${design.typography.frontNumberScale})`}
            className={readOnly ? undefined : 'cursor-grab active:cursor-grabbing'}
            data-testid="jersey-front-number"
            onPointerDown={(e) =>
              handlePointerDownText(
                e,
                'front-number',
                design.typography.frontNumberX,
                design.typography.frontNumberY
              )
            }
            onDoubleClick={(e) => {
              e.stopPropagation();
              if (!readOnly) onEditTypography?.('front-number');
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <text
              x={0}
              y={0}
              textAnchor="middle"
              dominantBaseline="central"
              fontFamily={fontMeta.family}
              fontWeight={800}
              fontSize={52}
              fill={design.typography.fillColor}
              stroke={design.typography.strokeWidth > 0 ? design.typography.strokeColor : 'none'}
              strokeWidth={design.typography.strokeWidth * 0.7}
              paintOrder="stroke fill"
              letterSpacing={1}
            >
              {design.typography.frontNumber}
            </text>
            {!readOnly && selected?.kind === 'front-number' && (
              <rect
                x={-36}
                y={-32}
                width={72}
                height={64}
                rx={4}
                fill="none"
                stroke="#3B82F6"
                strokeWidth={1.5}
                strokeDasharray="4 3"
              />
            )}
          </g>
        )}

        {/* 9. Typography: Back Player Name & Number */}
        {side === 'back' && design.typography.showPlayerName && design.typography.playerName.trim() && (
          <g
            className={readOnly ? undefined : 'cursor-grab active:cursor-grabbing'}
            data-testid="jersey-back-name"
            onPointerDown={(e) =>
              handlePointerDownText(e, 'back-name', CANVAS_CENTER_X, design.typography.backNameY)
            }
            onDoubleClick={(e) => {
              e.stopPropagation();
              if (!readOnly) onEditTypography?.('back-name');
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {design.typography.archedName ? (
              <text
                fontFamily={fontMeta.family}
                fontWeight={800}
                fontSize={34 * design.typography.backNameScale}
                fill={design.typography.fillColor}
                stroke={design.typography.strokeWidth > 0 ? design.typography.strokeColor : 'none'}
                strokeWidth={design.typography.strokeWidth * 0.7}
                paintOrder="stroke fill"
                letterSpacing={3}
              >
                <textPath
                  href={`#${uid}-name-arch`}
                  startOffset="50%"
                  textAnchor="middle"
                >
                  {design.typography.uppercaseName !== false
                    ? design.typography.playerName.toUpperCase()
                    : design.typography.playerName}
                </textPath>
              </text>
            ) : (
              <text
                x={CANVAS_CENTER_X}
                y={design.typography.backNameY}
                textAnchor="middle"
                dominantBaseline="central"
                fontFamily={fontMeta.family}
                fontWeight={800}
                fontSize={34 * design.typography.backNameScale}
                fill={design.typography.fillColor}
                stroke={design.typography.strokeWidth > 0 ? design.typography.strokeColor : 'none'}
                strokeWidth={design.typography.strokeWidth * 0.7}
                paintOrder="stroke fill"
                letterSpacing={3}
              >
                {design.typography.uppercaseName !== false
                  ? design.typography.playerName.toUpperCase()
                  : design.typography.playerName}
              </text>
            )}
            {!readOnly && selected?.kind === 'back-name' && (
              <rect
                x={128}
                y={design.typography.backNameY - 28}
                width={244}
                height={48}
                rx={4}
                fill="none"
                stroke="#3B82F6"
                strokeWidth={1.5}
                strokeDasharray="4 3"
              />
            )}
          </g>
        )}

        {side === 'back' && design.typography.showBackNumber && design.typography.backNumber.trim() && (
          <g
            transform={`translate(${CANVAS_CENTER_X}, ${design.typography.backNumberY}) scale(${design.typography.backNumberScale})`}
            className={readOnly ? undefined : 'cursor-grab active:cursor-grabbing'}
            data-testid="jersey-back-number"
            onPointerDown={(e) =>
              handlePointerDownText(e, 'back-number', CANVAS_CENTER_X, design.typography.backNumberY)
            }
            onDoubleClick={(e) => {
              e.stopPropagation();
              if (!readOnly) onEditTypography?.('back-number');
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <text
              x={0}
              y={0}
              textAnchor="middle"
              dominantBaseline="central"
              fontFamily={fontMeta.family}
              fontWeight={800}
              fontSize={164}
              fill={design.typography.fillColor}
              stroke={design.typography.strokeWidth > 0 ? design.typography.strokeColor : 'none'}
              strokeWidth={design.typography.strokeWidth * 1.4}
              paintOrder="stroke fill"
              letterSpacing={-2}
            >
              {design.typography.backNumber}
            </text>
            {!readOnly && selected?.kind === 'back-number' && (
              <rect
                x={-88}
                y={-88}
                width={176}
                height={176}
                rx={6}
                fill="none"
                stroke="#3B82F6"
                strokeWidth={1.5}
                strokeDasharray="4 3"
              />
            )}
          </g>
        )}
      </g>

      {/* Garment Crisp Outer Silhouette Edge */}
      <path
        d={garment.fullClipPath}
        fill="none"
        stroke="#020617"
        strokeOpacity={0.5}
        strokeWidth={1.4}
        pointerEvents="none"
      />

      {/* Collar Band (drawn cleanly above neckline) */}
      <g pointerEvents="none">
        {collar.trimBand && (
          <path
            d={collar.trimBand}
            fill={design.colors.collarTrim ?? '#FFFFFF'}
            fillRule="evenodd"
            stroke="#020617"
            strokeOpacity={0.42}
            strokeWidth={1.1}
          />
        )}
        <path
          d={collar.outerBand}
          fill={design.colors.collar}
          fillRule="evenodd"
          stroke="#020617"
          strokeOpacity={0.42}
          strokeWidth={1.2}
        />
        {collar.detailLines.map((linePath, i) => (
          <path
            key={i}
            d={linePath}
            fill="none"
            stroke="#020617"
            strokeOpacity={0.32}
            strokeWidth={1.1}
          />
        ))}
        {collar.laces?.map((lacePath, i) => (
          <g key={`lace-${i}`}>
            <path
              d={lacePath}
              fill="none"
              stroke="#0F172A"
              strokeWidth={3.2}
              strokeLinecap="round"
            />
            <path
              d={lacePath}
              fill="none"
              stroke={design.colors.collarTrim ?? '#FFFFFF'}
              strokeWidth={1.8}
              strokeLinecap="round"
            />
          </g>
        ))}
        {collar.buttons?.map((btn, i) => (
          <g key={i}>
            <circle cx={btn.cx} cy={btn.cy} r={btn.r} fill="#0F172A" stroke="#E2E8F0" strokeWidth={0.8} />
          </g>
        ))}
        {collar.zipperLine && (
          <g>
            <path d={collar.zipperLine} stroke="#0F172A" strokeWidth={2.8} strokeLinecap="round" />
            <path d={collar.zipperLine} stroke="#CBD5E1" strokeWidth={1.4} strokeDasharray="2 2.5" />
            <rect x={246.5} y={96} width={7} height={11} rx={1.5} fill="#475569" stroke="#E2E8F0" strokeWidth={0.8} />
          </g>
        )}
      </g>

      {/* Snap-to-Center Vertical Alignment Guide (during drag only) */}
      {!readOnly && snapGuideX !== null && (
        <line
          x1={snapGuideX}
          y1={46}
          x2={snapGuideX}
          y2={580}
          stroke="#38BDF8"
          strokeWidth={1.25}
          strokeDasharray="5 4"
          pointerEvents="none"
        />
      )}
    </svg>
  );
};
