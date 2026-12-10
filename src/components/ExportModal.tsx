import React, { useEffect, useRef, useState } from 'react';
import { Download, FileSpreadsheet, Image as ImageIcon, X } from 'lucide-react';
import {
  COLLAR_OPTIONS,
  CUT_OPTIONS,
  SHORTS_CUT_OPTIONS,
  SPORT_OPTIONS,
} from '../data/presets';
import {
  type AppLanguage,
  EN_COLLAR_LABELS,
  EN_CUT_TEXT,
  EN_PRINT_METHODS,
  EN_SHORTS_CUT_TEXT,
  EN_SPORT_TEXT,
  UI_STRINGS,
} from '../i18n/translations';
import type { KitDesign } from '../types/kit';
import { formatRgbString, normalizeHex } from '../utils/color';
import {
  exportJerseyPng,
  exportTechPackPdf,
  type PngBackground,
  type PngExportView,
} from '../utils/exporter';
import { JerseyRenderer } from './JerseyRenderer';
import { ShortsRenderer } from './ShortsRenderer';

interface ExportModalProps {
  lang: AppLanguage;
  open: boolean;
  onClose: () => void;
  design: KitDesign;
  onChangeProjectName: (name: string) => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  lang,
  open,
  onClose,
  design,
  onChangeProjectName,
}) => {
  const [tab, setTab] = useState<'png' | 'pdf'>('png');
  const [pngView, setPngView] = useState<PngExportView>('split');
  const [pngBg, setPngBg] = useState<PngBackground>('transparent');
  const [pngScale, setPngScale] = useState<2 | 3>(2);
  const [includeShorts, setIncludeShorts] = useState<boolean>(design.shorts.enabled);
  const [includeHeaderLabel, setIncludeHeaderLabel] = useState<boolean>(true);
  const [busy, setBusy] = useState(false);

  const frontSvgRef = useRef<SVGSVGElement | null>(null);
  const backSvgRef = useRef<SVGSVGElement | null>(null);
  const frontShortsSvgRef = useRef<SVGSVGElement | null>(null);
  const backShortsSvgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const t = UI_STRINGS[lang];

  const sportLabel =
    lang === 'en'
      ? EN_SPORT_TEXT[design.sport]?.label ?? design.sport
      : SPORT_OPTIONS.find((s) => s.id === design.sport)?.label ?? design.sport;
  const cutLabel =
    lang === 'en'
      ? EN_CUT_TEXT[design.cut]?.label ?? design.cut
      : CUT_OPTIONS.find((c) => c.id === design.cut)?.label ?? design.cut;
  const shortsCutLabel =
    lang === 'en'
      ? EN_SHORTS_CUT_TEXT[design.shorts.cut]?.label ?? design.shorts.cut
      : SHORTS_CUT_OPTIONS.find((c) => c.id === design.shorts.cut)?.label ??
        design.shorts.cut;
  const collarLabel =
    lang === 'en'
      ? EN_COLLAR_LABELS[design.collar] ?? design.collar
      : COLLAR_OPTIONS.find((c) => c.id === design.collar)?.label ?? design.collar;
  const printMethodLabel =
    lang === 'en'
      ? EN_PRINT_METHODS[design.spec.printMethod] ?? design.spec.printMethod
      : design.spec.printMethod;

  const firstPat = design.patterns[0];
  const colorPalette = [
    { label: t.palTopBase, hex: design.colors.base },
    { label: t.palPattern1, hex: firstPat?.primaryColor ?? design.colors.pattern1 },
    { label: t.palPattern2, hex: firstPat?.secondaryColor ?? design.colors.pattern2 },
    { label: t.palCollarCuff, hex: design.colors.collar },
    { label: t.palBottomBase, hex: design.colors.shortsBase },
    { label: t.palBottomWaist, hex: design.colors.shortsWaistband },
  ];

  const showShortsInPreview = design.shorts.enabled && (tab === 'pdf' || includeShorts);

  const handleDownloadPng = async () => {
    setBusy(true);
    try {
      await exportJerseyPng({
        lang,
        design,
        frontSvg: frontSvgRef.current,
        backSvg: backSvgRef.current,
        frontShortsSvg: frontShortsSvgRef.current,
        backShortsSvg: backShortsSvgRef.current,
        includeShorts: design.shorts.enabled && includeShorts,
        includeHeaderLabel,
        view: pngView,
        background: pngBg,
        scale: pngScale,
        projectName: design.spec.projectName,
      });
    } finally {
      setBusy(false);
    }
  };

  const handleDownloadPdf = async () => {
    setBusy(true);
    try {
      await exportTechPackPdf({
        lang,
        design,
        frontSvg: frontSvgRef.current,
        backSvg: backSvgRef.current,
        frontShortsSvg: frontShortsSvgRef.current,
        backShortsSvg: backShortsSvgRef.current,
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
    >
      <div className="w-full max-w-4xl bg-[#111827] border border-white/10 rounded-xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between">
          <div>
            <h2 id="export-modal-title" className="text-base font-bold text-white">
              {t.exportModalTitle}
            </h2>
            <p className="text-xs text-slate-400">
              {t.exportModalSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeExportModalAria}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="px-6 pt-3 border-b border-white/[0.08] flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTab('png')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors ${
              tab === 'png'
                ? 'border-blue-500 text-blue-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>{t.exportTabPng}</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('pdf')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors ${
              tab === 'pdf'
                ? 'border-blue-500 text-blue-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>{t.exportTabPdf}</span>
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Preview Blueprint */}
          <div className="lg:col-span-7">
            <div
              className={`rounded-xl border border-white/10 p-4 flex flex-col items-center justify-center gap-3 min-h-[320px] ${
                tab === 'png' && pngBg === 'light'
                  ? 'bg-slate-100'
                  : tab === 'png' && pngBg === 'dark'
                    ? 'bg-slate-950'
                    : 'bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:14px_14px] bg-slate-900'
              }`}
            >
              {(tab === 'pdf' || includeHeaderLabel) && (
                <div className="w-full max-w-md px-4 py-2 rounded-lg bg-[#0F172A] border border-white/15 text-center">
                  <div className="text-xs font-bold text-white truncate">
                    {design.spec.projectName || 'ProKit Custom Jersey'}
                  </div>
                  <div className="text-[10px] text-slate-400 truncate">
                    {sportLabel} · {cutLabel} · {collarLabel} · {design.spec.material}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-center gap-5 w-full">
                <div
                  className={
                    tab === 'png' && pngView === 'back'
                      ? 'hidden'
                      : tab === 'png' && pngView === 'front'
                        ? 'w-44 flex flex-col items-center gap-2'
                        : 'w-36 flex flex-col items-center gap-2'
                  }
                >
                  <JerseyRenderer design={design} side="front" readOnly svgRef={frontSvgRef} />
                  {showShortsInPreview && (
                    <div className="w-full">
                      <ShortsRenderer design={design} side="front" svgRef={frontShortsSvgRef} />
                    </div>
                  )}
                  <p className="text-center text-[11px] font-medium text-slate-400">
                    {t.canvasFrontCaption}
                  </p>
                </div>
                <div
                  className={
                    tab === 'png' && pngView === 'front'
                      ? 'hidden'
                      : tab === 'png' && pngView === 'back'
                        ? 'w-44 flex flex-col items-center gap-2'
                        : 'w-36 flex flex-col items-center gap-2'
                  }
                >
                  <JerseyRenderer design={design} side="back" readOnly svgRef={backSvgRef} />
                  {showShortsInPreview && (
                    <div className="w-full">
                      <ShortsRenderer design={design} side="back" svgRef={backShortsSvgRef} />
                    </div>
                  )}
                  <p className="text-center text-[11px] font-medium text-slate-400">
                    {t.canvasBackCaption}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Controls / Tech Pack Spec Preview */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-3 rounded-lg bg-slate-900/90 border border-white/10">
              <label
                htmlFor="export-jersey-name"
                className="block text-[11px] font-semibold text-slate-200 mb-1"
              >
                {t.exportKitNameLabel}
              </label>
              <input
                id="export-jersey-name"
                type="text"
                value={design.spec.projectName}
                onChange={(e) => onChangeProjectName(e.target.value)}
                placeholder={t.exportKitNamePlaceholder}
                className="w-full px-2.5 py-1.5 text-xs bg-slate-950 border border-white/15 rounded-md text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            {tab === 'png' ? (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-200 mb-2">
                    {t.pngSideLabel}
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { id: 'front', label: t.pngSideFront },
                        { id: 'back', label: t.pngSideBack },
                        { id: 'split', label: t.pngSideSplit },
                      ] as Array<{ id: PngExportView; label: string }>
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPngView(opt.id)}
                        className={`py-2 px-2 rounded-lg text-xs font-medium border transition-colors ${
                          pngView === opt.id
                            ? 'bg-blue-600/20 border-blue-500 text-white'
                            : 'bg-slate-900 border-white/10 text-slate-300'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-900/70 border border-white/[0.08] cursor-pointer">
                  <span className="text-xs text-slate-200">{t.includeHeaderLabelCheck}</span>
                  <input
                    type="checkbox"
                    checked={includeHeaderLabel}
                    onChange={(e) => setIncludeHeaderLabel(e.target.checked)}
                    className="w-4 h-4 accent-blue-600"
                  />
                </label>

                {design.shorts.enabled && (
                  <label className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-900/70 border border-white/[0.08] cursor-pointer">
                    <span className="text-xs text-slate-200">{t.includeShortsCheck}</span>
                    <input
                      type="checkbox"
                      checked={includeShorts}
                      onChange={(e) => setIncludeShorts(e.target.checked)}
                      className="w-4 h-4 accent-blue-600"
                    />
                  </label>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-200 mb-2">
                    {t.pngBackgroundLabel}
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { id: 'transparent', label: t.bgTransparent },
                        { id: 'dark', label: t.bgDark },
                        { id: 'light', label: t.bgLight },
                      ] as Array<{ id: PngBackground; label: string }>
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setPngBg(opt.id)}
                        className={`py-2 px-2 rounded-lg text-xs font-medium border transition-colors ${
                          pngBg === opt.id
                            ? 'bg-blue-600/20 border-blue-500 text-white'
                            : 'bg-slate-900 border-white/10 text-slate-300'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-200 mb-2">
                    {t.pngResolutionLabel}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPngScale(2)}
                      className={`py-2 px-3 rounded-lg text-xs font-medium border ${
                        pngScale === 2
                          ? 'bg-blue-600/20 border-blue-500 text-white'
                          : 'bg-slate-900 border-white/10 text-slate-300'
                      }`}
                    >
                      {t.dpi2x}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPngScale(3)}
                      className={`py-2 px-3 rounded-lg text-xs font-medium border ${
                        pngScale === 3
                          ? 'bg-blue-600/20 border-blue-500 text-white'
                          : 'bg-slate-900 border-white/10 text-slate-300'
                      }`}
                    >
                      {t.dpi3x}
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={busy}
                  onClick={handleDownloadPng}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>{busy ? t.preparingPngBtn : t.downloadPngBtn}</span>
                </button>
              </>
            ) : (
              <>
                <div className="p-3.5 rounded-lg bg-slate-900/80 border border-white/[0.08] space-y-2 text-xs">
                  <div className="font-semibold text-white">
                    {t.techPackSummaryTitle}
                  </div>
                  <div className="grid grid-cols-2 gap-y-1 text-[11px]">
                    <span className="text-slate-400">{t.summaryProject}</span>
                    <span className="text-slate-100 truncate">{design.spec.projectName}</span>
                    <span className="text-slate-400">{t.summarySport}</span>
                    <span className="text-slate-100">{sportLabel}</span>
                    <span className="text-slate-400">{t.summaryTop}</span>
                    <span className="text-slate-100 truncate">
                      {cutLabel} · {collarLabel}
                    </span>
                    <span className="text-slate-400">{t.summaryBottom}</span>
                    <span className="text-slate-100 truncate">
                      {design.shorts.enabled ? shortsCutLabel : t.summaryTopOnly}
                    </span>
                    <span className="text-slate-400">{t.summaryFabricPrint}</span>
                    <span className="text-slate-100 truncate">
                      {design.spec.material} · {printMethodLabel}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-semibold text-slate-200">
                    {t.officialPaletteHeading}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {colorPalette.map((item) => {
                      const hex = normalizeHex(item.hex);
                      return (
                        <div
                          key={item.label}
                          className="flex items-center gap-2.5 p-2 rounded-lg bg-slate-900 border border-white/[0.06]"
                        >
                          <span
                            className="w-6 h-6 rounded border border-white/20 shrink-0"
                            style={{ backgroundColor: hex }}
                          />
                          <div className="min-w-0 flex-1">
                            <div className="text-[11px] font-medium text-slate-200 truncate">
                              {item.label}
                            </div>
                            <div className="text-[10px] font-mono-tech text-slate-400 leading-tight">
                              <div>{hex}</div>
                              <div>{formatRgbString(hex)}</div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  disabled={busy}
                  onClick={handleDownloadPdf}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>{busy ? t.creatingPdfBtn : t.downloadPdfBtn}</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
