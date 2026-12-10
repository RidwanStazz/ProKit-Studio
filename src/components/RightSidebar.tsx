import React from 'react';
import {
  AlignCenterHorizontal,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Layers,
  RotateCcw,
  Trash2,
  Type,
} from 'lucide-react';
import { LOGO_SLOT_LABELS } from '../data/presets';
import {
  type AppLanguage,
  EN_LOGO_SLOT_LABELS,
  UI_STRINGS,
} from '../i18n/translations';
import { CANVAS_CENTER_X } from '../svg/jerseyGeometry';
import type { KitDesign, LogoLayer, SelectedElement } from '../types/kit';
import { ColorInputRow } from './ColorInputRow';

interface RightSidebarProps {
  lang: AppLanguage;
  design: KitDesign;
  selected: SelectedElement;
  onSelect: (sel: SelectedElement) => void;
  onUpdateLogo: (id: string, patch: Partial<LogoLayer>) => void;
  onDeleteLogo: (id: string) => void;
  onUpdateTypography: (patch: Partial<KitDesign['typography']>) => void;
  onUpdateShorts?: (patch: Partial<KitDesign['shorts']>) => void;
  onOpenTypographyTab?: () => void;
}

export const RightSidebar: React.FC<RightSidebarProps> = ({
  lang,
  design,
  selected,
  onSelect,
  onUpdateLogo,
  onDeleteLogo,
  onUpdateTypography,
  onUpdateShorts,
  onOpenTypographyTab,
}) => {
  const t = UI_STRINGS[lang];
  const selectedLogo =
    selected?.kind === 'logo'
      ? design.logos.find((l) => l.id === selected.id) ?? null
      : null;

  const deleteVerb = lang === 'en' ? 'Delete' : 'Hapus';
  const hideVerb = lang === 'en' ? 'Hide' : 'Sembunyikan';
  const showVerb = lang === 'en' ? 'Show' : 'Tampilkan';

  return (
    <aside className="w-full lg:w-72 shrink-0 bg-[#111827] lg:border-l border-white/[0.08] flex flex-col h-full overflow-y-auto lg:overflow-hidden">
      {/* Top Section: Contextual Inspector */}
      <div className="p-3.5 sm:p-4 border-b border-white/[0.08] lg:overflow-y-auto lg:max-h-[58%]">
        <h2 className="text-xs font-semibold text-slate-300 tracking-wide mb-3">
          {t.inspectorHeading}
        </h2>

        {!selected && (
          <div className="space-y-3">
            <div className="p-3 rounded-lg bg-slate-900/70 border border-white/[0.07] space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-slate-200 truncate">
                  {t.manualNameNumberHeading}
                </p>
                {onOpenTypographyTab && (
                  <button
                    type="button"
                    onClick={onOpenTypographyTab}
                    className="text-[11px] text-blue-400 hover:text-blue-300 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                  >
                    {t.fontRosterLink}
                  </button>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label htmlFor="quick-player-name" className="text-[11px] text-slate-400">
                    {t.backNameLabel}
                  </label>
                  <input
                    type="checkbox"
                    aria-label={t.showBackNameAria}
                    checked={design.typography.showPlayerName}
                    onChange={(e) =>
                      onUpdateTypography({ showPlayerName: e.target.checked })
                    }
                    className="w-3.5 h-3.5 accent-blue-600"
                  />
                </div>
                <input
                  id="quick-player-name"
                  type="text"
                  maxLength={24}
                  value={design.typography.playerName}
                  onChange={(e) =>
                    onUpdateTypography({
                      playerName: e.target.value,
                      showPlayerName: true,
                    })
                  }
                  placeholder={t.backNamePlaceholder}
                  className={`w-full px-2.5 py-1.5 text-xs bg-slate-950 border border-white/10 rounded-md text-white focus:outline-none focus:border-blue-500 ${
                    design.typography.uppercaseName !== false ? 'uppercase' : ''
                  }`}
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label htmlFor="quick-back-num" className="text-[11px] text-slate-400">
                      {t.backNumberLabel}
                    </label>
                    <input
                      type="checkbox"
                      aria-label={t.showBackNumberAria}
                      checked={design.typography.showBackNumber}
                      onChange={(e) =>
                        onUpdateTypography({ showBackNumber: e.target.checked })
                      }
                      className="w-3.5 h-3.5 accent-blue-600"
                    />
                  </div>
                  <input
                    id="quick-back-num"
                    type="text"
                    maxLength={4}
                    value={design.typography.backNumber}
                    onChange={(e) =>
                      onUpdateTypography({
                        backNumber: e.target.value,
                        showBackNumber: true,
                      })
                    }
                    placeholder="10"
                    className="w-full px-2.5 py-1.5 text-xs font-mono-tech bg-slate-950 border border-white/10 rounded-md text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label htmlFor="quick-front-num" className="text-[11px] text-slate-400">
                      {t.frontNumberLabel}
                    </label>
                    <input
                      type="checkbox"
                      aria-label={t.showFrontNumberAria}
                      checked={design.typography.showFrontNumber}
                      onChange={(e) =>
                        onUpdateTypography({ showFrontNumber: e.target.checked })
                      }
                      className="w-3.5 h-3.5 accent-blue-600"
                    />
                  </div>
                  <input
                    id="quick-front-num"
                    type="text"
                    maxLength={4}
                    value={design.typography.frontNumber}
                    onChange={(e) =>
                      onUpdateTypography({
                        frontNumber: e.target.value,
                        showFrontNumber: true,
                      })
                    }
                    placeholder="10"
                    className="w-full px-2.5 py-1.5 text-xs font-mono-tech bg-slate-950 border border-white/10 rounded-md text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              {design.shorts.enabled && (
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label htmlFor="quick-shorts-num" className="text-[11px] text-slate-400">
                      {t.shortsNumberShortLabel}
                    </label>
                    {onUpdateShorts && (
                      <input
                        type="checkbox"
                        aria-label={t.showShortsNumberAria}
                        checked={design.shorts.showNumber}
                        onChange={(e) =>
                          onUpdateShorts({ showNumber: e.target.checked })
                        }
                        className="w-3.5 h-3.5 accent-blue-600"
                      />
                    )}
                  </div>
                  <input
                    id="quick-shorts-num"
                    type="text"
                    maxLength={4}
                    value={design.typography.shortsNumber}
                    onChange={(e) => {
                      onUpdateTypography({ shortsNumber: e.target.value });
                      if (onUpdateShorts && !design.shorts.showNumber) {
                        onUpdateShorts({ showNumber: true });
                      }
                    }}
                    placeholder="10"
                    className="w-full px-2.5 py-1.5 text-xs font-mono-tech bg-slate-950 border border-white/10 rounded-md text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              )}
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed px-1">
              {t.inspectorClickHint}
            </p>
          </div>
        )}

        {selectedLogo && (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/[0.06]">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-white truncate">{selectedLogo.name}</p>
                <p className="text-[11px] text-slate-400">
                  {lang === 'en'
                    ? EN_LOGO_SLOT_LABELS[selectedLogo.slot]
                    : LOGO_SLOT_LABELS[selectedLogo.slot]}{' '}
                  · {selectedLogo.view === 'front' ? t.frontSideWord : t.backSideWord}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onDeleteLogo(selectedLogo.id)}
                aria-label={`${deleteVerb} ${selectedLogo.name}`}
                className="p-1.5 rounded-md text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {/* Position X & Y */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">{t.posXLabel}</label>
                <input
                  type="number"
                  value={Math.round(selectedLogo.x)}
                  min={40}
                  max={460}
                  onChange={(e) =>
                    onUpdateLogo(selectedLogo.id, { x: Number(e.target.value) || 250 })
                  }
                  className="w-full px-2.5 py-1.5 text-xs font-mono-tech bg-slate-900 border border-white/10 rounded-md text-slate-100 focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">{t.posYLabel}</label>
                <input
                  type="number"
                  value={Math.round(selectedLogo.y)}
                  min={70}
                  max={550}
                  onChange={(e) =>
                    onUpdateLogo(selectedLogo.id, { y: Number(e.target.value) || 250 })
                  }
                  className="w-full px-2.5 py-1.5 text-xs font-mono-tech bg-slate-900 border border-white/10 rounded-md text-slate-100 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Scale */}
            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-slate-400">{t.scaleLabel}</span>
                <span className="font-mono-tech text-slate-200">
                  {Math.round(selectedLogo.scale * 100)}%
                </span>
              </div>
              <input
                type="range"
                min={0.25}
                max={2.4}
                step={0.05}
                value={selectedLogo.scale}
                onChange={(e) =>
                  onUpdateLogo(selectedLogo.id, { scale: Number(e.target.value) })
                }
                className="w-full accent-blue-500 cursor-pointer"
              />
            </div>

            {/* Rotation */}
            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-slate-400">{t.rotationLabel}</span>
                <span className="font-mono-tech text-slate-200">{selectedLogo.rotation}°</span>
              </div>
              <input
                type="range"
                min={-180}
                max={180}
                step={1}
                value={selectedLogo.rotation}
                onChange={(e) =>
                  onUpdateLogo(selectedLogo.id, { rotation: Number(e.target.value) })
                }
                className="w-full accent-blue-500 cursor-pointer"
              />
            </div>

            {/* Opacity */}
            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-slate-400">{t.opacityLabel}</span>
                <span className="font-mono-tech text-slate-200">
                  {Math.round(selectedLogo.opacity * 100)}%
                </span>
              </div>
              <input
                type="range"
                min={0.1}
                max={1}
                step={0.05}
                value={selectedLogo.opacity}
                onChange={(e) =>
                  onUpdateLogo(selectedLogo.id, { opacity: Number(e.target.value) })
                }
                className="w-full accent-blue-500 cursor-pointer"
              />
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => onUpdateLogo(selectedLogo.id, { x: CANVAS_CENTER_X })}
                className="flex-1 flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 transition-colors"
              >
                <AlignCenterHorizontal className="w-3.5 h-3.5" />
                <span>{t.centerBtn}</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  onUpdateLogo(selectedLogo.id, { rotation: 0, opacity: 1 })
                }
                className="flex-1 flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.resetBtn}</span>
              </button>
            </div>
          </div>
        )}

        {selected && selected.kind !== 'logo' && (
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-2 pb-2 border-b border-white/[0.06]">
              <div>
                <p className="text-xs font-semibold text-white">
                  {selected.kind === 'back-name'
                    ? t.selectedBackName
                    : selected.kind === 'back-number'
                      ? t.selectedBackNumber
                      : t.selectedFrontNumber}
                </p>
                <p className="text-[11px] text-slate-400">
                  {selected.kind === 'front-number' ? t.viewFront : t.viewBack}
                </p>
              </div>
              {onOpenTypographyTab && (
                <button
                  type="button"
                  onClick={onOpenTypographyTab}
                  className="text-[11px] text-blue-400 hover:text-blue-300 transition-colors cursor-pointer shrink-0"
                >
                  {t.fontRosterLink}
                </button>
              )}
            </div>

            {selected.kind === 'back-name' && (
              <div className="space-y-2.5">
                <div>
                  <label htmlFor="inspector-back-name" className="block text-[11px] text-slate-300 mb-1">
                    {t.manualBackNameLabel}
                  </label>
                  <input
                    id="inspector-back-name"
                    type="text"
                    maxLength={24}
                    value={design.typography.playerName}
                    onChange={(e) =>
                      onUpdateTypography({
                        playerName: e.target.value,
                        showPlayerName: true,
                      })
                    }
                    placeholder={t.backNamePlaceholder}
                    className={`w-full px-2.5 py-1.5 text-xs bg-slate-900 border border-white/10 rounded-md text-white focus:outline-none focus:border-blue-500 ${
                      design.typography.uppercaseName !== false ? 'uppercase' : ''
                    }`}
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <label className="flex items-center justify-between px-2 py-1.5 rounded-md bg-slate-900/70 border border-white/[0.06] cursor-pointer">
                    <span className="text-[11px] text-slate-300">{t.archShortLabel}</span>
                    <input
                      type="checkbox"
                      checked={design.typography.archedName}
                      onChange={(e) =>
                        onUpdateTypography({ archedName: e.target.checked })
                      }
                      className="w-3.5 h-3.5 accent-blue-600"
                    />
                  </label>
                  <label className="flex items-center justify-between px-2 py-1.5 rounded-md bg-slate-900/70 border border-white/[0.06] cursor-pointer">
                    <span className="text-[11px] text-slate-300">{t.capsShortLabel}</span>
                    <input
                      type="checkbox"
                      checked={design.typography.uppercaseName !== false}
                      onChange={(e) =>
                        onUpdateTypography({ uppercaseName: e.target.checked })
                      }
                      className="w-3.5 h-3.5 accent-blue-600"
                    />
                  </label>
                </div>
              </div>
            )}

            {selected.kind === 'back-number' && (
              <div className="space-y-2">
                <div>
                  <label htmlFor="inspector-back-number" className="block text-[11px] text-slate-300 mb-1">
                    {t.manualBackNumberLabel}
                  </label>
                  <input
                    id="inspector-back-number"
                    type="text"
                    maxLength={4}
                    value={design.typography.backNumber}
                    onChange={(e) =>
                      onUpdateTypography({
                        backNumber: e.target.value,
                        showBackNumber: true,
                      })
                    }
                    placeholder="10"
                    className="w-full px-2.5 py-1.5 text-xs font-mono-tech bg-slate-900 border border-white/10 rounded-md text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateTypography({
                      frontNumber: design.typography.backNumber,
                      shortsNumber: design.typography.backNumber,
                    })
                  }
                  className="w-full px-2.5 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-[11px] text-slate-200 transition-colors cursor-pointer"
                >
                  {t.syncShortBtn}
                </button>
              </div>
            )}

            {selected.kind === 'front-number' && (
              <div className="space-y-2">
                <div>
                  <label htmlFor="inspector-front-number" className="block text-[11px] text-slate-300 mb-1">
                    {t.manualFrontNumberLabel}
                  </label>
                  <input
                    id="inspector-front-number"
                    type="text"
                    maxLength={4}
                    value={design.typography.frontNumber}
                    onChange={(e) =>
                      onUpdateTypography({
                        frontNumber: e.target.value,
                        showFrontNumber: true,
                      })
                    }
                    placeholder="10"
                    className="w-full px-2.5 py-1.5 text-xs font-mono-tech bg-slate-900 border border-white/10 rounded-md text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">{t.posXLabel}</label>
                    <input
                      type="number"
                      value={Math.round(design.typography.frontNumberX)}
                      onChange={(e) =>
                        onUpdateTypography({ frontNumberX: Number(e.target.value) || 250 })
                      }
                      className="w-full px-2.5 py-1.5 text-xs font-mono-tech bg-slate-900 border border-white/10 rounded-md text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">{t.posYLabel}</label>
                    <input
                      type="number"
                      value={Math.round(design.typography.frontNumberY)}
                      onChange={(e) =>
                        onUpdateTypography({ frontNumberY: Number(e.target.value) || 350 })
                      }
                      className="w-full px-2.5 py-1.5 text-xs font-mono-tech bg-slate-900 border border-white/10 rounded-md text-slate-100"
                    />
                  </div>
                </div>
              </div>
            )}

            {selected.kind === 'back-name' && (
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-400">{t.verticalPosYLabel}</span>
                  <span className="font-mono-tech text-slate-200">
                    {Math.round(design.typography.backNameY)}
                  </span>
                </div>
                <input
                  type="range"
                  min={120}
                  max={240}
                  value={design.typography.backNameY}
                  onChange={(e) => onUpdateTypography({ backNameY: Number(e.target.value) })}
                  className="w-full accent-blue-500"
                />
              </div>
            )}

            {selected.kind === 'back-number' && (
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-400">{t.verticalPosYLabel}</span>
                  <span className="font-mono-tech text-slate-200">
                    {Math.round(design.typography.backNumberY)}
                  </span>
                </div>
                <input
                  type="range"
                  min={220}
                  max={430}
                  value={design.typography.backNumberY}
                  onChange={(e) => onUpdateTypography({ backNumberY: Number(e.target.value) })}
                  className="w-full accent-blue-500"
                />
              </div>
            )}

            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-slate-400">{t.textScaleLabel}</span>
                <span className="font-mono-tech text-slate-200">
                  {Math.round(
                    (selected.kind === 'back-name'
                      ? design.typography.backNameScale
                      : selected.kind === 'back-number'
                        ? design.typography.backNumberScale
                        : design.typography.frontNumberScale) * 100
                  )}
                  %
                </span>
              </div>
              <input
                type="range"
                min={0.5}
                max={1.5}
                step={0.05}
                value={
                  selected.kind === 'back-name'
                    ? design.typography.backNameScale
                    : selected.kind === 'back-number'
                      ? design.typography.backNumberScale
                      : design.typography.frontNumberScale
                }
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (selected.kind === 'back-name') onUpdateTypography({ backNameScale: val });
                  else if (selected.kind === 'back-number') onUpdateTypography({ backNumberScale: val });
                  else onUpdateTypography({ frontNumberScale: val });
                }}
                className="w-full accent-blue-500"
              />
            </div>

            <ColorInputRow
              lang={lang}
              label={t.textColorLabel}
              value={design.typography.fillColor}
              onChange={(hex) => onUpdateTypography({ fillColor: hex })}
            />
            <ColorInputRow
              lang={lang}
              label={t.strokeColorLabel}
              value={design.typography.strokeColor}
              onChange={(hex) => onUpdateTypography({ strokeColor: hex })}
            />
          </div>
        )}
      </div>

      {/* Bottom Section: Layer List */}
      <div className="flex-1 flex flex-col min-h-0 p-4 overflow-y-auto">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-slate-400" />
            <h2 className="text-xs font-semibold text-slate-300 tracking-wide">
              {t.layersHeading}
            </h2>
          </div>
          <span className="text-[11px] font-mono-tech text-slate-500">
            {t.itemsCount(design.logos.length + 3)}
          </span>
        </div>

        <div className="space-y-1.5">
          {design.logos.map((logo) => {
            const active = selected?.kind === 'logo' && selected.id === logo.id;
            return (
              <div
                key={logo.id}
                className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg border transition-colors ${
                  active
                    ? 'bg-blue-600/15 border-blue-500/50 text-white'
                    : 'bg-slate-900/50 border-white/[0.06] text-slate-300 hover:border-white/15'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelect({ kind: 'logo', id: logo.id })}
                  className="flex items-center gap-2 min-w-0 flex-1 text-left"
                >
                  <ImageIcon className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium truncate">{logo.name}</p>
                    <p className="text-[10px] text-slate-400">
                      {logo.view === 'front' ? t.frontSideWord : t.backSideWord}
                    </p>
                  </div>
                </button>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    aria-label={logo.visible ? `${hideVerb} ${logo.name}` : `${showVerb} ${logo.name}`}
                    onClick={() => onUpdateLogo(logo.id, { visible: !logo.visible })}
                    className="p-1 rounded text-slate-400 hover:text-white"
                  >
                    {logo.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    aria-label={`${deleteVerb} ${logo.name}`}
                    onClick={() => onDeleteLogo(logo.id)}
                    className="p-1 rounded text-slate-400 hover:text-red-400"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}

          {/* Typography Layers */}
          <div
            className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg border transition-colors ${
              selected?.kind === 'back-name'
                ? 'bg-blue-600/15 border-blue-500/50 text-white'
                : 'bg-slate-900/50 border-white/[0.06] text-slate-300 hover:border-white/15'
            }`}
          >
            <button
              type="button"
              onClick={() => onSelect({ kind: 'back-name' })}
              className="flex items-center gap-2 min-w-0 flex-1 text-left"
            >
              <Type className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-medium truncate">
                  {t.layerNamePrefix}: {design.typography.playerName || t.emptyNameTag}
                </p>
                <p className="text-[10px] text-slate-400">{t.backSideWord}</p>
              </div>
            </button>
            <button
              type="button"
              aria-label={
                design.typography.showPlayerName
                  ? `${hideVerb} ${t.selectedBackName}`
                  : `${showVerb} ${t.selectedBackName}`
              }
              onClick={() =>
                onUpdateTypography({ showPlayerName: !design.typography.showPlayerName })
              }
              className="p-1 rounded text-slate-400 hover:text-white shrink-0"
            >
              {design.typography.showPlayerName ? (
                <Eye className="w-3.5 h-3.5" />
              ) : (
                <EyeOff className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          <div
            className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg border transition-colors ${
              selected?.kind === 'back-number'
                ? 'bg-blue-600/15 border-blue-500/50 text-white'
                : 'bg-slate-900/50 border-white/[0.06] text-slate-300 hover:border-white/15'
            }`}
          >
            <button
              type="button"
              onClick={() => onSelect({ kind: 'back-number' })}
              className="flex items-center gap-2 min-w-0 flex-1 text-left"
            >
              <Type className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-medium truncate">
                  {t.layerBackNumberPrefix}: {design.typography.backNumber || '-'}
                </p>
                <p className="text-[10px] text-slate-400">{t.backSideWord}</p>
              </div>
            </button>
            <button
              type="button"
              aria-label={
                design.typography.showBackNumber
                  ? `${hideVerb} ${t.selectedBackNumber}`
                  : `${showVerb} ${t.selectedBackNumber}`
              }
              onClick={() =>
                onUpdateTypography({ showBackNumber: !design.typography.showBackNumber })
              }
              className="p-1 rounded text-slate-400 hover:text-white shrink-0"
            >
              {design.typography.showBackNumber ? (
                <Eye className="w-3.5 h-3.5" />
              ) : (
                <EyeOff className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          <div
            className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg border transition-colors ${
              selected?.kind === 'front-number'
                ? 'bg-blue-600/15 border-blue-500/50 text-white'
                : 'bg-slate-900/50 border-white/[0.06] text-slate-300 hover:border-white/15'
            }`}
          >
            <button
              type="button"
              onClick={() => onSelect({ kind: 'front-number' })}
              className="flex items-center gap-2 min-w-0 flex-1 text-left"
            >
              <Type className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-medium truncate">
                  {t.layerFrontNumberPrefix}: {design.typography.frontNumber || '-'}
                </p>
                <p className="text-[10px] text-slate-400">{t.frontSideWord}</p>
              </div>
            </button>
            <button
              type="button"
              aria-label={
                design.typography.showFrontNumber
                  ? `${hideVerb} ${t.selectedFrontNumber}`
                  : `${showVerb} ${t.selectedFrontNumber}`
              }
              onClick={() =>
                onUpdateTypography({ showFrontNumber: !design.typography.showFrontNumber })
              }
              className="p-1 rounded text-slate-400 hover:text-white shrink-0"
            >
              {design.typography.showFrontNumber ? (
                <Eye className="w-3.5 h-3.5" />
              ) : (
                <EyeOff className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};
