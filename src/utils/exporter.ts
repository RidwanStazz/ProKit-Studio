import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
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
import { getShortsViewHeight } from '../svg/shortsGeometry';
import type { KitDesign } from '../types/kit';
import { formatRgbString, normalizeHex } from './color';

export type PngExportView = 'front' | 'back' | 'split';
export type PngBackground = 'transparent' | 'dark' | 'light';

async function svgElementToCanvas(
  svgEl: SVGSVGElement,
  width: number,
  height: number
): Promise<HTMLCanvasElement> {
  const clone = svgEl.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttribute('width', String(width));
  clone.setAttribute('height', String(height));

  const serialized = new XMLSerializer().serializeToString(clone);
  const svgBlob = new Blob([serialized], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = (err) => reject(err);
      image.src = url;
    });

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(img, 0, 0, width, height);
    }
    return canvas;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function exportJerseyPng(params: {
  lang?: AppLanguage;
  design?: KitDesign;
  frontSvg: SVGSVGElement | null;
  backSvg: SVGSVGElement | null;
  frontShortsSvg?: SVGSVGElement | null;
  backShortsSvg?: SVGSVGElement | null;
  includeShorts?: boolean;
  includeHeaderLabel?: boolean;
  view: PngExportView;
  background: PngBackground;
  scale: 2 | 3;
  projectName: string;
}): Promise<void> {
  const {
    lang = 'id',
    design,
    frontSvg,
    backSvg,
    frontShortsSvg,
    backShortsSvg,
    includeShorts = false,
    includeHeaderLabel = true,
    view,
    background,
    scale,
    projectName,
  } = params;

  const t = UI_STRINGS[lang];
  const singleW = 500 * scale;
  const jerseyH = 620 * scale;
  const shortsH = getShortsViewHeight(design?.shorts.cut ?? 'standard') * scale;
  const kitGap = includeShorts ? 16 * scale : 0;
  const singleTotalH = jerseyH + (includeShorts ? shortsH + kitGap : 0);

  const colGap = 48 * scale;
  const pad = 36 * scale;
  const headerH = includeHeaderLabel ? 78 * scale : 0;

  const totalW =
    view === 'split' ? singleW * 2 + colGap + pad * 2 : singleW + pad * 2;
  const totalH = headerH + singleTotalH + pad * 2;

  const outCanvas = document.createElement('canvas');
  outCanvas.width = totalW;
  outCanvas.height = totalH;
  const ctx = outCanvas.getContext('2d');
  if (!ctx) return;

  if (background === 'dark') {
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, totalW, totalH);
  } else if (background === 'light') {
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, totalW, totalH);
  }

  if (includeHeaderLabel) {
    const titleText = (projectName || 'ProKit Custom Jersey').trim();
    const sportLabel = design
      ? lang === 'en'
        ? EN_SPORT_TEXT[design.sport]?.label ?? design.sport
        : SPORT_OPTIONS.find((s) => s.id === design.sport)?.label ?? design.sport
      : '';
    const cutLabel = design
      ? lang === 'en'
        ? EN_CUT_TEXT[design.cut]?.label ?? design.cut
        : CUT_OPTIONS.find((c) => c.id === design.cut)?.label ?? design.cut
      : '';
    const collarLabel = design
      ? lang === 'en'
        ? EN_COLLAR_LABELS[design.collar] ?? design.collar
        : COLLAR_OPTIONS.find((c) => c.id === design.collar)?.label ?? design.collar
      : '';
    const playerTag =
      design && (design.typography.showPlayerName || design.typography.showBackNumber)
        ? ` · ${design.typography.playerName || ''} #${design.typography.backNumber || ''}`.trim()
        : '';
    const subText = design
      ? `${sportLabel} · ${cutLabel} · ${collarLabel} · ${design.spec.material}${playerTag}`
      : t.pngDefaultSubtitle;

    const bannerX = pad;
    const bannerY = Math.round(pad * 0.65);
    const bannerW = totalW - pad * 2;
    const bannerH = 64 * scale;

    ctx.save();
    ctx.fillStyle = background === 'light' ? '#0F172A' : '#111827';
    ctx.strokeStyle = background === 'light' ? '#CBD5E1' : 'rgba(148, 163, 184, 0.35)';
    ctx.lineWidth = Math.max(1, 1.2 * scale);
    ctx.beginPath();
    ctx.roundRect(bannerX, bannerY, bannerW, bannerH, 10 * scale);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#F8FAFC';
    ctx.font = `700 ${21 * scale}px "Plus Jakarta Sans", Arial, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(titleText, totalW / 2, bannerY + 23 * scale, bannerW - 28 * scale);

    ctx.fillStyle = '#94A3B8';
    ctx.font = `500 ${11.5 * scale}px "Plus Jakarta Sans", Arial, sans-serif`;
    ctx.fillText(subText, totalW / 2, bannerY + 46 * scale, bannerW - 28 * scale);
    ctx.restore();
  }

  const contentTopY = pad + headerH;

  if (view === 'front' && frontSvg) {
    const c = await svgElementToCanvas(frontSvg, singleW, jerseyH);
    ctx.drawImage(c, pad, contentTopY);
    if (includeShorts && frontShortsSvg) {
      const cs = await svgElementToCanvas(frontShortsSvg, singleW, shortsH);
      ctx.drawImage(cs, pad, contentTopY + jerseyH + kitGap);
    }
  } else if (view === 'back' && backSvg) {
    const c = await svgElementToCanvas(backSvg, singleW, jerseyH);
    ctx.drawImage(c, pad, contentTopY);
    if (includeShorts && backShortsSvg) {
      const cs = await svgElementToCanvas(backShortsSvg, singleW, shortsH);
      ctx.drawImage(cs, pad, contentTopY + jerseyH + kitGap);
    }
  } else if (view === 'split') {
    if (frontSvg) {
      const cf = await svgElementToCanvas(frontSvg, singleW, jerseyH);
      ctx.drawImage(cf, pad, contentTopY);
    }
    if (includeShorts && frontShortsSvg) {
      const cfs = await svgElementToCanvas(frontShortsSvg, singleW, shortsH);
      ctx.drawImage(cfs, pad, contentTopY + jerseyH + kitGap);
    }
    if (backSvg) {
      const cb = await svgElementToCanvas(backSvg, singleW, jerseyH);
      ctx.drawImage(cb, pad + singleW + colGap, contentTopY);
    }
    if (includeShorts && backShortsSvg) {
      const cbs = await svgElementToCanvas(backShortsSvg, singleW, shortsH);
      ctx.drawImage(cbs, pad + singleW + colGap, contentTopY + jerseyH + kitGap);
    }
  }

  void html2canvas;

  const dataUrl = outCanvas.toDataURL('image/png');
  const safeName = (projectName || 'prokit-jersey')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = `${safeName || 'prokit-jersey'}-${view}-${scale}x.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export async function exportTechPackPdf(params: {
  lang?: AppLanguage;
  design: KitDesign;
  frontSvg: SVGSVGElement | null;
  backSvg: SVGSVGElement | null;
  frontShortsSvg?: SVGSVGElement | null;
  backShortsSvg?: SVGSVGElement | null;
}): Promise<void> {
  const {
    lang = 'id',
    design,
    frontSvg,
    backSvg,
    frontShortsSvg,
    backShortsSvg,
  } = params;

  const t = UI_STRINGS[lang];
  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });

  const pageW = 297;
  const pageH = 210;
  const margin = 12;

  pdf.setFillColor(255, 255, 255);
  pdf.rect(0, 0, pageW, pageH, 'F');

  // Header Band
  pdf.setFillColor(15, 23, 42);
  pdf.rect(0, 0, pageW, 24, 'F');

  pdf.setTextColor(255, 255, 255);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(14);
  pdf.text(t.pdfHeaderTitle, margin, 10.5);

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

  const dateStr = new Date().toLocaleDateString(lang === 'en' ? 'en-US' : 'id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9.5);
  pdf.setTextColor(203, 213, 225);
  pdf.text(
    t.pdfHeaderMeta(design.spec.projectName || t.unnamedProject, sportLabel, dateStr),
    margin,
    18
  );

  // Left Blueprint Box
  const blueprintX = margin;
  const blueprintY = 29;
  const blueprintW = 158;
  const blueprintH = 128;

  pdf.setDrawColor(203, 213, 225);
  pdf.setFillColor(248, 250, 252);
  pdf.roundedRect(blueprintX, blueprintY, blueprintW, blueprintH, 2, 2, 'FD');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(9);
  pdf.setTextColor(15, 23, 42);
  pdf.text(
    t.pdfBlueprintTitle(design.spec.projectName, design.shorts.enabled),
    blueprintX + 5,
    blueprintY + 7
  );

  const isLongPants = design.shorts.cut === 'training-pants';
  const jerseyW = design.shorts.enabled ? (isLongPants ? 46 : 56) : 72;
  const jerseyH = design.shorts.enabled ? (isLongPants ? 57 : 69) : 89;
  const frontX = blueprintX + (design.shorts.enabled ? (isLongPants ? 19 : 15) : 6);
  const backX = blueprintX + (design.shorts.enabled ? (isLongPants ? 91 : 86) : 80);

  if (frontSvg) {
    const frontCanvas = await svgElementToCanvas(frontSvg, 1000, 1240);
    pdf.addImage(frontCanvas.toDataURL('image/png'), 'PNG', frontX, blueprintY + 11, jerseyW, jerseyH);
  }
  if (backSvg) {
    const backCanvas = await svgElementToCanvas(backSvg, 1000, 1240);
    pdf.addImage(backCanvas.toDataURL('image/png'), 'PNG', backX, blueprintY + 11, jerseyW, jerseyH);
  }

  if (design.shorts.enabled) {
    const shortsW = isLongPants ? 46 : 56;
    const shortsH = isLongPants ? 51.5 : 36;
    const shortsPixelH = getShortsViewHeight(design.shorts.cut) * 2;
    const shortsY = blueprintY + 11 + jerseyH + 2;
    if (frontShortsSvg) {
      const fsc = await svgElementToCanvas(frontShortsSvg, 1000, shortsPixelH);
      pdf.addImage(fsc.toDataURL('image/png'), 'PNG', frontX, shortsY, shortsW, shortsH);
    }
    if (backShortsSvg) {
      const bsc = await svgElementToCanvas(backShortsSvg, 1000, shortsPixelH);
      pdf.addImage(bsc.toDataURL('image/png'), 'PNG', backX, shortsY, shortsW, shortsH);
    }
  }

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8);
  pdf.setTextColor(71, 85, 105);
  pdf.text(t.pdfFrontLabel, frontX + jerseyW / 2, blueprintY + 123, { align: 'center' });
  pdf.text(t.pdfBackLabel, backX + jerseyW / 2, blueprintY + 123, { align: 'center' });

  // Right Top Box: Spesifikasi Cutting & Bahan
  const rightX = blueprintX + blueprintW + 6;
  const rightW = pageW - rightX - margin;

  pdf.setDrawColor(203, 213, 225);
  pdf.setFillColor(255, 255, 255);
  pdf.roundedRect(rightX, blueprintY, rightW, 58, 2, 2, 'FD');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(9);
  pdf.setTextColor(15, 23, 42);
  pdf.text(t.pdfSpecBoxTitle, rightX + 5, blueprintY + 7);

  const detailTags = [
    design.showCuffs ? t.pdfDetailCuffs : null,
    design.showSidePanels ? t.pdfDetailMesh : null,
    design.showShoulderStripes ? t.pdfDetailShoulder : null,
    design.showHemTrim ? t.pdfDetailHem : null,
    design.frontZipper ? t.pdfDetailZipper : null,
  ].filter(Boolean);

  const specRows: Array<[string, string]> = [
    [t.pdfRowKitName, design.spec.projectName || t.unnamedProject],
    [t.pdfRowSport, sportLabel],
    [t.pdfRowTopCut, `${cutLabel} · ${collarLabel}`],
    [t.pdfRowBottomCut, design.shorts.enabled ? shortsCutLabel : t.pdfRowBottomTopOnly],
    [t.pdfRowDetails, detailTags.length ? detailTags.join(', ') : t.pdfRowDetailsPlain],
    [t.pdfRowFabricPrint, `${design.spec.material} · ${printMethodLabel}`],
  ];

  let rowY = blueprintY + 13.5;
  specRows.forEach(([label, val]) => {
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8);
    pdf.setTextColor(71, 85, 105);
    pdf.text(`${label}:`, rightX + 5, rowY);
    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(15, 23, 42);
    const wrapped = pdf.splitTextToSize(val, rightW - 38);
    pdf.text(wrapped[0] || val, rightX + 35, rowY);
    rowY += 6.8;
  });

  // Right Middle Box: Palet Warna Resmi (HEX + RGB)
  const paletteY = blueprintY + 61;
  pdf.setDrawColor(203, 213, 225);
  pdf.roundedRect(rightX, paletteY, rightW, 67, 2, 2, 'FD');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(9);
  pdf.setTextColor(15, 23, 42);
  pdf.text(t.pdfPaletteBoxTitle, rightX + 5, paletteY + 7);

  const firstPat = design.patterns[0];
  const colorList: Array<{ label: string; hex: string }> = [
    { label: t.palTopBase, hex: design.colors.base },
    { label: t.palPattern1, hex: firstPat?.primaryColor ?? design.colors.pattern1 },
    { label: t.palPattern2, hex: firstPat?.secondaryColor ?? design.colors.pattern2 },
    { label: t.palCollarCuff, hex: design.colors.collar },
    { label: t.palSleeves, hex: design.colors.sleeves },
    { label: t.palTopPanels, hex: design.colors.sidePanels },
    { label: t.palBottomBase, hex: design.colors.shortsBase },
    { label: t.palBottomWaist, hex: design.colors.shortsWaistband },
  ];

  colorList.forEach((item, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const cx = rightX + 5 + col * (rightW / 2 - 3);
    const cy = paletteY + 12.5 + row * 13;
    const hex = normalizeHex(item.hex);

    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    pdf.setFillColor(r, g, b);
    pdf.setDrawColor(148, 163, 184);
    pdf.roundedRect(cx, cy, 7.5, 7.5, 1, 1, 'FD');

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(7.5);
    pdf.setTextColor(15, 23, 42);
    pdf.text(item.label, cx + 10, cy + 3.1);

    pdf.setFont('courier', 'normal');
    pdf.setFontSize(6.8);
    pdf.setTextColor(71, 85, 105);
    pdf.text(`${hex} ${formatRgbString(hex)}`, cx + 10, cy + 7.2);
  });

  // Bottom Full-Width Box: Catatan Produksi & Rincian Ukuran
  const notesY = blueprintY + blueprintH + 5;
  const notesH = pageH - notesY - margin;
  pdf.setDrawColor(203, 213, 225);
  pdf.setFillColor(248, 250, 252);
  pdf.roundedRect(margin, notesY, pageW - margin * 2, notesH, 2, 2, 'FD');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(9);
  pdf.setTextColor(15, 23, 42);
  pdf.text(t.pdfNotesBoxTitle, margin + 5, notesY + 7);

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8.5);
  pdf.setTextColor(51, 65, 85);
  pdf.text(t.pdfSizeBreakdownPrefix, margin + 5, notesY + 14);
  pdf.setFont('helvetica', 'normal');
  pdf.setTextColor(15, 23, 42);
  pdf.text(design.spec.sizeBreakdown || '-', margin + 33, notesY + 14);

  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(51, 65, 85);
  pdf.text(t.pdfSpecialNotesPrefix, margin + 5, notesY + 20.5);
  pdf.setFont('helvetica', 'normal');
  pdf.setTextColor(15, 23, 42);
  const noteLines = pdf.splitTextToSize(
    design.spec.productionNotes || t.pdfNoExtraNotes,
    pageW - margin * 2 - 38
  );
  pdf.text(noteLines, margin + 35, notesY + 20.5);

  const rosterRows = (design.roster ?? []).filter(
    (r) => r.name.trim() || r.backNumber.trim()
  );
  if (rosterRows.length > 0) {
    pdf.addPage('a4', 'landscape');
    pdf.setFillColor(255, 255, 255);
    pdf.rect(0, 0, pageW, pageH, 'F');

    pdf.setFillColor(15, 23, 42);
    pdf.rect(0, 0, pageW, 22, 'F');
    pdf.setTextColor(255, 255, 255);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(13);
    pdf.text(t.pdfRosterTitle, margin, 10);
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(9);
    pdf.setTextColor(203, 213, 225);
    pdf.text(
      t.pdfRosterSub(design.spec.projectName || t.unnamedProject, rosterRows.length),
      margin,
      17
    );

    const drawHeader = (startY: number) => {
      pdf.setFillColor(241, 245, 249);
      pdf.setDrawColor(203, 213, 225);
      pdf.rect(margin, startY, pageW - margin * 2, 9, 'FD');
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(8.5);
      pdf.setTextColor(15, 23, 42);
      pdf.text(t.pdfColNo, margin + 4, startY + 6);
      pdf.text(t.pdfColBackName, margin + 20, startY + 6);
      pdf.text(t.pdfColBackNum, margin + 125, startY + 6);
      pdf.text(t.pdfColFrontNum, margin + 168, startY + 6);
      pdf.text(t.pdfColShortsNum, margin + 205, startY + 6);
      pdf.text(t.pdfColSize, margin + 245, startY + 6);
      return startY + 9;
    };

    let y = drawHeader(28);
    rosterRows.forEach((player, idx) => {
      if (y > pageH - 18) {
        pdf.addPage('a4', 'landscape');
        y = drawHeader(16);
      }
      if (idx % 2 === 1) {
        pdf.setFillColor(248, 250, 252);
        pdf.rect(margin, y, pageW - margin * 2, 8.5, 'F');
      }
      pdf.setDrawColor(226, 232, 240);
      pdf.line(margin, y + 8.5, pageW - margin, y + 8.5);

      const displayName =
        design.typography.uppercaseName !== false
          ? player.name.toUpperCase()
          : player.name;

      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(8.5);
      pdf.setTextColor(71, 85, 105);
      pdf.text(String(idx + 1), margin + 4, y + 5.8);

      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(15, 23, 42);
      pdf.text(displayName || '-', margin + 20, y + 5.8);

      pdf.setFont('courier', 'bold');
      pdf.text(player.backNumber || '-', margin + 125, y + 5.8);
      pdf.text(player.frontNumber || '-', margin + 168, y + 5.8);
      pdf.text(design.shorts.enabled ? player.shortsNumber || '-' : '-', margin + 205, y + 5.8);

      pdf.setFont('helvetica', 'bold');
      pdf.text(player.size || 'L', margin + 245, y + 5.8);

      y += 8.5;
    });
  }

  const safeName = (design.spec.projectName || 'tech-pack-prokit')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  pdf.save(`${safeName || 'tech-pack'}-techpack.pdf`);
}

