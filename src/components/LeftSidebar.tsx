import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Eye,
  EyeOff,
  FileText,
  ImagePlus,
  Palette,
  Plus,
  Scissors,
  Sparkles,
  Trash2,
  Type,
  Upload,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  BLEND_MODE_OPTIONS,
  COLLAR_OPTIONS,
  CUT_OPTIONS,
  FABRIC_MATERIALS,
  FONT_OPTIONS,
  LOGO_SLOT_LABELS,
  PATTERN_OPTIONS,
  PATTERN_TARGET_OPTIONS,
  PLACEMENT_PRESETS,
  PRINT_METHODS,
  SAMPLE_LOGOS,
  SHORTS_CUT_OPTIONS,
  SPORT_OPTIONS,
} from '../data/presets';
import {
  type AppLanguage,
  EN_BLEND_LABELS,
  EN_COLLAR_LABELS,
  EN_CUT_TEXT,
  EN_FONT_TEXT,
  EN_LOGO_SLOT_LABELS,
  EN_PATTERN_LABELS,
  EN_PLACEMENT_LABELS,
  EN_PRINT_METHODS,
  EN_SHORTS_CUT_TEXT,
  EN_SPORT_TEXT,
  EN_TARGET_LABELS,
  getPatternTargetShortLabel,
  UI_STRINGS,
} from '../i18n/translations';
import { getCollarPaths } from '../svg/jerseyGeometry';
import type {
  CollarType,
  CustomPatternRepeat,
  JerseySize,
  KitDesign,
  LogoLayer,
  LogoSlotType,
  PatternBlendMode,
  PatternLayer,
  PatternTarget,
  PatternType,
  SelectedElement,
  StudioTab,
} from '../types/kit';
import {
  addPatternLayer,
  clampPatternOpacity,
  createCustomPatternLayer,
  createPatternLayer,
  getPatternDisplayName,
  MAX_PATTERN_LAYERS,
  movePatternLayer,
  removePatternLayer,
} from '../utils/patternStack';
import {
  addRosterPlayer,
  applyRosterPlayerToTypography,
  JERSEY_SIZES,
  removeRosterPlayer,
  updateRosterPlayer,
} from '../utils/roster';
import { ColorInputRow } from './ColorInputRow';

export type TypographyFocusTarget =
  | 'back-name'
  | 'back-number'
  | 'front-number'
  | 'shorts-number';

interface LeftSidebarProps {
  lang: AppLanguage;
  activeTab: StudioTab;
  onChangeTab: (tab: StudioTab) => void;
  design: KitDesign;
  onUpdateDesign: (updater: (prev: KitDesign) => KitDesign) => void;
  selected: SelectedElement;
  onSelect: (sel: SelectedElement) => void;
  focusTextSignal?: { target: TypographyFocusTarget; nonce: number } | null;
}

const RAIL_ICONS: Record<StudioTab, React.FC<{ className?: string }>> = {
  sport: Scissors,
  pattern: Sparkles,
  colors: Palette,
  logos: ImagePlus,
  typography: Type,
  fabric: FileText,
};

const RAIL_ORDER: StudioTab[] = [
  'sport',
  'pattern',
  'colors',
  'logos',
  'typography',
  'fabric',
];

