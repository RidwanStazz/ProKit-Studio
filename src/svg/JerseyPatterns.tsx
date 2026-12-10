import React from 'react';
import type { PatternLayer } from '../types/kit';

interface JerseyPatternDefsProps {
  uid: string;
  patterns: PatternLayer[];
  baseColor: string;
  viewWidth?: number;
  viewHeight?: number;
}

export const JerseyPatternDefs: React.FC<JerseyPatternDefsProps> = ({
  uid,
  patterns,
  baseColor,
  viewWidth = 500,
  viewHeight = 620,
}) => {
  const cx = viewWidth / 2;
  const cy = viewHeight / 2;

  return (
    <>
      {patterns.map((layer) => {
        const s = layer.scale;
        const rot = layer.rotation;
        const c1 = layer.primaryColor;
        const c2 = layer.secondaryColor;
        const lid = `${uid}-${layer.id}`;

        return (
          <React.Fragment key={layer.id}>
            {layer.type === 'stripes' && (
              <pattern
                id={`${lid}-pat-stripes`}
                width={68 * s}
                height={viewHeight}
                patternUnits="userSpaceOnUse"
                patternTransform={`rotate(${rot} ${cx} ${cy})`}
              >
                <rect width={34 * s} height={viewHeight} fill={c1} />
                <rect x={34 * s} width={6 * s} height={viewHeight} fill={c2} />
              </pattern>
            )}

            {layer.type === 'hoops' && (
              <pattern
                id={`${lid}-pat-hoops`}
                width={viewWidth}
                height={76 * s}
                patternUnits="userSpaceOnUse"
                patternTransform={`rotate(${rot} ${cx} ${cy})`}
              >
                <rect width={viewWidth} height={38 * s} fill={c1} />
                <rect y={38 * s} width={viewWidth} height={6 * s} fill={c2} />
              </pattern>
            )}

            {layer.type === 'pinstripes' && (
              <pattern
                id={`${lid}-pat-pinstripes`}
                width={22 * s}
                height={viewHeight}
                patternUnits="userSpaceOnUse"
                patternTransform={`rotate(${rot} ${cx} ${cy})`}
              >
                <rect width={2.5 * s} height={viewHeight} fill={c1} />
                <rect x={11 * s} width={1.2 * s} height={viewHeight} fill={c2} opacity={0.7} />
              </pattern>
            )}

            {layer.type === 'geometric' && (
              <pattern
                id={`${lid}-pat-geometric`}
                width={80 * s}
                height={80 * s}
                patternUnits="userSpaceOnUse"
                patternTransform={`rotate(${rot} ${cx} ${cy})`}
              >
                <polygon
                  points={`0,0 ${40 * s},${20 * s} ${80 * s},0 ${80 * s},${40 * s} ${40 * s},${60 * s} 0,${40 * s}`}
                  fill={c1}
                  opacity={0.75}
                />
                <polygon
                  points={`0,${40 * s} ${40 * s},${60 * s} ${40 * s},${80 * s} 0,${80 * s}`}
                  fill={c2}
                  opacity={0.58}
                />
                <line
                  x1={0}
                  y1={0}
                  x2={80 * s}
                  y2={80 * s}
                  stroke={c2}
                  strokeWidth={1.6}
                  opacity={0.45}
                />
              </pattern>
            )}

            {layer.type === 'batik' && (
              <pattern
                id={`${lid}-pat-batik`}
                width={64 * s}
                height={64 * s}
                patternUnits="userSpaceOnUse"
                patternTransform={`rotate(${rot} ${cx} ${cy})`}
              >
                <circle
                  cx={32 * s}
                  cy={32 * s}
                  r={18 * s}
                  fill="none"
                  stroke={c1}
                  strokeWidth={3.2 * s}
                  opacity={0.85}
                />
                <path
                  d={`M ${32 * s} ${4 * s} Q ${48 * s} ${20 * s} ${32 * s} ${32 * s} Q ${16 * s} ${20 * s} ${32 * s} ${4 * s} Z`}
                  fill={c1}
                  opacity={0.65}
                />
                <path
                  d={`M ${32 * s} ${60 * s} Q ${48 * s} ${44 * s} ${32 * s} ${32 * s} Q ${16 * s} ${44 * s} ${32 * s} ${60 * s} Z`}
                  fill={c1}
                  opacity={0.65}
                />
                <path
                  d={`M ${4 * s} ${32 * s} Q ${20 * s} ${48 * s} ${32 * s} ${32 * s} Q ${20 * s} ${16 * s} ${4 * s} ${32 * s} Z`}
                  fill={c2}
                  opacity={0.7}
                />
                <path
                  d={`M ${60 * s} ${32 * s} Q ${44 * s} ${48 * s} ${32 * s} ${32 * s} Q ${44 * s} ${16 * s} ${60 * s} ${32 * s} Z`}
                  fill={c2}
                  opacity={0.7}
                />
                <circle cx={32 * s} cy={32 * s} r={4.5 * s} fill={c2} />
                <circle cx={0} cy={0} r={4 * s} fill={c1} />
                <circle cx={64 * s} cy={0} r={4 * s} fill={c1} />
                <circle cx={0} cy={64 * s} r={4 * s} fill={c1} />
                <circle cx={64 * s} cy={64 * s} r={4 * s} fill={c1} />
              </pattern>
            )}

            {layer.type === 'camo' && (
              <pattern
                id={`${lid}-pat-camo`}
                width={120 * s}
                height={120 * s}
                patternUnits="userSpaceOnUse"
                patternTransform={`rotate(${rot} ${cx} ${cy})`}
              >
                <rect x={6 * s} y={10 * s} width={44 * s} height={22 * s} fill={c1} opacity={0.85} />
                <rect x={28 * s} y={24 * s} width={38 * s} height={18 * s} fill={c1} opacity={0.85} />
                <rect x={70 * s} y={8 * s} width={40 * s} height={24 * s} fill={c2} opacity={0.7} />
                <rect x={14 * s} y={64 * s} width={52 * s} height={20 * s} fill={c2} opacity={0.75} />
                <rect x={62 * s} y={54 * s} width={46 * s} height={26 * s} fill={c1} opacity={0.8} />
                <rect x={38 * s} y={92 * s} width={54 * s} height={22 * s} fill={c2} opacity={0.65} />
                <rect x={88 * s} y={86 * s} width={28 * s} height={24 * s} fill={c1} opacity={0.85} />
              </pattern>
            )}

            {layer.type === 'honeycomb' && (
              <pattern
                id={`${lid}-pat-honeycomb`}
                width={56 * s}
                height={48 * s}
                patternUnits="userSpaceOnUse"
                patternTransform={`rotate(${rot} ${cx} ${cy})`}
              >
                <polygon
                  points={`${14 * s},0 ${42 * s},0 ${56 * s},${24 * s} ${42 * s},${48 * s} ${14 * s},${48 * s} 0,${24 * s}`}
                  fill="none"
                  stroke={c1}
                  strokeWidth={2.6 * s}
                  opacity={0.85}
                />
                <polygon
                  points={`${18 * s},${8 * s} ${38 * s},${8 * s} ${46 * s},${24 * s} ${38 * s},${40 * s} ${18 * s},${40 * s} ${10 * s},${24 * s}`}
                  fill={c2}
                  opacity={0.28}
                />
              </pattern>
            )}

            {layer.type === 'lightning' && (
              <pattern
                id={`${lid}-pat-lightning`}
                width={90 * s}
                height={110 * s}
                patternUnits="userSpaceOnUse"
                patternTransform={`rotate(${rot} ${cx} ${cy})`}
              >
                <polygon
                  points={`${36 * s},0 ${16 * s},${52 * s} ${38 * s},${52 * s} ${22 * s},${110 * s} ${66 * s},${40 * s} ${42 * s},${40 * s}`}
                  fill={c1}
                  opacity={0.82}
                />
                <polygon
                  points={`${74 * s},${16 * s} ${60 * s},${56 * s} ${74 * s},${56 * s} ${64 * s},${96 * s} ${88 * s},${46 * s} ${74 * s},${46 * s}`}
                  fill={c2}
                  opacity={0.7}
                />
              </pattern>
            )}

            {layer.type === 'wave' && (
              <pattern
                id={`${lid}-pat-wave`}
                width={100 * s}
                height={52 * s}
                patternUnits="userSpaceOnUse"
                patternTransform={`rotate(${rot} ${cx} ${cy})`}
              >
                <path
                  d={`M 0 ${24 * s} Q ${25 * s} ${4 * s} ${50 * s} ${24 * s} T ${100 * s} ${24 * s} L ${100 * s} ${38 * s} Q ${75 * s} ${18 * s} ${50 * s} ${38 * s} T 0 ${38 * s} Z`}
                  fill={c1}
                  opacity={0.8}
                />
                <path
                  d={`M 0 ${40 * s} Q ${25 * s} ${20 * s} ${50 * s} ${40 * s} T ${100 * s} ${40 * s} L ${100 * s} ${46 * s} Q ${75 * s} ${26 * s} ${50 * s} ${46 * s} T 0 ${46 * s} Z`}
                  fill={c2}
                  opacity={0.75}
                />
              </pattern>
            )}

            {layer.type === 'checker' && (
              <pattern
                id={`${lid}-pat-checker`}
                width={48 * s}
                height={48 * s}
                patternUnits="userSpaceOnUse"
                patternTransform={`rotate(${rot} ${cx} ${cy})`}
              >
                <rect width={24 * s} height={24 * s} fill={c1} opacity={0.85} />
                <rect x={24 * s} y={24 * s} width={24 * s} height={24 * s} fill={c1} opacity={0.85} />
                <rect x={24 * s} width={24 * s} height={24 * s} fill={c2} opacity={0.28} />
                <rect y={24 * s} width={24 * s} height={24 * s} fill={c2} opacity={0.28} />
              </pattern>
            )}

            {layer.type === 'halftone' && (
              <pattern
                id={`${lid}-pat-halftone`}
                width={20 * s}
                height={20 * s}
                patternUnits="userSpaceOnUse"
                patternTransform={`rotate(${rot} ${cx} ${cy})`}
              >
                <circle cx={6 * s} cy={6 * s} r={3.6 * s} fill={c1} opacity={0.82} />
                <circle cx={16 * s} cy={16 * s} r={2.2 * s} fill={c2} opacity={0.75} />
              </pattern>
            )}

            {layer.type === 'crosshatch' && (
              <pattern
                id={`${lid}-pat-crosshatch`}
                width={26 * s}
                height={26 * s}
                patternUnits="userSpaceOnUse"
                patternTransform={`rotate(${rot} ${cx} ${cy})`}
              >
                <line x1={0} y1={0} x2={26 * s} y2={26 * s} stroke={c1} strokeWidth={2.4 * s} opacity={0.75} />
                <line x1={26 * s} y1={0} x2={0} y2={26 * s} stroke={c2} strokeWidth={1.8 * s} opacity={0.65} />
              </pattern>
            )}

            {layer.type === 'gradient' && (
              <linearGradient
                id={`${lid}-pat-gradient`}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
                gradientTransform={`rotate(${rot} 0.5 0.5)`}
              >
                <stop offset="0%" stopColor={baseColor} stopOpacity="0" />
                <stop offset="48%" stopColor={c1} stopOpacity="0.65" />
                <stop offset="100%" stopColor={c2} stopOpacity="0.95" />
              </linearGradient>
            )}

            {layer.type === 'mesh-grad' && (
              <linearGradient
                id={`${lid}-pat-mesh-grad`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
                gradientTransform={`rotate(${rot} 0.5 0.5)`}
              >
                <stop offset="0%" stopColor={c1} stopOpacity="0.9" />
                <stop offset="50%" stopColor={baseColor} stopOpacity="0.15" />
                <stop offset="100%" stopColor={c2} stopOpacity="0.92" />
              </linearGradient>
            )}

            {layer.type === 'topography' && (
              <pattern
                id={`${lid}-pat-topography`}
                width={120 * s}
                height={120 * s}
                patternUnits="userSpaceOnUse"
                patternTransform={`rotate(${rot} ${cx} ${cy})`}
              >
                <path
                  d={`M ${10 * s} ${40 * s} Q ${45 * s} ${10 * s} ${90 * s} ${35 * s} T ${120 * s} ${75 * s}`}
                  fill="none"
                  stroke={c1}
                  strokeWidth={2.4 * s}
                  opacity={0.8}
                />
                <path
                  d={`M 0 ${68 * s} Q ${40 * s} ${38 * s} ${82 * s} ${62 * s} T ${120 * s} ${98 * s}`}
                  fill="none"
                  stroke={c2}
                  strokeWidth={2 * s}
                  opacity={0.7}
                />
                <ellipse
                  cx={58 * s}
                  cy={58 * s}
                  rx={32 * s}
                  ry={20 * s}
                  fill="none"
                  stroke={c1}
                  strokeWidth={2 * s}
                  opacity={0.75}
                />
                <ellipse
                  cx={58 * s}
                  cy={58 * s}
                  rx={16 * s}
                  ry={9 * s}
                  fill="none"
                  stroke={c2}
                  strokeWidth={1.8 * s}
                  opacity={0.85}
                />
              </pattern>
            )}

            {layer.type === 'glitch' && (
              <pattern
                id={`${lid}-pat-glitch`}
                width={140 * s}
                height={64 * s}
                patternUnits="userSpaceOnUse"
                patternTransform={`rotate(${rot} ${cx} ${cy})`}
              >
                <rect x={4 * s} y={6 * s} width={68 * s} height={6 * s} fill={c1} opacity={0.85} />
                <rect x={82 * s} y={6 * s} width={44 * s} height={6 * s} fill={c2} opacity={0.75} />
                <rect x={22 * s} y={20 * s} width={92 * s} height={5 * s} fill={c2} opacity={0.7} />
                <rect x={8 * s} y={34 * s} width={48 * s} height={7 * s} fill={c1} opacity={0.85} />
                <rect x={68 * s} y={34 * s} width={60 * s} height={7 * s} fill={c1} opacity={0.65} />
                <rect x={36 * s} y={49 * s} width={84 * s} height={5 * s} fill={c2} opacity={0.8} />
              </pattern>
            )}

            {layer.type === 'marble' && (
              <pattern
                id={`${lid}-pat-marble`}
                width={150 * s}
                height={150 * s}
                patternUnits="userSpaceOnUse"
                patternTransform={`rotate(${rot} ${cx} ${cy})`}
              >
                <path
                  d={`M 0 ${30 * s} C ${45 * s} ${5 * s}, ${85 * s} ${75 * s}, ${150 * s} ${25 * s} L ${150 * s} ${60 * s} C ${90 * s} ${105 * s}, ${45 * s} ${38 * s}, 0 ${68 * s} Z`}
                  fill={c1}
                  opacity={0.75}
                />
                <path
                  d={`M 0 ${95 * s} C ${55 * s} ${65 * s}, ${95 * s} ${135 * s}, ${150 * s} ${90 * s} L ${150 * s} ${118 * s} C ${95 * s} ${155 * s}, ${50 * s} ${95 * s}, 0 ${125 * s} Z`}
                  fill={c2}
                  opacity={0.65}
                />
              </pattern>
            )}

            {layer.type === 'argyle' && (
              <pattern
                id={`${lid}-pat-argyle`}
                width={64 * s}
                height={84 * s}
                patternUnits="userSpaceOnUse"
                patternTransform={`rotate(${rot} ${cx} ${cy})`}
              >
                <polygon
                  points={`${32 * s},0 ${64 * s},${42 * s} ${32 * s},${84 * s} 0,${42 * s}`}
                  fill={c1}
                  opacity={0.78}
                />
                <line x1={0} y1={0} x2={64 * s} y2={84 * s} stroke={c2} strokeWidth={2 * s} opacity={0.8} />
                <line x1={64 * s} y1={0} x2={0} y2={84 * s} stroke={c2} strokeWidth={2 * s} opacity={0.8} />
              </pattern>
            )}

            {layer.type === 'brush' && (
              <pattern
                id={`${lid}-pat-brush`}
                width={130 * s}
                height={90 * s}
                patternUnits="userSpaceOnUse"
                patternTransform={`rotate(${rot} ${cx} ${cy})`}
              >
                <path
                  d={`M ${8 * s} ${22 * s} Q ${54 * s} ${6 * s} ${116 * s} ${28 * s} L ${110 * s} ${40 * s} Q ${50 * s} ${20 * s} ${12 * s} ${34 * s} Z`}
                  fill={c1}
                  opacity={0.82}
                />
                <path
                  d={`M ${18 * s} ${58 * s} Q ${68 * s} ${44 * s} ${124 * s} ${64 * s} L ${118 * s} ${74 * s} Q ${65 * s} ${56 * s} ${22 * s} ${68 * s} Z`}
                  fill={c2}
                  opacity={0.72}
                />
              </pattern>
            )}

            {layer.type === 'pixel' && (
              <pattern
                id={`${lid}-pat-pixel`}
                width={48 * s}
                height={48 * s}
                patternUnits="userSpaceOnUse"
                patternTransform={`rotate(${rot} ${cx} ${cy})`}
              >
                <rect x={2 * s} y={2 * s} width={12 * s} height={12 * s} fill={c1} opacity={0.85} />
                <rect x={18 * s} y={14 * s} width={10 * s} height={10 * s} fill={c2} opacity={0.75} />
                <rect x={32 * s} y={4 * s} width={14 * s} height={14 * s} fill={c1} opacity={0.55} />
                <rect x={8 * s} y={30 * s} width={14 * s} height={14 * s} fill={c2} opacity={0.8} />
                <rect x={30 * s} y={28 * s} width={12 * s} height={12 * s} fill={c1} opacity={0.85} />
              </pattern>
            )}

            {layer.type === 'terrazzo' && (
              <pattern
                id={`${lid}-pat-terrazzo`}
                width={90 * s}
                height={90 * s}
                patternUnits="userSpaceOnUse"
                patternTransform={`rotate(${rot} ${cx} ${cy})`}
              >
                <polygon points={`${12 * s},${16 * s} ${30 * s},${10 * s} ${24 * s},${28 * s}`} fill={c1} opacity={0.85} />
                <polygon points={`${52 * s},${14 * s} ${74 * s},${20 * s} ${68 * s},${34 * s} ${48 * s},${26 * s}`} fill={c2} opacity={0.8} />
                <polygon points={`${20 * s},${54 * s} ${44 * s},${48 * s} ${38 * s},${70 * s}`} fill={c2} opacity={0.75} />
                <polygon points={`${62 * s},${56 * s} ${82 * s},${50 * s} ${78 * s},${78 * s} ${58 * s},${74 * s}`} fill={c1} opacity={0.82} />
                <circle cx={44 * s} cy={36 * s} r={4 * s} fill={c1} opacity={0.7} />
              </pattern>
            )}

            {layer.type === 'zigzag' && (
              <pattern
                id={`${lid}-pat-zigzag`}
                width={56 * s}
                height={40 * s}
                patternUnits="userSpaceOnUse"
                patternTransform={`rotate(${rot} ${cx} ${cy})`}
              >
                <polyline
                  points={`0,${16 * s} ${14 * s},${4 * s} ${28 * s},${16 * s} ${42 * s},${4 * s} ${56 * s},${16 * s}`}
                  fill="none"
                  stroke={c1}
                  strokeWidth={5 * s}
                  strokeLinejoin="miter"
                />
                <polyline
                  points={`0,${34 * s} ${14 * s},${22 * s} ${28 * s},${34 * s} ${42 * s},${22 * s} ${56 * s},${34 * s}`}
                  fill="none"
                  stroke={c2}
                  strokeWidth={4 * s}
                  strokeLinejoin="miter"
                />
              </pattern>
            )}

            {layer.type === 'custom' &&
              layer.customImageSrc &&
              layer.customRepeat !== 'cover' && (
                <pattern
                  id={`${lid}-pat-custom`}
                  width={200 * s}
                  height={200 * s}
                  patternUnits="userSpaceOnUse"
                  patternTransform={`rotate(${rot} ${cx} ${cy})`}
                >
                  <image
                    href={layer.customImageSrc}
                    x={0}
                    y={0}
                    width={200 * s}
                    height={200 * s}
                    preserveAspectRatio="xMidYMid slice"
                  />
                </pattern>
              )}
          </React.Fragment>
        );
      })}

      {/* Side Mesh Texture */}
      <pattern id={`${uid}-mesh-texture`} width={6} height={6} patternUnits="userSpaceOnUse">
        <circle cx={2} cy={2} r={0.9} fill="#000000" opacity={0.28} />
        <circle cx={5} cy={5} r={0.9} fill="#FFFFFF" opacity={0.12} />
      </pattern>

      {/* Subtle athletic garment fabric contour shadow */}
      <linearGradient id={`${uid}-garment-shade`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#000000" stopOpacity="0.16" />
        <stop offset="22%" stopColor="#FFFFFF" stopOpacity="0.06" />
        <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.08" />
        <stop offset="78%" stopColor="#FFFFFF" stopOpacity="0.04" />
        <stop offset="100%" stopColor="#000000" stopOpacity="0.18" />
      </linearGradient>
    </>
  );
};

interface JerseyPatternStackProps {
  uid: string;
  patterns: PatternLayer[];
  surface: 'jersey' | 'shorts';
  viewWidth?: number;
  viewHeight?: number;
}

export const JerseyPatternStack: React.FC<JerseyPatternStackProps> = ({
  uid,
  patterns,
  surface,
  viewWidth = 500,
  viewHeight = 620,
}) => {
  const cx = viewWidth / 2;
  const cy = viewHeight / 2;

  return (
    <>
      {patterns.map((layer) => {
        if (!layer.visible || layer.type === 'solid') return null;
        if (layer.target !== 'both' && layer.target !== surface) return null;

        const s = layer.scale;
        const rot = layer.rotation;
        const lid = `${uid}-${layer.id}`;
        const style: React.CSSProperties = {
          mixBlendMode: layer.blendMode,
        };

        if (layer.type === 'diagonal') {
          const bandW = 84 * s;
          const accentW = 14 * s;
          return (
            <g
              key={layer.id}
              opacity={layer.opacity}
              style={style}
              transform={`rotate(${rot} ${cx} ${cy})`}
            >
              <polygon
                points={`${110 - bandW / 2},${viewHeight + 20} ${390 - bandW / 2},-20 ${390 + bandW / 2},-20 ${110 + bandW / 2},${viewHeight + 20}`}
                fill={layer.primaryColor}
              />
              <polygon
                points={`${110 + bandW / 2 + 6},${viewHeight + 20} ${390 + bandW / 2 + 6},-20 ${390 + bandW / 2 + 6 + accentW},-20 ${110 + bandW / 2 + 6 + accentW},${viewHeight + 20}`}
                fill={layer.secondaryColor}
              />
            </g>
          );
        }

        if (layer.type === 'half') {
          return (
            <g
              key={layer.id}
              opacity={layer.opacity}
              style={style}
              transform={`rotate(${rot} ${cx} ${cy})`}
            >
              <rect x={cx} y={-40} width={viewWidth} height={viewHeight + 80} fill={layer.primaryColor} />
              <rect x={cx - 4} y={-40} width={8 * s} height={viewHeight + 80} fill={layer.secondaryColor} />
            </g>
          );
        }

        if (layer.type === 'chevron') {
          const step = 62 * s;
          const rows = [0, 1, 2, 3, 4, 5];
          const startY = surface === 'shorts' ? 20 : 140;
          return (
            <g
              key={layer.id}
              opacity={layer.opacity}
              style={style}
              transform={`rotate(${rot} ${cx} ${cy})`}
            >
              {rows.map((idx) => {
                const topY = startY + idx * step;
                const midY = topY + 66 * s;
                const thick = 28 * s;
                return (
                  <path
                    key={idx}
                    d={`M 40 ${topY} L ${cx} ${midY} L ${viewWidth - 40} ${topY} L ${viewWidth - 40} ${topY + thick} L ${cx} ${midY + thick} L 40 ${topY + thick} Z`}
                    fill={idx % 2 === 0 ? layer.primaryColor : layer.secondaryColor}
                  />
                );
              })}
            </g>
          );
        }

        if (layer.type === 'radial') {
          const rays = 12;
          const originY = surface === 'shorts' ? 140 : 255;
          const radius = 440 * s;
          return (
            <g
              key={layer.id}
              opacity={layer.opacity}
              style={style}
              transform={`rotate(${rot} ${cx} ${originY})`}
            >
              {Array.from({ length: rays }).map((_, i) => {
                const a1 = ((i * 360) / rays) * (Math.PI / 180);
                const a2 = (((i + 0.45) * 360) / rays) * (Math.PI / 180);
                const x1 = cx + Math.cos(a1) * radius;
                const y1 = originY + Math.sin(a1) * radius;
                const x2 = cx + Math.cos(a2) * radius;
                const y2 = originY + Math.sin(a2) * radius;
                return (
                  <polygon
                    key={i}
                    points={`${cx},${originY} ${x1},${y1} ${x2},${y2}`}
                    fill={i % 2 === 0 ? layer.primaryColor : layer.secondaryColor}
                  />
                );
              })}
            </g>
          );
        }

        if (layer.type === 'sunburst') {
          const rays = 18;
          const originY = surface === 'shorts' ? 120 : 210;
          const radius = 500 * s;
          return (
            <g
              key={layer.id}
              opacity={layer.opacity}
              style={style}
              transform={`rotate(${rot} ${cx} ${originY})`}
            >
              {Array.from({ length: rays }).map((_, i) => {
                const angle = ((i * 360) / rays) * (Math.PI / 180);
                const x2 = cx + Math.cos(angle) * radius;
                const y2 = originY + Math.sin(angle) * radius;
                return (
                  <line
                    key={i}
                    x1={cx}
                    y1={originY}
                    x2={x2}
                    y2={y2}
                    stroke={i % 2 === 0 ? layer.primaryColor : layer.secondaryColor}
                    strokeWidth={3.2 * s}
                  />
                );
              })}
            </g>
          );
        }

        if (layer.type === 'sash-cross') {
          const w = 54 * s;
          return (
            <g
              key={layer.id}
              opacity={layer.opacity}
              style={style}
              transform={`rotate(${rot} ${cx} ${cy})`}
            >
              <polygon
                points={`${100 - w / 2},${viewHeight + 20} ${400 - w / 2},-20 ${400 + w / 2},-20 ${100 + w / 2},${viewHeight + 20}`}
                fill={layer.primaryColor}
              />
              <polygon
                points={`${400 - w / 2},${viewHeight + 20} ${100 - w / 2},-20 ${100 + w / 2},-20 ${400 + w / 2},${viewHeight + 20}`}
                fill={layer.secondaryColor}
                opacity={0.85}
              />
            </g>
          );
        }

        if (layer.type === 'split-arch') {
          const offset = 84 * s;
          return (
            <g
              key={layer.id}
              opacity={layer.opacity}
              style={style}
              transform={`rotate(${rot} ${cx} ${cy})`}
            >
              <path
                d={`M 0 0 L ${cx - offset} 0 Q ${cx - offset + 90} ${cy} ${cx - offset - 20} ${viewHeight} L 0 ${viewHeight} Z`}
                fill={layer.primaryColor}
              />
              <path
                d={`M ${viewWidth} 0 L ${cx + offset} 0 Q ${cx + offset - 90} ${cy} ${cx + offset + 20} ${viewHeight} L ${viewWidth} ${viewHeight} Z`}
                fill={layer.secondaryColor}
              />
            </g>
          );
        }

        if (layer.type === 'custom') {
          if (!layer.customImageSrc) return null;
          if (layer.customRepeat === 'cover') {
            return (
              <g
                key={layer.id}
                opacity={layer.opacity}
                style={style}
                transform={`translate(${cx} ${cy}) rotate(${rot}) scale(${s})`}
                data-pattern-type="custom"
                data-pattern-repeat="cover"
              >
                <image
                  href={layer.customImageSrc}
                  x={-viewWidth / 2}
                  y={-viewHeight / 2}
                  width={viewWidth}
                  height={viewHeight}
                  preserveAspectRatio="xMidYMid slice"
                />
              </g>
            );
          }
          return (
            <rect
              key={layer.id}
              x={0}
              y={0}
              width={viewWidth}
              height={viewHeight}
              fill={`url(#${lid}-pat-custom)`}
              opacity={layer.opacity}
              style={style}
              data-pattern-type="custom"
              data-pattern-repeat="tile"
            />
          );
        }

        const fillRef = `url(#${lid}-pat-${layer.type})`;
        return (
          <rect
            key={layer.id}
            x={0}
            y={0}
            width={viewWidth}
            height={viewHeight}
            fill={fillRef}
            opacity={layer.opacity}
            style={style}
          />
        );
      })}
    </>
  );
};
