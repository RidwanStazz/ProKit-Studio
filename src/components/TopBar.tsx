import React from 'react';
import {
  Download,
  Redo2,
  Shirt,
  Undo2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { KIT_PRESETS } from '../data/presets';
import {
  type AppLanguage,
  EN_PRESET_LABELS,
  UI_STRINGS,
} from '../i18n/translations';
import type { ViewMode } from '../types/kit';

interface TopBarProps {
  lang: AppLanguage;
  onChangeLang: (lang: AppLanguage) => void;
  activePresetId: string;
  onSelectPreset: (presetId: string) => void;
  projectName: string;
  onChangeProjectName: (name: string) => void;
  viewMode: ViewMode;
  onChangeViewMode: (mode: ViewMode) => void;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  zoom: number;
  onChangeZoom: (nextZoom: number) => void;
  onOpenExport: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  lang,
  onChangeLang,
  activePresetId,
  onSelectPreset,
  projectName,
  onChangeProjectName,
  viewMode,
  onChangeViewMode,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  zoom,
  onChangeZoom,
  onOpenExport,
}) => {
  const t = UI_STRINGS[lang];

  return (
    <header className="shrink-0 bg-[#111827] border-b border-white/[0.08]">
      <div className="h-12 md:h-14 px-3 sm:px-4 flex items-center justify-between gap-2 sm:gap-3">
        {/* Left: Brand & Desktop Template Preset Switcher */}
        <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1 overflow-hidden">
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
              <Shirt className="w-4 h-4" />
            </div>
            <span className="text-xs sm:text-sm font-bold tracking-tight text-white whitespace-nowrap">
              ProKit Studio
            </span>
          </div>

          <div className="h-5 w-px bg-white/10 shrink-0 hidden md:block" />

          <div className="hidden md:flex items-center gap-1.5 min-w-0 shrink">
            <label htmlFor="preset-select" className="text-xs text-slate-400 whitespace-nowrap hidden 2xl:inline">
              {t.presetLabel}
            </label>
            <select
              id="preset-select"
              aria-label={t.presetAria}
              value={activePresetId}
              onChange={(e) => onSelectPreset(e.target.value)}
              className="w-full max-w-[162px] truncate bg-slate-900 border border-white/10 text-slate-100 text-xs font-medium rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              {KIT_PRESETS.map((preset) => (
                <option key={preset.id} value={preset.id}>
                  {lang === 'en' ? EN_PRESET_LABELS[preset.id] ?? preset.label : preset.label}
                </option>
              ))}
            </select>
          </div>

          <div className="hidden lg:flex items-center gap-1.5 min-w-0 flex-1 max-w-[215px]">
            <label htmlFor="topbar-jersey-name" className="text-xs text-slate-400 whitespace-nowrap shrink-0">
              <span className="hidden 2xl:inline">{t.jerseyNameLabelFull}</span>
              <span className="2xl:hidden">{t.jerseyNameLabelShort}</span>
            </label>
            <input
              id="topbar-jersey-name"
              type="text"
              value={projectName}
              onChange={(e) => onChangeProjectName(e.target.value)}
              placeholder={t.jerseyNamePlaceholder}
              className="w-full min-w-[90px] bg-slate-900 border border-white/10 text-slate-100 text-xs font-medium rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-blue-500 truncate"
            />
          </div>
        </div>

        {/* Center: View Switcher + History + Zoom (Desktop/Tablet) */}
        <div className="hidden md:flex items-center gap-2 xl:gap-2.5 shrink-0">
          <div
            role="group"
            aria-label={t.viewGroupAria}
            className="flex items-center p-0.5 bg-slate-900 border border-white/10 rounded-lg shrink-0"
          >
            {(
              [
                { id: 'front', label: t.viewFront },
                { id: 'back', label: t.viewBack },
                { id: 'split', label: t.viewSplit },
              ] as Array<{ id: ViewMode; label: string }>
            ).map((item) => {
              const active = viewMode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeViewMode(item.id)}
                  className={`px-2.5 xl:px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="h-5 w-px bg-white/10 shrink-0" />

          <div className="flex items-center gap-0.5 shrink-0">
            <button
              type="button"
              onClick={onUndo}
              disabled={!canUndo}
              title={t.undoTitle}
              aria-label={t.undoAria}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.06] disabled:opacity-35 disabled:pointer-events-none transition-colors"
            >
              <Undo2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onRedo}
              disabled={!canRedo}
              title={t.redoTitle}
              aria-label={t.redoAria}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.06] disabled:opacity-35 disabled:pointer-events-none transition-colors"
            >
              <Redo2 className="w-4 h-4" />
            </button>
          </div>

          <div className="hidden lg:flex items-center gap-1 bg-slate-900 border border-white/10 rounded-lg px-1.5 py-0.5 shrink-0">
            <button
              type="button"
              onClick={() => onChangeZoom(Math.max(0.6, +(zoom - 0.1).toFixed(2)))}
              aria-label={t.zoomOutAria}
              className="p-1.5 text-slate-300 hover:text-white rounded"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onChangeZoom(1)}
              aria-label={t.zoomResetAria}
              className="px-1.5 text-xs font-mono-tech text-slate-200 hover:text-white min-w-[44px] text-center"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={() => onChangeZoom(Math.min(1.5, +(zoom + 0.1).toFixed(2)))}
              aria-label={t.zoomInAria}
              className="p-1.5 text-slate-300 hover:text-white rounded"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right: Mobile History + Language Switcher (ID / EN) + Primary Export Action */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div className="flex md:hidden items-center gap-0.5 shrink-0">
            <button
              type="button"
              onClick={onUndo}
              disabled={!canUndo}
              title={t.undoTitle}
              aria-label={t.undoAria}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.06] disabled:opacity-35 disabled:pointer-events-none transition-colors"
            >
              <Undo2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onRedo}
              disabled={!canRedo}
              title={t.redoTitle}
              aria-label={t.redoAria}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.06] disabled:opacity-35 disabled:pointer-events-none transition-colors"
            >
              <Redo2 className="w-3.5 h-3.5" />
            </button>
          </div>

          <div
            role="group"
            aria-label={t.langSwitcherAria}
            className="flex items-center p-0.5 bg-slate-900 border border-white/10 rounded-lg shrink-0"
          >
            {(
              [
                { id: 'id', label: 'ID', title: 'Bahasa Indonesia' },
                { id: 'en', label: 'EN', title: 'English' },
              ] as Array<{ id: AppLanguage; label: string; title: string }>
            ).map((item) => {
              const active = lang === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  title={item.title}
                  aria-pressed={active}
                  onClick={() => onChangeLang(item.id)}
                  className={`px-2 py-1 md:py-1.5 text-[11px] font-bold tracking-wide rounded-md transition-colors cursor-pointer ${
                    active
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenExport}
            className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 md:py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 md:w-4 md:h-4" />
            <span className="hidden sm:inline">{t.exportBtnFull}</span>
            <span className="sm:hidden">{t.exportBtnShort}</span>
          </button>
        </div>
      </div>

      {/* Mobile Secondary Bar: Readable Template Switcher & Kit Name */}
      <div className="flex md:hidden items-center gap-2 px-3 pb-2">
        <select
          aria-label={t.presetAria}
          value={activePresetId}
          onChange={(e) => onSelectPreset(e.target.value)}
          className="flex-1 min-w-0 bg-slate-900 border border-white/10 text-slate-100 text-xs font-medium rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-blue-500 cursor-pointer truncate"
        >
          {KIT_PRESETS.map((preset) => (
            <option key={preset.id} value={preset.id}>
              {lang === 'en' ? EN_PRESET_LABELS[preset.id] ?? preset.label : preset.label}
            </option>
          ))}
        </select>
        <input
          type="text"
          aria-label={t.jerseyNameLabelFull}
          value={projectName}
          onChange={(e) => onChangeProjectName(e.target.value)}
          placeholder={t.jerseyNamePlaceholder}
          className="w-[42%] min-w-[115px] bg-slate-900 border border-white/10 text-slate-100 text-xs font-medium rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-blue-500 truncate"
        />
      </div>
    </header>
  );
};