export const LeftSidebar: React.FC<LeftSidebarProps> = ({
  lang,
  activeTab,
  onChangeTab,
  design,
  onUpdateDesign,
  selected,
  onSelect,
  focusTextSignal,
}) => {
  const t = UI_STRINGS[lang];
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const patternFileInputRef = useRef<HTMLInputElement | null>(null);
  const backNameInputRef = useRef<HTMLInputElement | null>(null);
  const backNumInputRef = useRef<HTMLInputElement | null>(null);
  const frontNumInputRef = useRef<HTMLInputElement | null>(null);
  const shortsNumInputRef = useRef<HTMLInputElement | null>(null);

  const [uploadSlot, setUploadSlot] = useState<LogoSlotType>('sponsor-front');
  const [patternUploadMode, setPatternUploadMode] = useState<'replace' | 'new'>('replace');
  const [activePatternId, setActivePatternId] = useState<string>(
    design.patterns[0]?.id ?? ''
  );

  useEffect(() => {
    if (!focusTextSignal || activeTab !== 'typography') return;
    const refMap: Record<TypographyFocusTarget, React.RefObject<HTMLInputElement | null>> = {
      'back-name': backNameInputRef,
      'back-number': backNumInputRef,
      'front-number': frontNumInputRef,
      'shorts-number': shortsNumInputRef,
    };
    const targetInput = refMap[focusTextSignal.target]?.current;
    if (targetInput) {
      targetInput.focus();
      targetInput.select();
    }
  }, [focusTextSignal, activeTab]);

  useEffect(() => {
    if (!design.patterns.some((p) => p.id === activePatternId)) {
      setActivePatternId(design.patterns[0]?.id ?? '');
    }
  }, [design.patterns, activePatternId]);

  const activePattern: PatternLayer | undefined =
    design.patterns.find((p) => p.id === activePatternId) ?? design.patterns[0];

  const updateActivePattern = (patch: Partial<PatternLayer>) => {
    if (!activePattern) return;
    onUpdateDesign((prev) => ({
      ...prev,
      patterns: prev.patterns.map((p) =>
        p.id === activePattern.id ? { ...p, ...patch } : p
      ),
    }));
  };

  const handleAddPatternLayer = () => {
    if (design.patterns.length >= MAX_PATTERN_LAYERS) return;
    const nextLayer = createPatternLayer(
      'halftone',
      design.colors.pattern2,
      design.colors.collar,
      {
        opacity: 0.4,
        blendMode: 'overlay',
        target: 'both',
      }
    );
    onUpdateDesign((prev) => ({
      ...prev,
      patterns: addPatternLayer(prev.patterns, nextLayer),
    }));
    setActivePatternId(nextLayer.id);
  };

  const handleTriggerPatternUpload = (mode: 'replace' | 'new') => {
    setPatternUploadMode(mode);
    patternFileInputRef.current?.click();
  };

  const handlePatternFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const cleanName = file.name.replace(/\.[^/.]+$/, '').trim() || t.customLayerNameFallback;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;

      if (patternUploadMode === 'new' && design.patterns.length < MAX_PATTERN_LAYERS) {
        const nextLayer = createCustomPatternLayer(
          result,
          cleanName,
          design.colors.pattern1,
          design.colors.pattern2,
          {
            opacity: 0.75,
            blendMode: 'normal',
            target: 'both',
            customRepeat: 'tile',
          }
        );
        onUpdateDesign((prev) => ({
          ...prev,
          patterns: addPatternLayer(prev.patterns, nextLayer),
        }));
        setActivePatternId(nextLayer.id);
      } else if (activePattern) {
        updateActivePattern({
          type: 'custom',
          customImageSrc: result,
          customImageName: cleanName,
          customRepeat: activePattern.customRepeat ?? 'tile',
          visible: true,
        });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleUploadTrigger = (slot: LogoSlotType) => {
    setUploadSlot(slot);
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) return;
      const defaultPos =
        uploadSlot === 'crest'
          ? { view: 'front' as const, x: 300, y: 185, scale: 0.72 }
          : uploadSlot === 'apparel'
            ? { view: 'front' as const, x: 200, y: 185, scale: 0.62 }
            : uploadSlot === 'sponsor-sleeve'
              ? { view: 'front' as const, x: 102, y: 175, scale: 0.55 }
              : uploadSlot === 'sponsor-back'
                ? { view: 'back' as const, x: 250, y: 455, scale: 1.15 }
                : { view: 'front' as const, x: 250, y: 268, scale: 1.3 };

      const newLogo: LogoLayer = {
        id: `logo-${Date.now()}`,
        slot: uploadSlot,
        name: file.name.replace(/\.[^/.]+$/, ''),
        src: result,
        view: defaultPos.view,
        garment: 'jersey',
        x: defaultPos.x,
        y: defaultPos.y,
        scale: defaultPos.scale,
        rotation: 0,
        opacity: 1,
        visible: true,
      };
      onUpdateDesign((prev) => ({
        ...prev,
        logos: [...prev.logos, newLogo],
      }));
      onSelect({ kind: 'logo', id: newLogo.id });
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleAddSampleLogo = (sample: (typeof SAMPLE_LOGOS)[number]) => {
    const pos =
      sample.slot === 'crest'
        ? { view: 'front' as const, x: 300, y: 185, scale: 0.72 }
        : sample.slot === 'apparel'
          ? { view: 'front' as const, x: 200, y: 185, scale: 0.62 }
          : { view: 'front' as const, x: 250, y: 268, scale: 1.3 };

    const newLogo: LogoLayer = {
      id: `logo-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      slot: sample.slot,
      name: sample.name,
      src: sample.src,
      view: pos.view,
      garment: 'jersey',
      x: pos.x,
      y: pos.y,
      scale: pos.scale,
      rotation: 0,
      opacity: 1,
      visible: true,
    };
    onUpdateDesign((prev) => ({
      ...prev,
      logos: [...prev.logos, newLogo],
    }));
    onSelect({ kind: 'logo', id: newLogo.id });
  };

  const selectedLogo =
    selected?.kind === 'logo'
      ? design.logos.find((l) => l.id === selected.id) ?? null
      : null;

  return (
    <div className="flex flex-col lg:flex-row w-full lg:w-auto shrink-0 h-full min-h-0">
      {/* Icon Rail: Horizontal bar on mobile, vertical rail on desktop */}
      <nav
        aria-label={t.navToolsAria}
        className="w-full lg:w-[68px] shrink-0 bg-[#0E1420] border-b lg:border-b-0 lg:border-r border-white/[0.08] px-2 py-1.5 lg:px-0 lg:py-3 flex flex-row lg:flex-col items-center justify-between lg:justify-start gap-1 lg:gap-1.5 overflow-x-auto"
      >
        {RAIL_ORDER.map((tabId) => {
          const Icon = RAIL_ICONS[tabId];
          const active = activeTab === tabId;
          return (
            <button
              key={tabId}
              type="button"
              onClick={() => onChangeTab(tabId)}
              aria-current={active ? 'page' : undefined}
              className={`flex-1 min-w-[50px] lg:flex-none lg:w-14 py-1.5 lg:py-2.5 px-1 rounded-lg flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                active
                  ? 'bg-blue-600/20 text-blue-400 border border-blue-500/40'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-white/[0.05] border border-transparent'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="text-[10px] font-medium leading-none">{t.tabs[tabId]}</span>
            </button>
          );
        })}
      </nav>

      {/* Drawer Content */}
      <aside className="w-full lg:w-[312px] flex-1 lg:flex-none min-h-0 shrink-0 bg-[#111827] lg:border-r border-white/[0.08] overflow-y-auto p-3.5 sm:p-4">
        {activeTab === 'sport' && (
          <div className="space-y-5">
            <div>
              <h2 className="text-xs font-semibold text-slate-200 mb-2.5">
                {t.sportHeading(SPORT_OPTIONS.length)}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5">
                {SPORT_OPTIONS.map((sp) => {
                  const active = design.sport === sp.id;
                  const spLabel = lang === 'en' ? EN_SPORT_TEXT[sp.id]?.label ?? sp.label : sp.label;
                  const spDesc = lang === 'en' ? EN_SPORT_TEXT[sp.id]?.desc ?? sp.desc : sp.desc;
                  return (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() =>
                        onUpdateDesign((prev) => ({
                          ...prev,
                          sport: sp.id,
                          cut: sp.defaultCut,
                          collar: sp.defaultCollar,
                          frontZipper: sp.defaultZipper,
                          shorts: {
                            ...prev.shorts,
                            cut: sp.defaultShortsCut,
                            showDrawstring: sp.defaultShortsCut !== 'cycling',
                          },
                        }))
                      }
                      className={`text-left px-3 py-2 rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'bg-blue-600/15 border-blue-500/50 text-white'
                          : 'bg-slate-900/50 border-white/[0.06] text-slate-300 hover:border-white/15'
                      }`}
                    >
                      <div className="text-xs font-semibold">{spLabel}</div>
                      <div className="text-[11px] text-slate-400">{spDesc}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h2 className="text-xs font-semibold text-slate-200 mb-2">
                {t.cutHeading(CUT_OPTIONS.length)}
              </h2>
              <div className="grid grid-cols-1 gap-1.5">
                {CUT_OPTIONS.map((cut) => {
                  const active = design.cut === cut.id;
                  const cutLabel = lang === 'en' ? EN_CUT_TEXT[cut.id]?.label ?? cut.label : cut.label;
                  const cutDesc = lang === 'en' ? EN_CUT_TEXT[cut.id]?.desc ?? cut.desc : cut.desc;
                  return (
                    <button
                      key={cut.id}
                      type="button"
                      onClick={() =>
                        onUpdateDesign((prev) => ({ ...prev, cut: cut.id }))
                      }
                      className={`text-left px-3 py-2 rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'bg-blue-600/15 border-blue-500/50 text-white'
                          : 'bg-slate-900/50 border-white/[0.06] text-slate-300 hover:border-white/15'
                      }`}
                    >
                      <div className="text-xs font-medium">{cutLabel}</div>
                      <div className="text-[10px] text-slate-400">{cutDesc}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h2 className="text-xs font-semibold text-slate-200 mb-2">
                {t.collarHeading(COLLAR_OPTIONS.length)}
              </h2>
              <div
                role="radiogroup"
                aria-label={t.collarRadioAria}
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-1.5"
              >
                {COLLAR_OPTIONS.map((col) => {
                  const active = design.collar === col.id;
                  const colLabel =
                    lang === 'en' ? EN_COLLAR_LABELS[col.id] ?? col.label : col.label;
                  return (
                    <button
                      key={col.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() =>
                        onUpdateDesign((prev) => ({
                          ...prev,
                          collar: col.id,
                        }))
                      }
                      className={`rounded-lg border overflow-hidden text-left transition-all cursor-pointer ${
                        active
                          ? 'border-blue-500 ring-1 ring-blue-500/60 bg-blue-600/15'
                          : 'border-white/10 bg-slate-900/60 hover:border-white/25'
                      }`}
                    >
                      <CollarThumb
                        collar={col.id}
                        collarColor={design.colors.collar}
                        trimColor={design.colors.collarTrim ?? '#FFFFFF'}
                      />
                      <span
                        className={`block px-1.5 py-1 text-[10px] font-bold uppercase tracking-wide text-center truncate ${
                          active
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-950 text-slate-200'
                        }`}
                      >
                        {colLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/[0.08]">
              <h2 className="text-xs font-semibold text-slate-200">
                {t.topConstructionHeading}
              </h2>
              <label className="flex items-center justify-between py-1 cursor-pointer">
                <span className="text-xs text-slate-300">{t.optCuffs}</span>
                <input
                  type="checkbox"
                  checked={design.showCuffs}
                  onChange={(e) =>
                    onUpdateDesign((prev) => ({ ...prev, showCuffs: e.target.checked }))
                  }
                  className="w-4 h-4 accent-blue-600 rounded"
                />
              </label>
              <label className="flex items-center justify-between py-1 cursor-pointer">
                <span className="text-xs text-slate-300">{t.optSidePanels}</span>
                <input
                  type="checkbox"
                  checked={design.showSidePanels}
                  onChange={(e) =>
                    onUpdateDesign((prev) => ({
                      ...prev,
                      showSidePanels: e.target.checked,
                    }))
                  }
                  className="w-4 h-4 accent-blue-600 rounded"
                />
              </label>
              <label className="flex items-center justify-between py-1 cursor-pointer">
                <span className="text-xs text-slate-300">{t.optShoulderStripes}</span>
                <input
                  type="checkbox"
                  checked={Boolean(design.showShoulderStripes)}
                  onChange={(e) =>
                    onUpdateDesign((prev) => ({
                      ...prev,
                      showShoulderStripes: e.target.checked,
                    }))
                  }
                  className="w-4 h-4 accent-blue-600 rounded"
                />
              </label>
              <label className="flex items-center justify-between py-1 cursor-pointer">
                <span className="text-xs text-slate-300">{t.optHemTrim}</span>
                <input
                  type="checkbox"
                  checked={Boolean(design.showHemTrim)}
                  onChange={(e) =>
                    onUpdateDesign((prev) => ({
                      ...prev,
                      showHemTrim: e.target.checked,
                    }))
                  }
                  className="w-4 h-4 accent-blue-600 rounded"
                />
              </label>
              <label className="flex items-center justify-between py-1 cursor-pointer">
                <span className="text-xs text-slate-300">{t.optChestYoke}</span>
                <input
                  type="checkbox"
                  checked={Boolean(design.showChestYokeSeam)}
                  onChange={(e) =>
                    onUpdateDesign((prev) => ({
                      ...prev,
                      showChestYokeSeam: e.target.checked,
                    }))
                  }
                  className="w-4 h-4 accent-blue-600 rounded"
                />
              </label>
              <label className="flex items-center justify-between py-1 cursor-pointer">
                <span className="text-xs text-slate-300">{t.optFrontZipper}</span>
                <input
                  type="checkbox"
                  checked={design.frontZipper}
                  onChange={(e) =>
                    onUpdateDesign((prev) => ({ ...prev, frontZipper: e.target.checked }))
                  }
                  className="w-4 h-4 accent-blue-600 rounded"
                />
              </label>
            </div>

            {/* Shorts / Celana Section */}
            <div className="space-y-2.5 pt-3 border-t border-white/[0.08]">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-semibold text-slate-200">
                  {t.shortsHeading}
                </h2>
                <input
                  type="checkbox"
                  aria-label={t.shortsToggleAria}
                  checked={design.shorts.enabled}
                  onChange={(e) =>
                    onUpdateDesign((prev) => ({
                      ...prev,
                      shorts: { ...prev.shorts, enabled: e.target.checked },
                    }))
                  }
                  className="w-4 h-4 accent-blue-600"
                />
              </div>

              {design.shorts.enabled && (
                <div className="space-y-2.5">
                  <div className="grid grid-cols-1 gap-1.5">
                    {SHORTS_CUT_OPTIONS.map((sc) => {
                      const active = design.shorts.cut === sc.id;
                      const scLabel =
                        lang === 'en' ? EN_SHORTS_CUT_TEXT[sc.id]?.label ?? sc.label : sc.label;
                      const scDesc =
                        lang === 'en' ? EN_SHORTS_CUT_TEXT[sc.id]?.desc ?? sc.desc : sc.desc;
                      return (
                        <button
                          key={sc.id}
                          type="button"
                          onClick={() =>
                            onUpdateDesign((prev) => ({
                              ...prev,
                              shorts: {
                                ...prev.shorts,
                                cut: sc.id,
                                showDrawstring:
                                  sc.id !== 'cycling' && sc.id !== 'compression-tight',
                              },
                            }))
                          }
                          className={`text-left px-3 py-2 rounded-lg border transition-colors cursor-pointer ${
                            active
                              ? 'bg-blue-600/15 border-blue-500/50 text-white'
                              : 'bg-slate-900/50 border-white/[0.06] text-slate-300 hover:border-white/15'
                          }`}
                        >
                          <div className="text-xs font-medium">{scLabel}</div>
                          <div className="text-[10px] text-slate-400">{scDesc}</div>
                        </button>
                      );
                    })}
                  </div>

                  <label className="flex items-center justify-between py-1 cursor-pointer">
                    <span className="text-xs text-slate-300">{t.optShortsSidePanels}</span>
                    <input
                      type="checkbox"
                      checked={design.shorts.showSidePanels}
                      onChange={(e) =>
                        onUpdateDesign((prev) => ({
                          ...prev,
                          shorts: { ...prev.shorts, showSidePanels: e.target.checked },
                        }))
                      }
                      className="w-4 h-4 accent-blue-600"
                    />
                  </label>
                  <label className="flex items-center justify-between py-1 cursor-pointer">
                    <span className="text-xs text-slate-300">{t.optShortsHemTrim}</span>
                    <input
                      type="checkbox"
                      checked={design.shorts.showHemTrim}
                      onChange={(e) =>
                        onUpdateDesign((prev) => ({
                          ...prev,
                          shorts: { ...prev.shorts, showHemTrim: e.target.checked },
                        }))
                      }
                      className="w-4 h-4 accent-blue-600"
                    />
                  </label>
                  <label className="flex items-center justify-between py-1 cursor-pointer">
                    <span className="text-xs text-slate-300">{t.optShortsDrawstring}</span>
                    <input
                      type="checkbox"
                      checked={design.shorts.showDrawstring}
                      onChange={(e) =>
                        onUpdateDesign((prev) => ({
                          ...prev,
                          shorts: { ...prev.shorts, showDrawstring: e.target.checked },
                        }))
                      }
                      className="w-4 h-4 accent-blue-600"
                    />
                  </label>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'pattern' && (
          <div className="space-y-4">
            <input
              ref={patternFileInputRef}
              type="file"
              aria-label={t.choosePatternFileAria}
              accept="image/png,image/svg+xml,image/jpeg,image/webp"
              onChange={handlePatternFileChange}
              className="hidden"
            />

            {/* Combinable Pattern Layers Stack */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-xs font-semibold text-slate-200">
                  {t.patternStackHeading(design.patterns.length, MAX_PATTERN_LAYERS)}
                </h2>
                <button
                  type="button"
                  onClick={handleAddPatternLayer}
                  disabled={design.patterns.length >= MAX_PATTERN_LAYERS}
                  className="flex items-center gap-1 px-2 py-1 rounded-md bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white text-[11px] font-medium transition-colors cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>{t.addPatternBtn}</span>
                </button>
              </div>

              <div className="space-y-1.5">
                {design.patterns.map((layer, idx) => {
                  const patLabel =
                    layer.type === 'custom'
                      ? layer.customImageName?.trim() || t.customLayerNameFallback
                      : lang === 'en'
                        ? EN_PATTERN_LABELS[layer.type] ??
                          getPatternDisplayName(layer, PATTERN_OPTIONS)
                        : getPatternDisplayName(layer, PATTERN_OPTIONS);
                  const isActive = activePattern?.id === layer.id;
                  return (
                    <div
                      key={layer.id}
                      className={`flex items-center justify-between gap-1.5 px-2.5 py-2 rounded-lg border transition-colors ${
                        isActive
                          ? 'bg-blue-600/15 border-blue-500/60 text-white'
                          : 'bg-slate-900/60 border-white/[0.06] text-slate-300'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActivePatternId(layer.id)}
                        className="flex items-center gap-2 min-w-0 flex-1 text-left cursor-pointer"
                      >
                        {layer.type === 'custom' && layer.customImageSrc ? (
                          <img
                            src={layer.customImageSrc}
                            alt={patLabel}
                            className="w-4 h-4 rounded-sm border border-white/25 object-cover shrink-0 bg-slate-950"
                          />
                        ) : (
                          <span
                            className="w-3.5 h-3.5 rounded-sm border border-white/20 shrink-0"
                            style={{ backgroundColor: layer.primaryColor }}
                          />
                        )}
                        <div className="min-w-0">
                          <div className="text-xs font-medium truncate">
                            {idx + 1}. {patLabel}
                          </div>
                          <div className="text-[10px] text-slate-400">
                            {getPatternTargetShortLabel(layer.target, lang)} ·{' '}
                            {Math.round(layer.opacity * 100)}%
                          </div>
                        </div>
                      </button>
                      <div className="flex items-center gap-0.5 shrink-0">
                        <button
                          type="button"
                          aria-label={t.moveLayerDownAria(idx + 1)}
                          disabled={idx === 0}
                          onClick={() =>
                            onUpdateDesign((prev) => ({
                              ...prev,
                              patterns: movePatternLayer(prev.patterns, layer.id, 'down'),
                            }))
                          }
                          className="p-1 text-slate-400 hover:text-white disabled:opacity-25"
                        >
                          <ArrowUp className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          aria-label={t.moveLayerUpAria(idx + 1)}
                          disabled={idx === design.patterns.length - 1}
                          onClick={() =>
                            onUpdateDesign((prev) => ({
                              ...prev,
                              patterns: movePatternLayer(prev.patterns, layer.id, 'up'),
                            }))
                          }
                          className="p-1 text-slate-400 hover:text-white disabled:opacity-25"
                        >
                          <ArrowDown className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          aria-label={
                            layer.visible
                              ? t.hidePatternAria(idx + 1)
                              : t.showPatternAria(idx + 1)
                          }
                          onClick={() =>
                            onUpdateDesign((prev) => ({
                              ...prev,
                              patterns: prev.patterns.map((p) =>
                                p.id === layer.id ? { ...p, visible: !p.visible } : p
                              ),
                            }))
                          }
                          className="p-1 text-slate-400 hover:text-white"
                        >
                          {layer.visible ? (
                            <Eye className="w-3 h-3" />
                          ) : (
                            <EyeOff className="w-3 h-3" />
                          )}
                        </button>
                        {design.patterns.length > 1 && (
                          <button
                            type="button"
                            aria-label={t.deletePatternAria(idx + 1)}
                            onClick={() =>
                              onUpdateDesign((prev) => ({
                                ...prev,
                                patterns: removePatternLayer(prev.patterns, layer.id),
                              }))
                            }
                            className="p-1 text-slate-400 hover:text-red-400"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {activePattern && (
              <>
                {/* Upload Custom Motif */}
                <div className="pt-2 border-t border-white/[0.08]">
                  <div className="flex items-center justify-between mb-1.5">
                    <h3 className="text-xs font-semibold text-slate-200">
                      {t.uploadCustomHeading}
                    </h3>
                    <span className="text-[10px] text-slate-400">{t.uploadFormatsHint}</span>
                  </div>

                  <div className="rounded-lg border border-white/10 bg-slate-900/70 p-2.5 space-y-2.5">
                    {activePattern.type === 'custom' && activePattern.customImageSrc ? (
                      <>
                        <div className="flex items-center gap-2.5">
                          <img
                            src={activePattern.customImageSrc}
                            alt={activePattern.customImageName || t.customLayerNameFallback}
                            className="w-11 h-11 rounded-md border border-white/15 object-cover bg-slate-950 shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-medium text-white truncate">
                              {activePattern.customImageName || t.customLayerNameFallback}
                            </div>
                            <div className="text-[10px] text-slate-400">
                              {t.customOpacitySummary(
                                Math.round(activePattern.opacity * 100),
                                activePattern.customRepeat === 'cover' ? 'cover' : 'tile'
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleTriggerPatternUpload('replace')}
                            className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 border border-white/10 text-[11px] font-medium text-slate-100 transition-colors cursor-pointer"
                          >
                            <Upload className="w-3.5 h-3.5 text-blue-400" />
                            <span>{t.replaceImageBtn}</span>
                          </button>
                          <button
                            type="button"
                            disabled={design.patterns.length >= MAX_PATTERN_LAYERS}
                            onClick={() => handleTriggerPatternUpload('new')}
                            className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md bg-blue-600/20 hover:bg-blue-600/30 disabled:opacity-40 border border-blue-500/40 text-[11px] font-medium text-blue-200 transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>{t.newUploadLayerBtn}</span>
                          </button>
                        </div>

                        <div>
                          <div className="text-[11px] text-slate-400 mb-1">
                            {t.customPlacementLabel}
                          </div>
                          <div className="grid grid-cols-2 gap-1 bg-slate-950/70 p-1 rounded-md border border-white/[0.06]">
                            {(
                              [
                                { id: 'tile', label: t.repeatTileLabel },
                                { id: 'cover', label: t.repeatCoverLabel },
                              ] as Array<{ id: CustomPatternRepeat; label: string }>
                            ).map((mode) => {
                              const selectedRepeat =
                                (activePattern.customRepeat ?? 'tile') === mode.id;
                              return (
                                <button
                                  key={mode.id}
                                  type="button"
                                  onClick={() =>
                                    updateActivePattern({ customRepeat: mode.id })
                                  }
                                  className={`py-1 px-2 rounded text-[11px] font-medium transition-colors cursor-pointer ${
                                    selectedRepeat
                                      ? 'bg-blue-600 text-white'
                                      : 'text-slate-400 hover:text-slate-200'
                                  }`}
                                >
                                  {mode.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <p className="text-[11px] text-slate-400 leading-relaxed">
                          {t.uploadHelpText}
                        </p>
                        <div className="grid grid-cols-2 gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleTriggerPatternUpload('replace')}
                            className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-md bg-slate-800 hover:bg-slate-700 border border-white/10 text-[11px] font-medium text-slate-100 transition-colors cursor-pointer"
                          >
                            <Upload className="w-3.5 h-3.5 text-blue-400" />
                            <span>{t.useOnThisLayerBtn}</span>
                          </button>
                          <button
                            type="button"
                            disabled={design.patterns.length >= MAX_PATTERN_LAYERS}
                            onClick={() => handleTriggerPatternUpload('new')}
                            className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-md bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-[11px] font-medium text-white transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>{t.newUploadLayerBtn}</span>
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Per-Layer Target, Blend, Opacity & Transform */}
                <div className="space-y-3 pt-2 border-t border-white/[0.08]">
                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <label htmlFor="pattern-opacity-range" className="text-slate-300 font-medium">
                        {t.patternOpacityLabel}
                      </label>
                      <span className="font-mono-tech text-slate-100">
                        {Math.round(activePattern.opacity * 100)}%
                      </span>
                    </div>
                    <input
                      id="pattern-opacity-range"
                      aria-label={t.patternOpacityLabel}
                      type="range"
                      min={0.05}
                      max={1}
                      step={0.05}
                      value={activePattern.opacity}
                      onChange={(e) =>
                        updateActivePattern({
                          opacity: clampPatternOpacity(Number(e.target.value)),
                        })
                      }
                      className="w-full accent-blue-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label htmlFor="pattern-target-select" className="block text-[11px] text-slate-400 mb-1">
                        {t.applyToLabel}
                      </label>
                      <select
                        id="pattern-target-select"
                        value={activePattern.target}
                        onChange={(e) =>
                          updateActivePattern({ target: e.target.value as PatternTarget })
                        }
                        className="w-full bg-slate-900 border border-white/10 rounded-md px-2 py-1.5 text-[11px] text-slate-100"
                      >
                        {PATTERN_TARGET_OPTIONS.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {lang === 'en' ? EN_TARGET_LABELS[opt.id] : opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="pattern-blend-select" className="block text-[11px] text-slate-400 mb-1">
                        {t.blendModeLabel}
                      </label>
                      <select
                        id="pattern-blend-select"
                        value={activePattern.blendMode}
                        onChange={(e) =>
                          updateActivePattern({
                            blendMode: e.target.value as PatternBlendMode,
                          })
                        }
                        className="w-full bg-slate-900 border border-white/10 rounded-md px-2 py-1.5 text-[11px] text-slate-100"
                      >
                        {BLEND_MODE_OPTIONS.map((bm) => (
                          <option key={bm.id} value={bm.id}>
                            {lang === 'en' ? EN_BLEND_LABELS[bm.id] : bm.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {activePattern.type !== 'custom' && (
                    <>
                      <ColorInputRow
                        lang={lang}
                        label={t.patternColor1Label}
                        value={activePattern.primaryColor}
                        onChange={(hex) => updateActivePattern({ primaryColor: hex })}
                      />
                      <ColorInputRow
                        lang={lang}
                        label={t.patternColor2Label}
                        value={activePattern.secondaryColor}
                        onChange={(hex) => updateActivePattern({ secondaryColor: hex })}
                      />
                    </>
                  )}

                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <label htmlFor="pattern-scale-range" className="text-slate-400">
                        {t.patternScaleLabel}
                      </label>
                      <span className="font-mono-tech text-slate-200">
                        {Math.round(activePattern.scale * 100)}%
                      </span>
                    </div>
                    <input
                      id="pattern-scale-range"
                      aria-label={t.patternScaleLabel}
                      type="range"
                      min={0.5}
                      max={2}
                      step={0.05}
                      value={activePattern.scale}
                      onChange={(e) =>
                        updateActivePattern({ scale: Number(e.target.value) })
                      }
                      className="w-full accent-blue-500"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <label htmlFor="pattern-rotation-range" className="text-slate-400">
                        {t.patternRotationLabel}
                      </label>
                      <span className="font-mono-tech text-slate-200">
                        {activePattern.rotation}°
                      </span>
                    </div>
                    <input
                      id="pattern-rotation-range"
                      aria-label={t.patternRotationLabel}
                      type="range"
                      min={-90}
                      max={90}
                      step={1}
                      value={activePattern.rotation}
                      onChange={(e) =>
                        updateActivePattern({ rotation: Number(e.target.value) })
                      }
                      className="w-full accent-blue-500"
                    />
                  </div>
                </div>

                <div className="pt-2 border-t border-white/[0.08]">
                  <h3 className="text-xs font-semibold text-slate-200 mb-2">
                    {t.builtInPatternsHeading(PATTERN_OPTIONS.length)}
                  </h3>
                  <div className="grid grid-cols-2 gap-1.5">
                    {PATTERN_OPTIONS.map((pat) => {
                      const active = activePattern.type === pat.id;
                      const patOptionLabel =
                        lang === 'en' ? EN_PATTERN_LABELS[pat.id] ?? pat.label : pat.label;
                      return (
                        <button
                          key={pat.id}
                          type="button"
                          onClick={() => updateActivePattern({ type: pat.id })}
                          className={`p-1.5 rounded-lg border text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-blue-600/15 border-blue-500/60 text-white'
                              : 'bg-slate-900/60 border-white/[0.06] text-slate-300 hover:border-white/15'
                          }`}
                        >
                          <PatternThumb
                            type={pat.id}
                            base={design.colors.base}
                            c1={activePattern.primaryColor}
                            c2={activePattern.secondaryColor}
                          />
                          <span className="block text-[11px] font-medium mt-1 truncate">
                            {patOptionLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {activeTab === 'colors' && (
          <div className="space-y-4">
            <div>
              <h2 className="text-xs font-semibold text-slate-200 mb-1">
                {t.topColorZonesHeading}
              </h2>
              <p className="text-[11px] text-slate-400 mb-2">
                {t.colorSpecHint}
              </p>
              <ColorInputRow
                lang={lang}
                label={t.colorBase}
                value={design.colors.base}
                showSwatches
                onChange={(hex) =>
                  onUpdateDesign((prev) => ({
                    ...prev,
                    colors: { ...prev.colors, base: hex },
                  }))
                }
              />
              <ColorInputRow
                lang={lang}
                label={t.colorPattern1}
                value={design.patterns[0]?.primaryColor ?? design.colors.pattern1}
                showSwatches
                onChange={(hex) =>
                  onUpdateDesign((prev) => ({
                    ...prev,
                    colors: { ...prev.colors, pattern1: hex },
                    patterns: prev.patterns.map((p, idx) =>
                      idx === 0 ? { ...p, primaryColor: hex } : p
                    ),
                  }))
                }
              />
              <ColorInputRow
                lang={lang}
                label={t.colorPattern2}
                value={design.patterns[0]?.secondaryColor ?? design.colors.pattern2}
                onChange={(hex) =>
                  onUpdateDesign((prev) => ({
                    ...prev,
                    colors: { ...prev.colors, pattern2: hex },
                    patterns: prev.patterns.map((p, idx) =>
                      idx === 0 ? { ...p, secondaryColor: hex } : p
                    ),
                  }))
                }
              />
              <ColorInputRow
                lang={lang}
                label={t.colorCollar}
                value={design.colors.collar}
                onChange={(hex) =>
                  onUpdateDesign((prev) => ({
                    ...prev,
                    colors: { ...prev.colors, collar: hex },
                  }))
                }
              />
              <ColorInputRow
                lang={lang}
                label={t.colorCollarTrim}
                value={design.colors.collarTrim ?? '#FFFFFF'}
                onChange={(hex) =>
                  onUpdateDesign((prev) => ({
                    ...prev,
                    colors: { ...prev.colors, collarTrim: hex },
                  }))
                }
              />
              <ColorInputRow
                lang={lang}
                label={t.colorSleeves}
                value={design.colors.sleeves}
                onChange={(hex) =>
                  onUpdateDesign((prev) => ({
                    ...prev,
                    colors: { ...prev.colors, sleeves: hex },
                  }))
                }
              />
              <ColorInputRow
                lang={lang}
                label={t.colorSidePanels}
                value={design.colors.sidePanels}
                onChange={(hex) =>
                  onUpdateDesign((prev) => ({
                    ...prev,
                    colors: { ...prev.colors, sidePanels: hex },
                  }))
                }
              />
            </div>

            {design.shorts.enabled && (
              <div className="pt-3 border-t border-white/[0.08]">
                <h2 className="text-xs font-semibold text-slate-200 mb-2">
                  {t.bottomColorZonesHeading}
                </h2>
                <ColorInputRow
                  lang={lang}
                  label={t.colorShortsBase}
                  value={design.colors.shortsBase}
                  showSwatches
                  onChange={(hex) =>
                    onUpdateDesign((prev) => ({
                      ...prev,
                      colors: { ...prev.colors, shortsBase: hex },
                    }))
                  }
                />
                <ColorInputRow
                  lang={lang}
                  label={t.colorShortsWaistband}
                  value={design.colors.shortsWaistband}
                  onChange={(hex) =>
                    onUpdateDesign((prev) => ({
                      ...prev,
                      colors: { ...prev.colors, shortsWaistband: hex },
                    }))
                  }
                />
                <ColorInputRow
                  lang={lang}
                  label={t.colorShortsSidePanels}
                  value={design.colors.shortsSidePanels}
                  onChange={(hex) =>
                    onUpdateDesign((prev) => ({
                      ...prev,
                      colors: { ...prev.colors, shortsSidePanels: hex },
                    }))
                  }
                />
                <ColorInputRow
                  lang={lang}
                  label={t.colorShortsHem}
                  value={design.colors.shortsHem}
                  onChange={(hex) =>
                    onUpdateDesign((prev) => ({
                      ...prev,
                      colors: { ...prev.colors, shortsHem: hex },
                    }))
                  }
                />
                {(design.shorts.cut === 'skort' ||
                  design.shorts.cut === 'double-layer' ||
                  Boolean(design.colors.shortsInner)) && (
                  <ColorInputRow
                    lang={lang}
                    label={t.colorShortsInner}
                    value={design.colors.shortsInner ?? design.colors.shortsWaistband}
                    onChange={(hex) =>
                      onUpdateDesign((prev) => ({
                        ...prev,
                        colors: { ...prev.colors, shortsInner: hex },
                      }))
                    }
                  />
                )}
              </div>
            )}
          </div>
        )}

        {activeTab === 'logos' && (
          <div className="space-y-5">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/svg+xml,image/jpeg,image/webp"
              onChange={handleFileChange}
              className="hidden"
            />

            <div>
              <h2 className="text-xs font-semibold text-slate-200 mb-2">
                {t.uploadLogoHeading}
              </h2>
              <div className="grid grid-cols-1 gap-1.5">
                {(Object.keys(LOGO_SLOT_LABELS) as LogoSlotType[]).map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => handleUploadTrigger(slot)}
                    className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-900/70 hover:bg-slate-800 border border-white/[0.08] text-xs text-slate-200 transition-colors cursor-pointer"
                  >
                    <span>
                      {lang === 'en' ? EN_LOGO_SLOT_LABELS[slot] : LOGO_SLOT_LABELS[slot]}
                    </span>
                    <Upload className="w-3.5 h-3.5 text-blue-400" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-slate-200 mb-2">
                {t.sampleLogosHeading}
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {SAMPLE_LOGOS.map((sample) => (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => handleAddSampleLogo(sample)}
                    className="p-2 rounded-lg bg-slate-900/60 hover:bg-slate-800 border border-white/[0.06] flex flex-col items-center gap-1.5 text-center transition-colors cursor-pointer"
                  >
                    <img
                      src={sample.src}
                      alt={sample.name}
                      className="h-9 w-auto object-contain"
                    />
                    <span className="text-[11px] text-slate-300 truncate w-full">
                      {sample.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-white/[0.08]">
              <h3 className="text-xs font-semibold text-slate-200 mb-1.5">
                {t.quickPlacementHeading}
              </h3>
              <p className="text-[11px] text-slate-400 mb-2">
                {selectedLogo
                  ? t.quickPlacementActive(selectedLogo.name)
                  : t.quickPlacementEmpty}
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {PLACEMENT_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    disabled={!selectedLogo}
                    onClick={() => {
                      if (!selectedLogo) return;
                      onUpdateDesign((prev) => ({
                        ...prev,
                        logos: prev.logos.map((l) =>
                          l.id === selectedLogo.id
                            ? {
                                ...l,
                                view: preset.view,
                                x: preset.x,
                                y: preset.y,
                                scale: preset.scale,
                              }
                            : l
                        ),
                      }));
                    }}
                    className="px-2.5 py-1.5 rounded-md bg-slate-900 hover:bg-slate-800 disabled:opacity-40 border border-white/10 text-[11px] text-slate-200 text-left transition-colors"
                  >
                    {lang === 'en'
                      ? EN_PLACEMENT_LABELS[preset.label] ?? preset.label
                      : preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'typography' && (
          <div className="space-y-4">
            <h2 className="text-xs font-semibold text-slate-200">
              {t.typographyHeading}
            </h2>

            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label htmlFor="player-name-input" className="text-xs text-slate-300">
                    {t.backNameLabel}
                  </label>
                  <input
                    type="checkbox"
                    aria-label={t.enableBackNameAria}
                    checked={design.typography.showPlayerName}
                    onChange={(e) =>
                      onUpdateDesign((prev) => ({
                        ...prev,
                        typography: {
                          ...prev.typography,
                          showPlayerName: e.target.checked,
                        },
                      }))
                    }
                    className="w-3.5 h-3.5 accent-blue-600"
                  />
                </div>
                <input
                  ref={backNameInputRef}
                  id="player-name-input"
                  type="text"
                  maxLength={24}
                  value={design.typography.playerName}
                  onChange={(e) =>
                    onUpdateDesign((prev) => ({
                      ...prev,
                      typography: {
                        ...prev.typography,
                        playerName: e.target.value,
                        showPlayerName: true,
                      },
                    }))
                  }
                  placeholder={t.backNamePlaceholder}
                  className={`w-full px-3 py-1.5 text-xs bg-slate-900 border border-white/10 rounded-lg text-white focus:outline-none focus:border-blue-500 ${
                    design.typography.uppercaseName !== false ? 'uppercase' : ''
                  }`}
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label htmlFor="back-num-input" className="text-xs text-slate-300">
                      {t.backNumberLabel}
                    </label>
                    <input
                      type="checkbox"
                      aria-label={t.enableBackNumberAria}
                      checked={design.typography.showBackNumber}
                      onChange={(e) =>
                        onUpdateDesign((prev) => ({
                          ...prev,
                          typography: {
                            ...prev.typography,
                            showBackNumber: e.target.checked,
                          },
                        }))
                      }
                      className="w-3.5 h-3.5 accent-blue-600"
                    />
                  </div>
                  <input
                    ref={backNumInputRef}
                    id="back-num-input"
                    type="text"
                    maxLength={4}
                    value={design.typography.backNumber}
                    onChange={(e) =>
                      onUpdateDesign((prev) => ({
                        ...prev,
                        typography: {
                          ...prev.typography,
                          backNumber: e.target.value,
                          showBackNumber: true,
                        },
                      }))
                    }
                    placeholder="10"
                    className="w-full px-3 py-1.5 text-xs font-mono-tech bg-slate-900 border border-white/10 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label htmlFor="front-num-input" className="text-xs text-slate-300">
                      {t.frontNumberLabel}
                    </label>
                    <input
                      type="checkbox"
                      aria-label={t.enableFrontNumberAria}
                      checked={design.typography.showFrontNumber}
                      onChange={(e) =>
                        onUpdateDesign((prev) => ({
                          ...prev,
                          typography: {
                            ...prev.typography,
                            showFrontNumber: e.target.checked,
                          },
                        }))
                      }
                      className="w-3.5 h-3.5 accent-blue-600"
                    />
                  </div>
                  <input
                    ref={frontNumInputRef}
                    id="front-num-input"
                    type="text"
                    maxLength={4}
                    value={design.typography.frontNumber}
                    onChange={(e) =>
                      onUpdateDesign((prev) => ({
                        ...prev,
                        typography: {
                          ...prev.typography,
                          frontNumber: e.target.value,
                          showFrontNumber: true,
                        },
                      }))
                    }
                    placeholder="10"
                    className="w-full px-3 py-1.5 text-xs font-mono-tech bg-slate-900 border border-white/10 rounded-lg text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onUpdateDesign((prev) => ({
                    ...prev,
                    typography: {
                      ...prev.typography,
                      frontNumber: prev.typography.backNumber,
                      shortsNumber: prev.typography.backNumber,
                    },
                  }))
                }
                className="w-full px-3 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-white/10 text-[11px] text-slate-300 transition-colors cursor-pointer"
              >
                {t.syncNumbersBtn}
              </button>

              {design.shorts.enabled && (
                <div className="p-2.5 rounded-lg bg-slate-900/60 border border-white/[0.06] space-y-2">
                  <div className="flex items-center justify-between">
                    <label htmlFor="shorts-num-input" className="text-xs text-slate-200 font-medium">
                      {t.shortsNumberHeading}
                    </label>
                    <input
                      type="checkbox"
                      aria-label={t.enableShortsNumberAria}
                      checked={design.shorts.showNumber}
                      onChange={(e) =>
                        onUpdateDesign((prev) => ({
                          ...prev,
                          shorts: { ...prev.shorts, showNumber: e.target.checked },
                        }))
                      }
                      className="w-3.5 h-3.5 accent-blue-600"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      ref={shortsNumInputRef}
                      id="shorts-num-input"
                      type="text"
                      maxLength={4}
                      value={design.typography.shortsNumber}
                      onChange={(e) =>
                        onUpdateDesign((prev) => ({
                          ...prev,
                          shorts: { ...prev.shorts, showNumber: true },
                          typography: { ...prev.typography, shortsNumber: e.target.value },
                        }))
                      }
                      placeholder="10"
                      className="px-2.5 py-1.5 text-xs font-mono-tech bg-slate-900 border border-white/10 rounded-md text-white focus:outline-none focus:border-blue-500"
                    />
                    <select
                      aria-label={t.shortsSideAria}
                      value={design.shorts.numberSide}
                      onChange={(e) =>
                        onUpdateDesign((prev) => ({
                          ...prev,
                          shorts: {
                            ...prev.shorts,
                            numberSide: e.target.value as 'left' | 'right',
                          },
                        }))
                      }
                      className="px-2 py-1.5 text-xs bg-slate-900 border border-white/10 rounded-md text-slate-200"
                    >
                      <option value="left">{t.shortsSideLeft}</option>
                      <option value="right">{t.shortsSideRight}</option>
                    </select>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2">
                <label className="flex items-center justify-between py-1.5 px-2.5 rounded-lg bg-slate-900/60 border border-white/[0.06] cursor-pointer">
                  <span className="text-[11px] text-slate-200">{t.archedNameLabel}</span>
                  <input
                    type="checkbox"
                    checked={design.typography.archedName}
                    onChange={(e) =>
                      onUpdateDesign((prev) => ({
                        ...prev,
                        typography: { ...prev.typography, archedName: e.target.checked },
                      }))
                    }
                    className="w-3.5 h-3.5 accent-blue-600"
                  />
                </label>
                <label className="flex items-center justify-between py-1.5 px-2.5 rounded-lg bg-slate-900/60 border border-white/[0.06] cursor-pointer">
                  <span className="text-[11px] text-slate-200">{t.uppercaseNameLabel}</span>
                  <input
                    type="checkbox"
                    checked={design.typography.uppercaseName !== false}
                    onChange={(e) =>
                      onUpdateDesign((prev) => ({
                        ...prev,
                        typography: { ...prev.typography, uppercaseName: e.target.checked },
                      }))
                    }
                    className="w-3.5 h-3.5 accent-blue-600"
                  />
                </label>
              </div>

              {/* Roster Manual (Daftar Pemain) */}
              <div className="pt-2 border-t border-white/[0.08] space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-blue-400" />
                    <span className="text-xs font-semibold text-slate-200">
                      {t.rosterHeading}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateDesign((prev) => ({
                        ...prev,
                        roster: addRosterPlayer(prev.roster ?? [], {
                          name: `${lang === 'en' ? 'PLAYER' : 'PEMAIN'} ${(prev.roster?.length ?? 0) + 1}`,
                          backNumber: String((prev.roster?.length ?? 0) + 11),
                          size: 'L',
                        }),
                      }))
                    }
                    className="flex items-center gap-1 px-2 py-1 rounded-md bg-blue-600 hover:bg-blue-500 text-[11px] font-medium text-white transition-colors cursor-pointer"
                  >
                    <UserPlus className="w-3 h-3" />
                    <span>{t.rosterAddBtn}</span>
                  </button>
                </div>
                <p className="text-[11px] text-slate-400">
                  {t.rosterHelpText}
                </p>

                <div className="space-y-1.5">
                  {(design.roster ?? []).map((player, idx) => {
                    const isPreviewed =
                      design.typography.playerName === player.name &&
                      design.typography.backNumber === player.backNumber;
                    return (
                      <div
                        key={player.id}
                        className={`p-2 rounded-lg border space-y-1.5 ${
                          isPreviewed
                            ? 'bg-blue-600/15 border-blue-500/50'
                            : 'bg-slate-900/60 border-white/[0.06]'
                        }`}
                      >
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-mono-tech text-slate-500 w-4 shrink-0">
                            {idx + 1}.
                          </span>
                          <input
                            type="text"
                            maxLength={24}
                            aria-label={`${lang === 'en' ? 'Player name' : 'Nama pemain'} ${idx + 1}`}
                            value={player.name}
                            placeholder={t.rosterPlayerNamePlaceholder}
                            onChange={(e) => {
                              const val = e.target.value;
                              onUpdateDesign((prev) => ({
                                ...prev,
                                roster: updateRosterPlayer(prev.roster ?? [], player.id, {
                                  name: val,
                                }),
                                typography: isPreviewed
                                  ? { ...prev.typography, playerName: val }
                                  : prev.typography,
                              }));
                            }}
                            className={`flex-1 min-w-0 px-2 py-1 text-[11px] bg-slate-950 border border-white/10 rounded text-white focus:outline-none focus:border-blue-500 ${
                              design.typography.uppercaseName !== false ? 'uppercase' : ''
                            }`}
                          />
                          <input
                            type="text"
                            maxLength={4}
                            aria-label={`${lang === 'en' ? 'Player number' : 'Nomor pemain'} ${idx + 1}`}
                            value={player.backNumber}
                            placeholder={t.rosterPlayerNumPlaceholder}
                            onChange={(e) => {
                              const val = e.target.value;
                              onUpdateDesign((prev) => ({
                                ...prev,
                                roster: updateRosterPlayer(prev.roster ?? [], player.id, {
                                  backNumber: val,
                                  frontNumber: val,
                                  shortsNumber: val,
                                }),
                                typography: isPreviewed
                                  ? {
                                      ...prev.typography,
                                      backNumber: val,
                                      frontNumber: val,
                                      shortsNumber: val,
                                    }
                                  : prev.typography,
                              }));
                            }}
                            className="w-11 px-1.5 py-1 text-[11px] font-mono-tech text-center bg-slate-950 border border-white/10 rounded text-white focus:outline-none focus:border-blue-500"
                          />
                          <select
                            aria-label={`${lang === 'en' ? 'Player size' : 'Ukuran pemain'} ${idx + 1}`}
                            value={player.size}
                            onChange={(e) =>
                              onUpdateDesign((prev) => ({
                                ...prev,
                                roster: updateRosterPlayer(prev.roster ?? [], player.id, {
                                  size: e.target.value as JerseySize,
                                }),
                              }))
                            }
                            className="px-1.5 py-1 text-[11px] bg-slate-950 border border-white/10 rounded text-slate-200"
                          >
                            {JERSEY_SIZES.map((sz) => (
                              <option key={sz} value={sz}>
                                {sz}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateDesign((prev) => ({
                                ...prev,
                                typography: applyRosterPlayerToTypography(prev.typography, player),
                              }))
                            }
                            className={`flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium transition-colors cursor-pointer ${
                              isPreviewed
                                ? 'bg-blue-600 text-white'
                                : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                            }`}
                          >
                            <Check className="w-3 h-3" />
                            <span>{isPreviewed ? t.rosterActiveBtn : t.rosterApplyBtn}</span>
                          </button>
                          <button
                            type="button"
                            aria-label={`${lang === 'en' ? 'Delete player' : 'Hapus pemain'} ${player.name || idx + 1}`}
                            onClick={() =>
                              onUpdateDesign((prev) => ({
                                ...prev,
                                roster: removeRosterPlayer(prev.roster ?? [], player.id),
                              }))
                            }
                            className="p-1 rounded text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-200 mb-2">
                  {t.athleticFontsHeading}
                </label>
                <div className="space-y-1.5">
                  {FONT_OPTIONS.map((f) => {
                    const active = design.typography.fontId === f.id;
                    const fLabel = lang === 'en' ? EN_FONT_TEXT[f.id]?.label ?? f.label : f.label;
                    const fDesc = lang === 'en' ? EN_FONT_TEXT[f.id]?.desc ?? f.desc : f.desc;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() =>
                          onUpdateDesign((prev) => ({
                            ...prev,
                            typography: { ...prev.typography, fontId: f.id },
                          }))
                        }
                        className={`w-full px-3 py-2 rounded-lg border flex items-center justify-between transition-colors cursor-pointer ${
                          active
                            ? 'bg-blue-600/15 border-blue-500/60 text-white'
                            : 'bg-slate-900/60 border-white/[0.06] text-slate-300 hover:border-white/15'
                        }`}
                      >
                        <div className="text-left">
                          <div className="text-xs font-medium">{fLabel}</div>
                          <div className="text-[10px] text-slate-400">{fDesc}</div>
                        </div>
                        <span
                          style={{ fontFamily: f.family }}
                          className="text-lg font-bold tracking-wider"
                        >
                          10
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <ColorInputRow
                lang={lang}
                label={t.textFillColorLabel}
                value={design.typography.fillColor}
                onChange={(hex) =>
                  onUpdateDesign((prev) => ({
                    ...prev,
                    typography: { ...prev.typography, fillColor: hex },
                  }))
                }
              />
              <ColorInputRow
                lang={lang}
                label={t.textOutlineColorLabel}
                value={design.typography.strokeColor}
                onChange={(hex) =>
                  onUpdateDesign((prev) => ({
                    ...prev,
                    typography: { ...prev.typography, strokeColor: hex },
                  }))
                }
              />

              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-400">{t.outlineThicknessLabel}</span>
                  <span className="font-mono-tech text-slate-200">
                    {design.typography.strokeWidth}px
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={6}
                  step={0.5}
                  value={design.typography.strokeWidth}
                  onChange={(e) =>
                    onUpdateDesign((prev) => ({
                      ...prev,
                      typography: {
                        ...prev.typography,
                        strokeWidth: Number(e.target.value),
                      },
                    }))
                  }
                  className="w-full accent-blue-500"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'fabric' && (
          <div className="space-y-4">
            <h2 className="text-xs font-semibold text-slate-200">
              {t.fabricHeading}
            </h2>

            <div>
              <label htmlFor="project-name-input" className="block text-xs text-slate-300 mb-1">
                {t.projectNameLabel}
              </label>
              <input
                id="project-name-input"
                type="text"
                value={design.spec.projectName}
                onChange={(e) =>
                  onUpdateDesign((prev) => ({
                    ...prev,
                    spec: { ...prev.spec, projectName: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 text-xs bg-slate-900 border border-white/10 rounded-lg text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label htmlFor="fabric-material-select" className="block text-xs text-slate-300 mb-1">
                {t.fabricMaterialLabel}
              </label>
              <select
                id="fabric-material-select"
                value={design.spec.material}
                onChange={(e) =>
                  onUpdateDesign((prev) => ({
                    ...prev,
                    spec: {
                      ...prev.spec,
                      material: e.target.value as KitDesign['spec']['material'],
                    },
                  }))
                }
                className="w-full px-3 py-2 text-xs bg-slate-900 border border-white/10 rounded-lg text-white focus:outline-none focus:border-blue-500"
              >
                {FABRIC_MATERIALS.map((mat) => (
                  <option key={mat} value={mat}>
                    {mat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="print-method-select" className="block text-xs text-slate-300 mb-1">
                {t.printMethodLabel}
              </label>
              <select
                id="print-method-select"
                value={design.spec.printMethod}
                onChange={(e) =>
                  onUpdateDesign((prev) => ({
                    ...prev,
                    spec: {
                      ...prev.spec,
                      printMethod: e.target.value as KitDesign['spec']['printMethod'],
                    },
                  }))
                }
                className="w-full px-3 py-2 text-xs bg-slate-900 border border-white/10 rounded-lg text-white focus:outline-none focus:border-blue-500"
              >
                {PRINT_METHODS.map((pm) => (
                  <option key={pm} value={pm}>
                    {lang === 'en' ? EN_PRINT_METHODS[pm] : pm}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="size-breakdown-input" className="block text-xs text-slate-300 mb-1">
                {t.sizeBreakdownLabel}
              </label>
              <input
                id="size-breakdown-input"
                type="text"
                value={design.spec.sizeBreakdown}
                onChange={(e) =>
                  onUpdateDesign((prev) => ({
                    ...prev,
                    spec: { ...prev.spec, sizeBreakdown: e.target.value },
                  }))
                }
                placeholder="S (2), M (5), L (6), XL (3)"
                className="w-full px-3 py-2 text-xs bg-slate-900 border border-white/10 rounded-lg text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label htmlFor="production-notes-input" className="block text-xs text-slate-300 mb-1">
                {t.productionNotesLabel}
              </label>
              <textarea
                id="production-notes-input"
                rows={4}
                value={design.spec.productionNotes}
                onChange={(e) =>
                  onUpdateDesign((prev) => ({
                    ...prev,
                    spec: { ...prev.spec, productionNotes: e.target.value },
                  }))
                }
                placeholder={t.productionNotesPlaceholder}
                className="w-full px-3 py-2 text-xs bg-slate-900 border border-white/10 rounded-lg text-white leading-relaxed focus:outline-none focus:border-blue-500 resize-none"
              />
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};

const PatternThumb: React.FC<{
  type: PatternType;
  base: string;
  c1: string;
  c2: string;
}> = ({ type, base, c1, c2 }) => {
  const thumbUid = React.useId().replace(/:/g, '');
  return (
    <div
      className="w-full h-10 rounded border border-white/10 overflow-hidden"
      style={{ backgroundColor: base }}
    >
      <svg viewBox="0 0 100 44" className="w-full h-full">
        {type === 'stripes' && (
          <>
            <rect x="12" width="12" height="44" fill={c1} />
            <rect x="44" width="12" height="44" fill={c1} />
            <rect x="76" width="12" height="44" fill={c1} />
          </>
        )}
        {type === 'hoops' && (
          <>
            <rect y="6" width="100" height="10" fill={c1} />
            <rect y="26" width="100" height="10" fill={c1} />
          </>
        )}
        {type === 'diagonal' && (
          <>
            <polygon points="10,44 65,0 85,0 30,44" fill={c1} />
            <polygon points="32,44 87,0 93,0 38,44" fill={c2} />
          </>
        )}
        {type === 'sash-cross' && (
          <>
            <polygon points="12,44 68,0 86,0 30,44" fill={c1} />
            <polygon points="70,44 14,0 32,0 88,44" fill={c2} opacity="0.85" />
          </>
        )}
        {type === 'half' && (
          <>
            <rect x="50" width="50" height="44" fill={c1} />
            <rect x="48" width="4" height="44" fill={c2} />
          </>
        )}
        {type === 'split-arch' && (
          <>
            <path d="M0 0 L28 0 Q42 22 26 44 L0 44 Z" fill={c1} />
            <path d="M100 0 L72 0 Q58 22 74 44 L100 44 Z" fill={c2} />
          </>
        )}
        {type === 'chevron' && (
          <>
            <path d="M0 6 L50 22 L100 6 L100 14 L50 30 L0 14 Z" fill={c1} />
            <path d="M0 22 L50 38 L100 22 L100 30 L50 46 L0 30 Z" fill={c2} />
          </>
        )}
        {type === 'zigzag' && (
          <>
            <polyline points="0,16 16,4 33,16 50,4 67,16 84,4 100,16" fill="none" stroke={c1} strokeWidth="4" />
            <polyline points="0,34 16,22 33,34 50,22 67,34 84,22 100,34" fill="none" stroke={c2} strokeWidth="3.5" />
          </>
        )}
        {type === 'gradient' && (
          <rect width="100" height="44" fill={`url(#${thumbUid}-grad)`} />
        )}
        {type === 'mesh-grad' && (
          <rect width="100" height="44" fill={`url(#${thumbUid}-mesh)`} />
        )}
        {type === 'topography' && (
          <>
            <path d="M0 16 Q32 4 64 16 T100 16" fill="none" stroke={c1} strokeWidth="2.2" />
            <ellipse cx="52" cy="24" rx="22" ry="11" fill="none" stroke={c2} strokeWidth="2" />
            <ellipse cx="52" cy="24" rx="10" ry="5" fill="none" stroke={c1} strokeWidth="1.6" />
          </>
        )}
        {type === 'glitch' && (
          <>
            <rect x="6" y="6" width="44" height="5" fill={c1} />
            <rect x="58" y="6" width="30" height="5" fill={c2} />
            <rect x="18" y="18" width="64" height="5" fill={c2} />
            <rect x="10" y="30" width="38" height="5" fill={c1} />
            <rect x="54" y="30" width="40" height="5" fill={c1} opacity="0.7" />
          </>
        )}
        {type === 'marble' && (
          <>
            <path d="M0 14 C30 2, 60 32, 100 10 L100 22 C60 40, 30 12, 0 26 Z" fill={c1} opacity="0.85" />
            <path d="M0 30 C35 18, 65 44, 100 26 L100 36 C65 50, 35 28, 0 40 Z" fill={c2} opacity="0.75" />
          </>
        )}
        {type === 'geometric' && (
          <>
            <polygon points="0,0 50,22 0,44" fill={c1} opacity="0.8" />
            <polygon points="100,0 50,22 100,44" fill={c2} opacity="0.7" />
          </>
        )}
        {type === 'argyle' && (
          <>
            <polygon points="25,2 48,22 25,42 2,22" fill={c1} opacity="0.8" />
            <polygon points="75,2 98,22 75,42 52,22" fill={c1} opacity="0.8" />
            <line x1="0" y1="0" x2="100" y2="44" stroke={c2} strokeWidth="1.8" />
            <line x1="100" y1="0" x2="0" y2="44" stroke={c2} strokeWidth="1.8" />
          </>
        )}
        {type === 'pinstripes' && (
          <>
            {[10, 22, 34, 46, 58, 70, 82, 94].map((x) => (
              <rect key={x} x={x} width="2" height="44" fill={c1} />
            ))}
          </>
        )}
        {type === 'batik' && (
          <>
            <circle cx="25" cy="22" r="12" fill="none" stroke={c1} strokeWidth="3" />
            <circle cx="75" cy="22" r="12" fill="none" stroke={c1} strokeWidth="3" />
            <circle cx="25" cy="22" r="3.5" fill={c2} />
            <circle cx="75" cy="22" r="3.5" fill={c2} />
          </>
        )}
        {type === 'camo' && (
          <>
            <rect x="6" y="6" width="32" height="14" fill={c1} />
            <rect x="52" y="8" width="36" height="16" fill={c2} opacity="0.75" />
            <rect x="24" y="24" width="44" height="14" fill={c1} />
          </>
        )}
        {type === 'honeycomb' && (
          <>
            <polygon points="22,6 38,6 46,22 38,38 22,38 14,22" fill="none" stroke={c1} strokeWidth="2.5" />
            <polygon points="62,6 78,6 86,22 78,38 62,38 54,22" fill="none" stroke={c2} strokeWidth="2.5" />
          </>
        )}
        {type === 'lightning' && (
          <>
            <polygon points="34,2 20,24 34,24 26,42 48,18 34,18" fill={c1} />
            <polygon points="72,4 58,24 72,24 64,40 84,18 72,18" fill={c2} />
          </>
        )}
        {type === 'wave' && (
          <>
            <path d="M0 18 Q25 6 50 18 T100 18 L100 28 Q75 16 50 28 T0 28 Z" fill={c1} />
            <path d="M0 32 Q25 20 50 32 T100 32 L100 38 Q75 26 50 38 T0 38 Z" fill={c2} />
          </>
        )}
        {type === 'brush' && (
          <>
            <path d="M8 14 Q48 4 92 18 L88 26 Q45 14 10 22 Z" fill={c1} />
            <path d="M16 30 Q54 22 96 34 L92 40 Q52 30 18 36 Z" fill={c2} />
          </>
        )}
        {type === 'checker' && (
          <>
            <rect x="0" y="0" width="25" height="22" fill={c1} />
            <rect x="50" y="0" width="25" height="22" fill={c1} />
            <rect x="25" y="22" width="25" height="22" fill={c1} />
            <rect x="75" y="22" width="25" height="22" fill={c1} />
          </>
        )}
        {type === 'pixel' && (
          <>
            <rect x="8" y="6" width="12" height="12" fill={c1} />
            <rect x="28" y="14" width="10" height="10" fill={c2} />
            <rect x="50" y="6" width="14" height="14" fill={c1} opacity="0.7" />
            <rect x="72" y="22" width="12" height="12" fill={c2} />
            <rect x="18" y="26" width="12" height="12" fill={c1} />
          </>
        )}
        {type === 'terrazzo' && (
          <>
            <polygon points="10,14 26,8 22,26" fill={c1} />
            <polygon points="44,10 66,14 58,28" fill={c2} />
            <polygon points="74,20 92,16 86,36" fill={c1} />
            <polygon points="24,30 46,26 38,40" fill={c2} />
          </>
        )}
        {type === 'halftone' && (
          <>
            {[16, 38, 60, 82].map((x) => (
              <g key={x}>
                <circle cx={x} cy="13" r="4" fill={c1} />
                <circle cx={x + 8} cy="30" r="2.8" fill={c2} />
              </g>
            ))}
          </>
        )}
        {type === 'radial' && (
          <>
            <polygon points="50,22 10,0 32,0" fill={c1} />
            <polygon points="50,22 68,0 90,0" fill={c2} />
            <polygon points="50,22 10,44 32,44" fill={c2} />
            <polygon points="50,22 68,44 90,44" fill={c1} />
          </>
        )}
        {type === 'sunburst' && (
          <>
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, idx) => (
              <line
                key={deg}
                x1="50"
                y1="22"
                x2={50 + Math.cos((deg * Math.PI) / 180) * 60}
                y2={22 + Math.sin((deg * Math.PI) / 180) * 60}
                stroke={idx % 2 === 0 ? c1 : c2}
                strokeWidth="2.2"
              />
            ))}
          </>
        )}
        {type === 'crosshatch' && (
          <>
            <line x1="0" y1="0" x2="44" y2="44" stroke={c1} strokeWidth="2.5" />
            <line x1="44" y1="0" x2="0" y2="44" stroke={c2} strokeWidth="2" />
            <line x1="56" y1="0" x2="100" y2="44" stroke={c1} strokeWidth="2.5" />
            <line x1="100" y1="0" x2="56" y2="44" stroke={c2} strokeWidth="2" />
          </>
        )}
        <defs>
          <linearGradient id={`${thumbUid}-grad`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={base} stopOpacity="0" />
            <stop offset="100%" stopColor={c1} stopOpacity="1" />
          </linearGradient>
          <linearGradient id={`${thumbUid}-mesh`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={c1} stopOpacity="1" />
            <stop offset="50%" stopColor={base} stopOpacity="0.2" />
            <stop offset="100%" stopColor={c2} stopOpacity="1" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

const CollarThumb: React.FC<{
  collar: CollarType;
  collarColor: string;
  trimColor: string;
}> = ({ collar, collarColor, trimColor }) => {
  const thumbUid = React.useId().replace(/:/g, '');
  const paths = getCollarPaths(collar, 'set-in', 'front');
  const normCollar = collarColor.trim().toUpperCase();
  const isNearPureWhite =
    normCollar === '#FFFFFF' ||
    normCollar === '#FFF' ||
    normCollar === '#F8FAFC' ||
    normCollar === '#F1F5F9';
  const shirtBg = isNearPureWhite ? '#E2E8F0' : '#FFFFFF';
  const shoulderStroke = '#1E293B';

  return (
    <div
      className="w-full h-[78px] overflow-hidden"
      style={{ backgroundColor: shirtBg }}
    >
      <svg viewBox="162 46 176 124" className="w-full h-full">
        <defs>
          <linearGradient id={`${thumbUid}-neck`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#090D16" stopOpacity="0.96" />
            <stop offset="55%" stopColor="#475569" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#E2E8F0" stopOpacity="0.65" />
          </linearGradient>
          <clipPath id={`${thumbUid}-inner-clip`}>
            <path d={paths.innerOpening} />
          </clipPath>
        </defs>

        {/* Shoulder seam lines matching the reference diagram */}
        <path
          d="M 158 92 L 200 68 M 300 68 L 342 92"
          fill="none"
          stroke={shoulderStroke}
          strokeWidth={1.6}
          strokeLinecap="round"
        />

        {/* Inner neck shadow gradient + back neck taping + woven size tag */}
        <path d={paths.innerOpening} fill={`url(#${thumbUid}-neck)`} />
        <g clipPath={`url(#${thumbUid}-inner-clip)`}>
          <path
            d="M 206 70 Q 250 78 294 70"
            fill="none"
            stroke="#0F172A"
            strokeWidth={2.4}
          />
          <path
            d="M 206 70 Q 250 78 294 70"
            fill="none"
            stroke="#CBD5E1"
            strokeOpacity={0.7}
            strokeDasharray="3 2"
            strokeWidth={0.9}
          />
          <rect
            x={244}
            y={76}
            width={12}
            height={5}
            rx={0.8}
            fill="#F8FAFC"
            stroke="#334155"
            strokeWidth={0.6}
          />
        </g>

        {/* Secondary / Trim collar layer */}
        {paths.trimBand && (
          <path
            d={paths.trimBand}
            fill={trimColor}
            fillRule="evenodd"
            stroke="#0F172A"
            strokeWidth={1.25}
            strokeLinejoin="round"
          />
        )}

        {/* Primary collar layer */}
        <path
          d={paths.outerBand}
          fill={collarColor}
          fillRule="evenodd"
          stroke="#0F172A"
          strokeWidth={1.25}
          strokeLinejoin="round"
        />

        {/* Seam detail lines */}
        {paths.detailLines.map((line, i) => (
          <path
            key={i}
            d={line}
            fill="none"
            stroke="#0F172A"
            strokeOpacity={0.55}
            strokeWidth={1.05}
            strokeLinecap="round"
          />
        ))}

        {/* Laces for Polo Tali */}
        {paths.laces?.map((lace, i) => (
          <g key={`l-${i}`}>
            <path
              d={lace}
              fill="none"
              stroke="#0F172A"
              strokeWidth={3.1}
              strokeLinecap="round"
            />
            <path
              d={lace}
              fill="none"
              stroke={trimColor}
              strokeWidth={1.8}
              strokeLinecap="round"
            />
          </g>
        ))}

        {/* Buttons for Polo Basic */}
        {paths.buttons?.map((btn, i) => (
          <circle
            key={i}
            cx={btn.cx}
            cy={btn.cy}
            r={btn.r}
            fill="#0F172A"
            stroke="#E2E8F0"
            strokeWidth={0.7}
          />
        ))}

        {/* Zipper for Polo Zipper & Sanghai Zipper */}
        {paths.zipperLine && (
          <g>
            <path d={paths.zipperLine} stroke="#0F172A" strokeWidth={2.7} strokeLinecap="round" />
            <path d={paths.zipperLine} stroke="#E2E8F0" strokeWidth={1.25} strokeDasharray="2 2.2" />
            <rect x={246.8} y={92} width={6.4} height={9.5} rx={1.4} fill="#334155" stroke="#E2E8F0" strokeWidth={0.75} />
          </g>
        )}
      </svg>
    </div>
  );
};

