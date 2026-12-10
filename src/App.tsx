import { useCallback, useEffect, useState } from 'react';
import { Layers, Maximize2, Minimize2, SlidersHorizontal } from 'lucide-react';
import { ExportModal } from './components/ExportModal';
import { JerseyRenderer } from './components/JerseyRenderer';
import { LeftSidebar, type TypographyFocusTarget } from './components/LeftSidebar';
import { RightSidebar } from './components/RightSidebar';
import { ShortsRenderer } from './components/ShortsRenderer';
import { TopBar } from './components/TopBar';
import { KIT_PRESETS } from './data/presets';
import type {
  GarmentFocus,
  KitDesign,
  LogoLayer,
  SelectedElement,
  StudioTab,
  ViewMode,
} from './types/kit';
import {
  type AppLanguage,
  LANGUAGE_STORAGE_KEY,
  normalizeLanguage,
  UI_STRINGS,
} from './i18n/translations';
import {
  canRedo,
  canUndo,
  createHistory,
  pushHistory,
  redoHistory,
  undoHistory,
} from './utils/history';

function cloneDesign(design: KitDesign): KitDesign {
  return JSON.parse(JSON.stringify(design)) as KitDesign;
}

function readInitialLanguage(): AppLanguage {
  try {
    return normalizeLanguage(window.localStorage.getItem(LANGUAGE_STORAGE_KEY));
  } catch {
    return 'id';
  }
}

export default function App() {
  const [lang, setLang] = useState<AppLanguage>(readInitialLanguage);
  const [activePresetId, setActivePresetId] = useState<string>(KIT_PRESETS[0].id);
  const [history, setHistory] = useState(() =>
    createHistory(cloneDesign(KIT_PRESETS[0].design))
  );
  const [activeTab, setActiveTab] = useState<StudioTab>('sport');
  const [viewMode, setViewMode] = useState<ViewMode>('split');
  const [garmentFocus, setGarmentFocus] = useState<GarmentFocus>('full');
  const [zoom, setZoom] = useState<number>(1);
  const [selected, setSelected] = useState<SelectedElement>(null);
  const [exportOpen, setExportOpen] = useState<boolean>(false);
  const [mobilePanel, setMobilePanel] = useState<'canvas' | 'tools' | 'inspector'>('tools');
  const [focusTextSignal, setFocusTextSignal] = useState<{
    target: TypographyFocusTarget;
    nonce: number;
  } | null>(null);

  const t = UI_STRINGS[lang];
  const design = history.present;

  useEffect(() => {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors in restricted contexts
    }
    document.documentElement.lang = lang;
  }, [lang]);

  const updateDesign = useCallback((updater: (prev: KitDesign) => KitDesign) => {
    setHistory((prevHistory) => pushHistory(prevHistory, updater(prevHistory.present)));
  }, []);

  const handleSelectPreset = (presetId: string) => {
    const found = KIT_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setActivePresetId(found.id);
    setSelected(null);
    setHistory((prev) => pushHistory(prev, cloneDesign(found.design)));
  };

  const handleUndo = useCallback(() => {
    setHistory((prev) => undoHistory(prev));
  }, []);

  const handleRedo = useCallback(() => {
    setHistory((prev) => redoHistory(prev));
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleUndo, handleRedo]);

  const handleUpdateLogo = (id: string, patch: Partial<LogoLayer>) => {
    updateDesign((prev) => ({
      ...prev,
      logos: prev.logos.map((l) => (l.id === id ? { ...l, ...patch } : l)),
    }));
  };

  const handleUpdateLogoPosition = (id: string, x: number, y: number) => {
    setHistory((prevHistory) => ({
      ...prevHistory,
      present: {
        ...prevHistory.present,
        logos: prevHistory.present.logos.map((l) =>
          l.id === id ? { ...l, x, y } : l
        ),
      },
    }));
  };

  const handleUpdateTypographyPosition = (
    target: 'back-name' | 'back-number' | 'front-number',
    coords: { x?: number; y?: number }
  ) => {
    setHistory((prevHistory) => {
      const t = prevHistory.present.typography;
      const nextT = { ...t };
      if (target === 'back-name' && coords.y !== undefined) {
        nextT.backNameY = coords.y;
      } else if (target === 'back-number' && coords.y !== undefined) {
        nextT.backNumberY = coords.y;
      } else if (target === 'front-number') {
        if (coords.x !== undefined) nextT.frontNumberX = coords.x;
        if (coords.y !== undefined) nextT.frontNumberY = coords.y;
      }
      return {
        ...prevHistory,
        present: {
          ...prevHistory.present,
          typography: nextT,
        },
      };
    });
  };

  const handleDeleteLogo = (id: string) => {
    updateDesign((prev) => ({
      ...prev,
      logos: prev.logos.filter((l) => l.id !== id),
    }));
    if (selected?.kind === 'logo' && selected.id === id) {
      setSelected(null);
    }
  };

  const handleEditTypography = useCallback((target: TypographyFocusTarget) => {
    setActiveTab('typography');
    setFocusTextSignal({ target, nonce: Date.now() });
    if (target !== 'shorts-number') {
      setSelected({ kind: target });
    }
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setMobilePanel('tools');
    }
  }, []);

  const showJersey = garmentFocus !== 'shorts';
  const showShorts = design.shorts.enabled && garmentFocus !== 'jersey';
  const isLongPants = design.shorts.cut === 'training-pants';
  const shortsAspectClass = isLongPants ? 'aspect-[500/560]' : 'aspect-[500/320]';
  const isMobileCompact = mobilePanel !== 'canvas';

  const jerseyWidthClass = isMobileCompact
    ? viewMode === 'split'
      ? showShorts
        ? isLongPants
          ? 'w-[72px] sm:w-[92px] lg:w-[245px] xl:w-[270px] aspect-[500/620]'
          : 'w-[86px] sm:w-[112px] lg:w-[245px] xl:w-[270px] aspect-[500/620]'
        : 'w-[126px] sm:w-[165px] lg:w-[300px] xl:w-[330px] aspect-[500/620]'
      : showShorts
        ? isLongPants
          ? 'w-[82px] sm:w-[104px] lg:w-[290px] xl:w-[310px] aspect-[500/620]'
          : 'w-[96px] sm:w-[125px] lg:w-[290px] xl:w-[310px] aspect-[500/620]'
        : 'w-[138px] sm:w-[180px] lg:w-[390px] xl:w-[420px] aspect-[500/620]'
    : viewMode === 'split'
      ? showShorts
        ? isLongPants
          ? 'w-[138px] sm:w-[225px] xl:w-[270px] aspect-[500/620]'
          : 'w-[154px] sm:w-[245px] xl:w-[270px] aspect-[500/620]'
        : 'w-[162px] sm:w-[300px] xl:w-[330px] aspect-[500/620]'
      : showShorts
        ? isLongPants
          ? 'w-[190px] sm:w-[290px] xl:w-[310px] aspect-[500/620]'
          : 'w-[218px] sm:w-[290px] xl:w-[310px] aspect-[500/620]'
        : 'w-[265px] sm:w-[390px] xl:w-[420px] aspect-[500/620]';

  const shortsWidthClass = isMobileCompact
    ? garmentFocus === 'shorts'
      ? viewMode === 'split'
        ? isLongPants
          ? 'w-[128px] sm:w-[160px] lg:w-[275px] xl:w-[300px] aspect-[500/560]'
          : 'w-[152px] sm:w-[210px] lg:w-[295px] xl:w-[325px] aspect-[500/320]'
        : isLongPants
          ? 'w-[144px] sm:w-[185px] lg:w-[320px] xl:w-[350px] aspect-[500/560]'
          : 'w-[205px] sm:w-[270px] lg:w-[370px] xl:w-[410px] aspect-[500/320]'
      : viewMode === 'split'
        ? isLongPants
          ? `w-[72px] sm:w-[92px] lg:w-[245px] xl:w-[270px] ${shortsAspectClass}`
          : `w-[86px] sm:w-[112px] lg:w-[245px] xl:w-[270px] ${shortsAspectClass}`
        : isLongPants
          ? `w-[82px] sm:w-[104px] lg:w-[290px] xl:w-[310px] ${shortsAspectClass}`
          : `w-[96px] sm:w-[125px] lg:w-[290px] xl:w-[310px] ${shortsAspectClass}`
    : garmentFocus === 'shorts'
      ? viewMode === 'split'
        ? isLongPants
          ? 'w-[156px] sm:w-[275px] xl:w-[300px] aspect-[500/560]'
          : 'w-[162px] sm:w-[295px] xl:w-[325px] aspect-[500/320]'
        : isLongPants
          ? 'w-[235px] sm:w-[320px] xl:w-[350px] aspect-[500/560]'
          : 'w-[285px] sm:w-[370px] xl:w-[410px] aspect-[500/320]'
      : viewMode === 'split'
        ? isLongPants
          ? `w-[138px] sm:w-[225px] xl:w-[270px] ${shortsAspectClass}`
          : `w-[154px] sm:w-[245px] xl:w-[270px] ${shortsAspectClass}`
        : isLongPants
          ? `w-[190px] sm:w-[290px] xl:w-[310px] ${shortsAspectClass}`
          : `w-[218px] sm:w-[290px] xl:w-[310px] ${shortsAspectClass}`;

  return (
    <div className="h-dvh w-full overflow-hidden flex flex-col bg-[#0B0F17] text-slate-100">
      <TopBar
        lang={lang}
        onChangeLang={setLang}
        activePresetId={activePresetId}
        onSelectPreset={handleSelectPreset}
        projectName={design.spec.projectName}
        onChangeProjectName={(name) =>
          updateDesign((prev) => ({
            ...prev,
            spec: { ...prev.spec, projectName: name },
          }))
        }
        viewMode={viewMode}
        onChangeViewMode={setViewMode}
        canUndo={canUndo(history)}
        canRedo={canRedo(history)}
        onUndo={handleUndo}
        onRedo={handleRedo}
        zoom={zoom}
        onChangeZoom={setZoom}
        onOpenExport={() => setExportOpen(true)}
      />

      {/* Mobile workspace switcher */}
      <div className="lg:hidden flex items-center border-b border-white/[0.08] bg-[#111827] px-3 py-1.5 gap-1.5 shrink-0">
        <button
          type="button"
          onClick={() => setMobilePanel('tools')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
            mobilePanel === 'tools' ? 'bg-blue-600 text-white' : 'text-slate-300'
          }`}
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>{t.mobileTools}</span>
        </button>
        <button
          type="button"
          onClick={() => setMobilePanel('canvas')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
            mobilePanel === 'canvas' ? 'bg-blue-600 text-white' : 'text-slate-300'
          }`}
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span>{t.mobileCanvas}</span>
        </button>
        <button
          type="button"
          onClick={() => setMobilePanel('inspector')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
            mobilePanel === 'inspector' ? 'bg-blue-600 text-white' : 'text-slate-300'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>{t.mobileInspector}</span>
        </button>
      </div>

      {/* Main 3-Pane Studio Workspace (Mobile: persistent preview on top + active panel below; Desktop: 3 columns) */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
        {/* Left Sidebar */}
        <div
          className={`order-2 lg:order-1 ${
            mobilePanel === 'tools'
              ? 'flex flex-1 min-h-0 w-full lg:flex-none lg:w-auto lg:h-full'
              : 'hidden lg:flex lg:h-full'
          } shrink-0`}
        >
          <LeftSidebar
            lang={lang}
            activeTab={activeTab}
            onChangeTab={setActiveTab}
            design={design}
            onUpdateDesign={updateDesign}
            selected={selected}
            onSelect={setSelected}
            focusTextSignal={focusTextSignal}
          />
        </div>

        {/* Center Interactive SVG Canvas (always visible on mobile!) */}
        <main
          className={`order-1 lg:order-2 flex ${
            isMobileCompact
              ? 'h-[35dvh] min-h-[215px] max-h-[300px] shrink-0 border-b border-white/[0.1] lg:h-auto lg:min-h-0 lg:max-h-none lg:border-b-0 lg:flex-1'
              : 'flex-1 min-h-0'
          } min-w-0 studio-grid-bg relative flex-col overflow-auto`}
          onClick={() => setSelected(null)}
        >
          {/* Preview Controls: Mobile View Switcher + Garment Focus + Expand/Collapse */}
          <div
            className="px-2.5 pt-2 pb-0.5 lg:px-4 lg:pt-3.5 lg:pb-0 flex items-center justify-between lg:justify-center gap-1.5 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile View Switcher (Depan / Belakang / Ganda) */}
            <div
              role="group"
              aria-label={t.viewGroupAria}
              className="flex md:hidden items-center p-0.5 bg-slate-900/90 border border-white/10 rounded-lg shrink-0"
            >
              {(
                [
                  { id: 'front', label: t.viewFrontShort },
                  { id: 'back', label: t.viewBackShort },
                  { id: 'split', label: t.viewSplitShort },
                ] as Array<{ id: ViewMode; label: string }>
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setViewMode(item.id)}
                  className={`px-1.5 py-1 text-[10px] font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    viewMode === item.id
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {design.shorts.enabled && (
              <div
                role="group"
                aria-label={t.garmentFocusAria}
                className="flex items-center p-0.5 bg-slate-900/90 border border-white/10 rounded-lg shrink-0"
              >
                {(
                  [
                    { id: 'full', label: t.focusFull },
                    { id: 'jersey', label: t.focusJersey },
                    { id: 'shorts', label: t.focusShorts },
                  ] as Array<{ id: GarmentFocus; label: string }>
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setGarmentFocus(item.id)}
                    className={`px-1.5 sm:px-2.5 lg:px-3 py-1 lg:py-1.5 text-[10px] sm:text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      garmentFocus === item.id
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() =>
                setMobilePanel(mobilePanel === 'canvas' ? 'tools' : 'canvas')
              }
              title={
                mobilePanel === 'canvas'
                  ? t.mobileCompactPreview
                  : t.mobileExpandPreview
              }
              aria-label={
                mobilePanel === 'canvas'
                  ? t.mobileCompactPreview
                  : t.mobileExpandPreview
              }
              className="flex lg:hidden items-center justify-center p-1.5 rounded-lg bg-slate-900/90 border border-white/10 text-slate-300 hover:text-white shrink-0 cursor-pointer"
            >
              {mobilePanel === 'canvas' ? (
                <Minimize2 className="w-3.5 h-3.5" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {/* Jersey & Shorts Stage */}
          <div
            className={`flex-1 flex flex-col items-center ${
              isMobileCompact ? 'p-1.5 lg:p-6' : 'p-3 sm:p-4 md:p-6'
            }`}
          >
            <div
              className={`my-auto flex flex-row items-center justify-center ${
                isMobileCompact ? 'gap-3 sm:gap-6 md:gap-10' : 'gap-3 sm:gap-6 md:gap-10'
              } transition-transform duration-150 origin-center`}
              style={{ transform: `scale(${zoom})` }}
            >
              {(viewMode === 'front' || viewMode === 'split') && (
                <div className="flex flex-col items-center gap-1 lg:gap-2">
                  {showJersey && (
                    <div className={jerseyWidthClass}>
                      <JerseyRenderer
                        design={design}
                        side="front"
                        selected={selected}
                        onSelect={setSelected}
                        onUpdateLogoPosition={handleUpdateLogoPosition}
                        onUpdateTypographyPosition={handleUpdateTypographyPosition}
                        onEditTypography={handleEditTypography}
                      />
                    </div>
                  )}
                  {showShorts && (
                    <div className={shortsWidthClass}>
                      <ShortsRenderer
                        design={design}
                        side="front"
                        onEditShortsNumber={() => handleEditTypography('shorts-number')}
                      />
                    </div>
                  )}
                  <span className="mt-0.5 lg:mt-1 text-[10px] lg:text-xs font-medium text-slate-400">
                    {t.canvasFrontCaption}
                  </span>
                </div>
              )}

              {(viewMode === 'back' || viewMode === 'split') && (
                <div className="flex flex-col items-center gap-1 lg:gap-2">
                  {showJersey && (
                    <div className={jerseyWidthClass}>
                      <JerseyRenderer
                        design={design}
                        side="back"
                        selected={selected}
                        onSelect={setSelected}
                        onUpdateLogoPosition={handleUpdateLogoPosition}
                        onUpdateTypographyPosition={handleUpdateTypographyPosition}
                        onEditTypography={handleEditTypography}
                      />
                    </div>
                  )}
                  {showShorts && (
                    <div className={shortsWidthClass}>
                      <ShortsRenderer design={design} side="back" />
                    </div>
                  )}
                  <span className="mt-0.5 lg:mt-1 text-[10px] lg:text-xs font-medium text-slate-400">
                    {t.canvasBackCaption}
                  </span>
                </div>
              )}
            </div>
          </div>
        </main>

        {/* Right Sidebar */}
        <div
          className={`order-3 lg:order-3 ${
            mobilePanel === 'inspector'
              ? 'flex flex-1 min-h-0 w-full lg:flex-none lg:w-auto lg:h-full'
              : 'hidden lg:flex lg:h-full'
          } shrink-0`}
        >
          <RightSidebar
            lang={lang}
            design={design}
            selected={selected}
            onSelect={setSelected}
            onUpdateLogo={handleUpdateLogo}
            onDeleteLogo={handleDeleteLogo}
            onUpdateTypography={(patch) =>
              updateDesign((prev) => ({
                ...prev,
                typography: { ...prev.typography, ...patch },
              }))
            }
            onUpdateShorts={(patch) =>
              updateDesign((prev) => ({
                ...prev,
                shorts: { ...prev.shorts, ...patch },
              }))
            }
            onOpenTypographyTab={() => handleEditTypography('back-name')}
          />
        </div>
      </div>

      <ExportModal
        lang={lang}
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        design={design}
        onChangeProjectName={(name) =>
          updateDesign((prev) => ({
            ...prev,
            spec: { ...prev.spec, projectName: name },
          }))
        }
      />
    </div>
  );
}
