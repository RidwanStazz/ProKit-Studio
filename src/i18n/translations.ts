import type {
  CollarType,
  CutType,
  JerseyFontId,
  LogoSlotType,
  PatternBlendMode,
  PatternTarget,
  PatternType,
  PrintMethod,
  ShortsCutType,
  SportType,
  StudioTab,
  ViewMode,
  GarmentFocus,
} from '../types/kit';

export type AppLanguage = 'id' | 'en';

export const LANGUAGE_STORAGE_KEY = 'prokit-studio-lang';

export function normalizeLanguage(raw: string | null | undefined): AppLanguage {
  return raw === 'en' ? 'en' : 'id';
}

export interface UiStrings {
  langSwitcherAria: string;
  presetLabel: string;
  presetAria: string;
  jerseyNameLabelShort: string;
  jerseyNameLabelFull: string;
  jerseyNamePlaceholder: string;
  viewGroupAria: string;
  viewFront: string;
  viewBack: string;
  viewSplit: string;
  viewFrontShort: string;
  viewBackShort: string;
  viewSplitShort: string;
  undoTitle: string;
  undoAria: string;
  redoTitle: string;
  redoAria: string;
  zoomOutAria: string;
  zoomResetAria: string;
  zoomInAria: string;
  exportBtnFull: string;
  exportBtnShort: string;
  mobileTools: string;
  mobileCanvas: string;
  mobileInspector: string;
  mobileExpandPreview: string;
  mobileCompactPreview: string;
  garmentFocusAria: string;
  focusFull: string;
  focusJersey: string;
  focusShorts: string;
  canvasFrontCaption: string;
  canvasBackCaption: string;
  navToolsAria: string;
  tabs: Record<StudioTab, string>;
  // Cutting tab
  sportHeading: (count: number) => string;
  cutHeading: (count: number) => string;
  collarHeading: (count: number) => string;
  collarRadioAria: string;
  topConstructionHeading: string;
  optCuffs: string;
  optSidePanels: string;
  optShoulderStripes: string;
  optHemTrim: string;
  optChestYoke: string;
  optFrontZipper: string;
  shortsHeading: string;
  shortsToggleAria: string;
  optShortsSidePanels: string;
  optShortsHemTrim: string;
  optShortsDrawstring: string;
  // Pattern tab
  patternStackHeading: (count: number, max: number) => string;
  addPatternBtn: string;
  moveLayerDownAria: (idx: number) => string;
  moveLayerUpAria: (idx: number) => string;
  hidePatternAria: (idx: number) => string;
  showPatternAria: (idx: number) => string;
  deletePatternAria: (idx: number) => string;
  choosePatternFileAria: string;
  uploadCustomHeading: string;
  uploadFormatsHint: string;
  customLayerNameFallback: string;
  customOpacitySummary: (pct: number, repeat: 'tile' | 'cover') => string;
  repeatTileLabel: string;
  repeatCoverLabel: string;
  replaceImageBtn: string;
  newUploadLayerBtn: string;
  useOnThisLayerBtn: string;
  customPlacementLabel: string;
  uploadHelpText: string;
  patternOpacityLabel: string;
  applyToLabel: string;
  blendModeLabel: string;
  patternColor1Label: string;
  patternColor2Label: string;
  patternScaleLabel: string;
  patternRotationLabel: string;
  builtInPatternsHeading: (count: number) => string;
  targetShortBoth: string;
  targetShortJersey: string;
  targetShortShorts: string;
  // Colors tab
  topColorZonesHeading: string;
  colorSpecHint: string;
  colorBase: string;
  colorPattern1: string;
  colorPattern2: string;
  colorCollar: string;
  colorCollarTrim: string;
  colorSleeves: string;
  colorSidePanels: string;
  bottomColorZonesHeading: string;
  colorShortsBase: string;
  colorShortsWaistband: string;
  colorShortsSidePanels: string;
  colorShortsHem: string;
  colorShortsInner: string;
  // Logos tab
  uploadLogoHeading: string;
  sampleLogosHeading: string;
  quickPlacementHeading: string;
  quickPlacementActive: (name: string) => string;
  quickPlacementEmpty: string;
  // Typography tab
  typographyHeading: string;
  backNameLabel: string;
  enableBackNameAria: string;
  backNamePlaceholder: string;
  backNumberLabel: string;
  enableBackNumberAria: string;
  frontNumberLabel: string;
  enableFrontNumberAria: string;
  syncNumbersBtn: string;
  shortsNumberHeading: string;
  enableShortsNumberAria: string;
  shortsSideAria: string;
  shortsSideLeft: string;
  shortsSideRight: string;
  archedNameLabel: string;
  uppercaseNameLabel: string;
  rosterHeading: string;
  rosterAddBtn: string;
  rosterHelpText: string;
  rosterPlayerNamePlaceholder: string;
  rosterPlayerNumPlaceholder: string;
  rosterActiveBtn: string;
  rosterApplyBtn: string;
  athleticFontsHeading: string;
  textFillColorLabel: string;
  textOutlineColorLabel: string;
  outlineThicknessLabel: string;
  // Fabric tab
  fabricHeading: string;
  projectNameLabel: string;
  fabricMaterialLabel: string;
  printMethodLabel: string;
  sizeBreakdownLabel: string;
  productionNotesLabel: string;
  productionNotesPlaceholder: string;
  // RightSidebar
  inspectorHeading: string;
  manualNameNumberHeading: string;
  fontRosterLink: string;
  showBackNameAria: string;
  showBackNumberAria: string;
  showFrontNumberAria: string;
  shortsNumberShortLabel: string;
  showShortsNumberAria: string;
  inspectorClickHint: string;
  frontSideWord: string;
  backSideWord: string;
  posXLabel: string;
  posYLabel: string;
  scaleLabel: string;
  rotationLabel: string;
  opacityLabel: string;
  centerBtn: string;
  resetBtn: string;
  selectedBackName: string;
  selectedBackNumber: string;
  selectedFrontNumber: string;
  manualBackNameLabel: string;
  archShortLabel: string;
  capsShortLabel: string;
  manualBackNumberLabel: string;
  syncShortBtn: string;
  manualFrontNumberLabel: string;
  verticalPosYLabel: string;
  textScaleLabel: string;
  textColorLabel: string;
  strokeColorLabel: string;
  layersHeading: string;
  itemsCount: (count: number) => string;
  layerNamePrefix: string;
  emptyNameTag: string;
  layerBackNumberPrefix: string;
  layerFrontNumberPrefix: string;
  // ColorInputRow
  pickColorAria: (label: string) => string;
  hexCodeAria: (label: string) => string;
  // ExportModal
  exportModalTitle: string;
  exportModalSubtitle: string;
  closeExportModalAria: string;
  exportTabPng: string;
  exportTabPdf: string;
  exportKitNameLabel: string;
  exportKitNamePlaceholder: string;
  pngSideLabel: string;
  pngSideFront: string;
  pngSideBack: string;
  pngSideSplit: string;
  includeHeaderLabelCheck: string;
  includeShortsCheck: string;
  pngBackgroundLabel: string;
  bgTransparent: string;
  bgDark: string;
  bgLight: string;
  pngResolutionLabel: string;
  dpi2x: string;
  dpi3x: string;
  preparingPngBtn: string;
  downloadPngBtn: string;
  techPackSummaryTitle: string;
  summaryProject: string;
  summarySport: string;
  summaryTop: string;
  summaryBottom: string;
  summaryTopOnly: string;
  summaryFabricPrint: string;
  officialPaletteHeading: string;
  palTopBase: string;
  palPattern1: string;
  palPattern2: string;
  palCollarCuff: string;
  palSleeves: string;
  palTopPanels: string;
  palBottomBase: string;
  palBottomWaist: string;
  creatingPdfBtn: string;
  downloadPdfBtn: string;
  // Exporter PDF / PNG text
  pngDefaultSubtitle: string;
  pdfHeaderTitle: string;
  pdfHeaderMeta: (project: string, sport: string, date: string) => string;
  pdfBlueprintTitle: (project: string, hasShorts: boolean) => string;
  pdfFrontLabel: string;
  pdfBackLabel: string;
  pdfSpecBoxTitle: string;
  pdfRowKitName: string;
  pdfRowSport: string;
  pdfRowTopCut: string;
  pdfRowBottomCut: string;
  pdfRowBottomTopOnly: string;
  pdfRowDetails: string;
  pdfRowDetailsPlain: string;
  pdfRowFabricPrint: string;
  pdfDetailCuffs: string;
  pdfDetailMesh: string;
  pdfDetailShoulder: string;
  pdfDetailHem: string;
  pdfDetailZipper: string;
  pdfPaletteBoxTitle: string;
  pdfNotesBoxTitle: string;
  pdfSizeBreakdownPrefix: string;
  pdfSpecialNotesPrefix: string;
  pdfNoExtraNotes: string;
  pdfRosterTitle: string;
  pdfRosterSub: (project: string, count: number) => string;
  pdfColNo: string;
  pdfColBackName: string;
  pdfColBackNum: string;
  pdfColFrontNum: string;
  pdfColShortsNum: string;
  pdfColSize: string;
  unnamedProject: string;
}

export const UI_STRINGS: Record<AppLanguage, UiStrings> = {
  id: {
    langSwitcherAria: 'Pilih Bahasa Aplikasi',
    presetLabel: 'Template:',
    presetAria: 'Pilih Template Jersey',
    jerseyNameLabelShort: 'Nama:',
    jerseyNameLabelFull: 'Nama Jersey:',
    jerseyNamePlaceholder: 'Nama Jersey / Tim...',
    viewGroupAria: 'Tampilan Jersey',
    viewFront: 'Tampak Depan',
    viewBack: 'Tampak Belakang',
    viewSplit: 'Tampilan Ganda',
    viewFrontShort: 'Depan',
    viewBackShort: 'Belakang',
    viewSplitShort: 'Ganda',
    undoTitle: 'Urungkan (Undo)',
    undoAria: 'Urungkan',
    redoTitle: 'Ulangi (Redo)',
    redoAria: 'Ulangi',
    zoomOutAria: 'Perkecil Zoom',
    zoomResetAria: 'Reset Zoom',
    zoomInAria: 'Perbesar Zoom',
    exportBtnFull: 'Export Desain (PNG / PDF)',
    exportBtnShort: 'Export',
    mobileTools: 'Alat Desain',
    mobileCanvas: 'Kanvas Penuh',
    mobileInspector: 'Layer',
    mobileExpandPreview: 'Perbesar Preview',
    mobileCompactPreview: 'Kembali ke Alat',
    garmentFocusAria: 'Fokus Pakaian',
    focusFull: 'Setelan',
    focusJersey: 'Atasan',
    focusShorts: 'Celana',
    canvasFrontCaption: 'Tampak Depan',
    canvasBackCaption: 'Tampak Belakang',
    navToolsAria: 'Menu Alat Desain',
    tabs: {
      sport: 'Cutting',
      pattern: 'Motif',
      colors: 'Warna',
      logos: 'Logo',
      typography: 'Teks',
      fabric: 'Bahan',
    },
    sportHeading: (count) => `Jenis Olahraga (${count} Cabor)`,
    cutHeading: (count) => `Tipe Cutting & Lengan Atasan (${count})`,
    collarHeading: (count) => `Model Kerah (${count} Gaya)`,
    collarRadioAria: 'Model Kerah',
    topConstructionHeading: 'Detail Konstruksi Atasan',
    optCuffs: 'Manset / Rib Ujung Lengan',
    optSidePanels: 'Panel Mesh Samping',
    optShoulderStripes: 'Strip 3-Garis Bahu (Pro)',
    optHemTrim: 'List Rib Ujung Bawah Jersey',
    optChestYoke: 'Garis Jahitan Dada (Yoke)',
    optFrontZipper: 'Resleting Depan (Sepeda)',
    shortsHeading: 'Celana (Setelan Bawah)',
    shortsToggleAria: 'Sertakan Celana',
    optShortsSidePanels: 'Panel Samping Celana',
    optShortsHemTrim: 'List Ujung Kaki / Gripper',
    optShortsDrawstring: 'Tali Serut Pinggang',
    patternStackHeading: (count, max) => `Kombinasi Layer Motif (${count}/${max})`,
    addPatternBtn: 'Tambah Motif',
    moveLayerDownAria: (idx) => `Turunkan Layer ${idx}`,
    moveLayerUpAria: (idx) => `Naikkan Layer ${idx}`,
    hidePatternAria: (idx) => `Sembunyikan Motif ${idx}`,
    showPatternAria: (idx) => `Tampilkan Motif ${idx}`,
    deletePatternAria: (idx) => `Hapus Motif ${idx}`,
    choosePatternFileAria: 'Pilih file gambar motif',
    uploadCustomHeading: 'Upload Motif Sendiri',
    uploadFormatsHint: 'PNG · JPG · SVG',
    customLayerNameFallback: 'Motif Custom',
    customOpacitySummary: (pct, repeat) =>
      `Opasitas ${pct}% · ${repeat === 'cover' ? 'Penuh (Cover)' : 'Ulang (Tile)'}`,
    repeatTileLabel: 'Ulang (Tile)',
    repeatCoverLabel: 'Penuh (Cover)',
    replaceImageBtn: 'Ganti Gambar',
    newUploadLayerBtn: 'Layer Upload Baru',
    useOnThisLayerBtn: 'Pakai di Layer Ini',
    customPlacementLabel: 'Penempatan Motif Upload',
    uploadHelpText:
      'Unggah gambar motif atau tekstur sublimasi sendiri (PNG transparan, JPG, WebP, atau SVG).',
    patternOpacityLabel: 'Opasitas Motif',
    applyToLabel: 'Terapkan Pada',
    blendModeLabel: 'Mode Campuran',
    patternColor1Label: 'Warna Motif Layer Ini (1)',
    patternColor2Label: 'Warna Motif Layer Ini (2)',
    patternScaleLabel: 'Skala / Kerapatan',
    patternRotationLabel: 'Rotasi Motif',
    builtInPatternsHeading: (count) => `Pilih Motif Bawaan (${count} Opsi)`,
    targetShortBoth: 'Atasan & Celana',
    targetShortJersey: 'Atasan',
    targetShortShorts: 'Celana',
    topColorZonesHeading: 'Zona Warna Atasan (Jersey)',
    colorSpecHint: 'Kode HEX & RGB otomatis tercatat pada lembar kerja Tech Pack.',
    colorBase: 'Warna Utama Atasan',
    colorPattern1: 'Warna Motif Utama',
    colorPattern2: 'Warna Motif Aksen',
    colorCollar: 'Warna Kerah & Manset',
    colorCollarTrim: 'Warna List / Variasi Kerah',
    colorSleeves: 'Warna Lengan / Armhole',
    colorSidePanels: 'Warna Panel Samping Atasan',
    bottomColorZonesHeading: 'Zona Warna Celana',
    colorShortsBase: 'Warna Utama Celana',
    colorShortsWaistband: 'Warna Ban Pinggang',
    colorShortsSidePanels: 'Warna Panel Samping Celana',
    colorShortsHem: 'Warna Ujung Kaki / Rib',
    colorShortsInner: 'Warna Inner Short (Lapisan Dalam)',
    uploadLogoHeading: 'Unggah Logo / Sponsor (PNG, SVG)',
    sampleLogosHeading: 'Galeri Logo Contoh Siap Pakai',
    quickPlacementHeading: 'Preset Posisi Cepat',
    quickPlacementActive: (name) => `Terapkan ke: ${name}`,
    quickPlacementEmpty: 'Pilih salah satu logo di kanvas terlebih dahulu.',
    typographyHeading: 'Nama Pemain & Nomor (Atasan & Celana)',
    backNameLabel: 'Nama Punggung',
    enableBackNameAria: 'Aktifkan Nama Punggung',
    backNamePlaceholder: 'Ketik nama punggung...',
    backNumberLabel: 'No. Punggung',
    enableBackNumberAria: 'Aktifkan Nomor Punggung',
    frontNumberLabel: 'No. Dada',
    enableFrontNumberAria: 'Aktifkan Nomor Dada',
    syncNumbersBtn: 'Samakan No. Dada & Celana dengan No. Punggung',
    shortsNumberHeading: 'Nomor Paha Celana',
    enableShortsNumberAria: 'Aktifkan Nomor Celana',
    shortsSideAria: 'Sisi Nomor Celana',
    shortsSideLeft: 'Paha Kiri',
    shortsSideRight: 'Paha Kanan',
    archedNameLabel: 'Lengkungkan Nama',
    uppercaseNameLabel: 'Kapital Otomatis',
    rosterHeading: 'Daftar Pemain (Roster)',
    rosterAddBtn: 'Tambah',
    rosterHelpText:
      'Isi daftar nama & nomor tim secara manual. Klik ikon centang untuk pratinjau di jersey.',
    rosterPlayerNamePlaceholder: 'Nama punggung',
    rosterPlayerNumPlaceholder: 'No',
    rosterActiveBtn: 'Sedang Dipakai',
    rosterApplyBtn: 'Terapkan ke Jersey',
    athleticFontsHeading: 'Gaya Font Atletik',
    textFillColorLabel: 'Warna Isi Teks',
    textOutlineColorLabel: 'Warna Outline / Garis Tepi',
    outlineThicknessLabel: 'Ketebalan Outline',
    fabricHeading: 'Spesifikasi Bahan & Catatan Konveksi',
    projectNameLabel: 'Nama Proyek / Nama Tim',
    fabricMaterialLabel: 'Jenis Bahan Kain',
    printMethodLabel: 'Metode Cetak / Sablon',
    sizeBreakdownLabel: 'Rincian Ukuran (Size Breakdown)',
    productionNotesLabel: 'Catatan Khusus Penjahit / Tukang Sablon',
    productionNotesPlaceholder:
      'Contoh: Jahitan overdeck, kerah pakai rib 2cm, celana pakai tali serut...',
    inspectorHeading: 'Inspektor Properti',
    manualNameNumberHeading: 'Nama & Nomor Manual',
    fontRosterLink: 'Font & Roster →',
    showBackNameAria: 'Tampilkan Nama Punggung',
    showBackNumberAria: 'Tampilkan Nomor Punggung',
    showFrontNumberAria: 'Tampilkan Nomor Dada',
    shortsNumberShortLabel: 'Nomor Celana',
    showShortsNumberAria: 'Tampilkan Nomor Celana',
    inspectorClickHint:
      'Klik elemen pada jersey atau daftar layer di bawah untuk mengatur posisi, rotasi, dan skala.',
    frontSideWord: 'Depan',
    backSideWord: 'Belakang',
    posXLabel: 'Posisi X',
    posYLabel: 'Posisi Y',
    scaleLabel: 'Skala',
    rotationLabel: 'Rotasi',
    opacityLabel: 'Opasitas',
    centerBtn: 'Tengah',
    resetBtn: 'Reset',
    selectedBackName: 'Nama Punggung',
    selectedBackNumber: 'Nomor Punggung',
    selectedFrontNumber: 'Nomor Dada Kecil',
    manualBackNameLabel: 'Isi Nama Punggung Manual',
    archShortLabel: 'Lengkung',
    capsShortLabel: 'Kapital',
    manualBackNumberLabel: 'Isi Nomor Punggung Manual',
    syncShortBtn: 'Samakan ke No. Dada & Celana',
    manualFrontNumberLabel: 'Isi Nomor Dada Manual',
    verticalPosYLabel: 'Posisi Vertikal (Y)',
    textScaleLabel: 'Skala Teks',
    textColorLabel: 'Warna Huruf / Angka',
    strokeColorLabel: 'Warna Garis Tepian',
    layersHeading: 'Daftar Layer',
    itemsCount: (count) => `${count} item`,
    layerNamePrefix: 'Nama',
    emptyNameTag: '(Kosong)',
    layerBackNumberPrefix: 'Nomor Punggung',
    layerFrontNumberPrefix: 'Nomor Dada',
    pickColorAria: (label) => `Pilih warna ${label}`,
    hexCodeAria: (label) => `Kode HEX ${label}`,
    exportModalTitle: 'Export Desain & Lembar Kerja Produksi',
    exportModalSubtitle:
      'Unduh gambar mockup resolusi tinggi atau dokumen Tech Pack A4 siap kirim ke konveksi.',
    closeExportModalAria: 'Tutup Modal Export',
    exportTabPng: 'Export Gambar Resolusi Tinggi (PNG)',
    exportTabPdf: 'Export PDF Tech Pack (Konveksi)',
    exportKitNameLabel: 'Nama Jersey (Tercetak di Hasil Export)',
    exportKitNamePlaceholder: 'Contoh: Garuda Futsal Home 2026',
    pngSideLabel: 'Pilihan Sisi Jersey',
    pngSideFront: 'Depan',
    pngSideBack: 'Belakang',
    pngSideSplit: 'Ganda',
    includeHeaderLabelCheck: 'Tampilkan Label Nama Jersey di PNG',
    includeShortsCheck: 'Sertakan Celana dalam PNG',
    pngBackgroundLabel: 'Latar Belakang',
    bgTransparent: 'Transparan',
    bgDark: 'Gelap',
    bgLight: 'Putih',
    pngResolutionLabel: 'Skala Resolusi (DPI)',
    dpi2x: '2x (HD · 1000px+)',
    dpi3x: '3x (Cetak · 1500px+)',
    preparingPngBtn: 'Menyiapkan PNG...',
    downloadPngBtn: 'Unduh Gambar PNG',
    techPackSummaryTitle: 'Ringkasan Tech Pack A4 Landscape',
    summaryProject: 'Proyek:',
    summarySport: 'Olahraga:',
    summaryTop: 'Atasan:',
    summaryBottom: 'Celana:',
    summaryTopOnly: 'Atasan Saja',
    summaryFabricPrint: 'Bahan & Cetak:',
    officialPaletteHeading: 'Palet Warna Resmi (HEX & RGB)',
    palTopBase: 'Utama Atasan',
    palPattern1: 'Motif Utama',
    palPattern2: 'Motif Aksen',
    palCollarCuff: 'Kerah / Manset',
    palSleeves: 'Lengan',
    palTopPanels: 'Panel Atasan',
    palBottomBase: 'Utama Celana',
    palBottomWaist: 'Ban & List Celana',
    creatingPdfBtn: 'Membuat PDF Tech Pack...',
    downloadPdfBtn: 'Unduh PDF Tech Pack (A4)',
    pngDefaultSubtitle: 'Desain Setelan Olahraga Custom',
    pdfHeaderTitle: 'PROKIT STUDIO — LEMBAR KERJA PRODUKSI (TECH PACK)',
    pdfHeaderMeta: (project, sport, date) =>
      `Nama Jersey: ${project}   |   Olahraga: ${sport}   |   Tanggal: ${date}`,
    pdfBlueprintTitle: (project, hasShorts) =>
      hasShorts
        ? `BLUEPRINT: ${(project || 'SETELAN JERSEY').toUpperCase()}`
        : `BLUEPRINT: ${(project || 'JERSEY').toUpperCase()}`,
    pdfFrontLabel: 'TAMPAK DEPAN',
    pdfBackLabel: 'TAMPAK BELAKANG',
    pdfSpecBoxTitle: 'SPESIFIKASI CUTTING & BAHAN',
    pdfRowKitName: 'Nama Jersey',
    pdfRowSport: 'Olahraga',
    pdfRowTopCut: 'Cutting Atasan',
    pdfRowBottomCut: 'Model Celana',
    pdfRowBottomTopOnly: 'Atasan Saja (Tanpa Celana)',
    pdfRowDetails: 'Detail Jahitan',
    pdfRowDetailsPlain: 'Standar Polos',
    pdfRowFabricPrint: 'Bahan & Cetak',
    pdfDetailCuffs: 'Manset/Rib',
    pdfDetailMesh: 'Panel Mesh',
    pdfDetailShoulder: 'Strip Bahu',
    pdfDetailHem: 'List Bawah',
    pdfDetailZipper: 'Resleting',
    pdfPaletteBoxTitle: 'PALET WARNA RESMI (HEX & RGB)',
    pdfNotesBoxTitle: 'CATATAN PRODUKSI KONVEKSI & RINCIAN UKURAN',
    pdfSizeBreakdownPrefix: 'Rincian Ukuran:',
    pdfSpecialNotesPrefix: 'Instruksi Khusus:',
    pdfNoExtraNotes: 'Tidak ada catatan tambahan.',
    pdfRosterTitle: 'DAFTAR NAMA PUNGGUNG & NOMOR PEMAIN (ROSTER PRODUKSI)',
    pdfRosterSub: (project, count) =>
      `Proyek: ${project}   |   Total Pemain: ${count} set`,
    pdfColNo: 'NO.',
    pdfColBackName: 'NAMA PUNGGUNG',
    pdfColBackNum: 'NO. PUNGGUNG',
    pdfColFrontNum: 'NO. DADA',
    pdfColShortsNum: 'NO. CELANA',
    pdfColSize: 'UKURAN',
    unnamedProject: 'Tanpa Nama',
  },
  en: {
    langSwitcherAria: 'Select App Language',
    presetLabel: 'Template:',
    presetAria: 'Select Jersey Template',
    jerseyNameLabelShort: 'Name:',
    jerseyNameLabelFull: 'Kit Name:',
    jerseyNamePlaceholder: 'Kit / Team Name...',
    viewGroupAria: 'Jersey View',
    viewFront: 'Front View',
    viewBack: 'Back View',
    viewSplit: 'Split View',
    viewFrontShort: 'Front',
    viewBackShort: 'Back',
    viewSplitShort: 'Split',
    undoTitle: 'Undo',
    undoAria: 'Undo',
    redoTitle: 'Redo',
    redoAria: 'Redo',
    zoomOutAria: 'Zoom Out',
    zoomResetAria: 'Reset Zoom',
    zoomInAria: 'Zoom In',
    exportBtnFull: 'Export Design (PNG / PDF)',
    exportBtnShort: 'Export',
    mobileTools: 'Design Tools',
    mobileCanvas: 'Full Canvas',
    mobileInspector: 'Layers',
    mobileExpandPreview: 'Expand Preview',
    mobileCompactPreview: 'Back to Tools',
    garmentFocusAria: 'Garment Focus',
    focusFull: 'Full Kit',
    focusJersey: 'Top Only',
    focusShorts: 'Bottoms',
    canvasFrontCaption: 'Front View',
    canvasBackCaption: 'Back View',
    navToolsAria: 'Design Tool Menu',
    tabs: {
      sport: 'Cut',
      pattern: 'Pattern',
      colors: 'Colors',
      logos: 'Logos',
      typography: 'Text',
      fabric: 'Fabric',
    },
    sportHeading: (count) => `Sport Category (${count} Sports)`,
    cutHeading: (count) => `Top Silhouette & Sleeve Cut (${count})`,
    collarHeading: (count) => `Collar Style (${count} Styles)`,
    collarRadioAria: 'Collar Style',
    topConstructionHeading: 'Top Construction Details',
    optCuffs: 'Ribbed Sleeve Cuffs',
    optSidePanels: 'Side Mesh Panels',
    optShoulderStripes: 'Shoulder 3-Stripes (Pro)',
    optHemTrim: 'Bottom Hem Rib Trim',
    optChestYoke: 'Chest Seam Line (Yoke)',
    optFrontZipper: 'Front Zipper (Cycling)',
    shortsHeading: 'Bottoms (Shorts / Skirt / Pants)',
    shortsToggleAria: 'Include Bottoms',
    optShortsSidePanels: 'Bottom Side Panels',
    optShortsHemTrim: 'Leg Hem / Ankle Cuff Trim',
    optShortsDrawstring: 'Waist Drawstring Cords',
    patternStackHeading: (count, max) => `Pattern Layer Stack (${count}/${max})`,
    addPatternBtn: 'Add Layer',
    moveLayerDownAria: (idx) => `Move Layer ${idx} Down`,
    moveLayerUpAria: (idx) => `Move Layer ${idx} Up`,
    hidePatternAria: (idx) => `Hide Pattern ${idx}`,
    showPatternAria: (idx) => `Show Pattern ${idx}`,
    deletePatternAria: (idx) => `Delete Pattern ${idx}`,
    choosePatternFileAria: 'Choose custom pattern image file',
    uploadCustomHeading: 'Upload Custom Pattern',
    uploadFormatsHint: 'PNG · JPG · SVG',
    customLayerNameFallback: 'Custom Pattern',
    customOpacitySummary: (pct, repeat) =>
      `Opacity ${pct}% · ${repeat === 'cover' ? 'Full (Cover)' : 'Repeat (Tile)'}`,
    repeatTileLabel: 'Repeat (Tile)',
    repeatCoverLabel: 'Full (Cover)',
    replaceImageBtn: 'Replace Image',
    newUploadLayerBtn: 'New Upload Layer',
    useOnThisLayerBtn: 'Use on This Layer',
    customPlacementLabel: 'Uploaded Pattern Fit',
    uploadHelpText:
      'Upload your own graphic pattern or sublimation texture (transparent PNG, JPG, WebP, or SVG).',
    patternOpacityLabel: 'Pattern Opacity',
    applyToLabel: 'Apply To',
    blendModeLabel: 'Blend Mode',
    patternColor1Label: 'Layer Pattern Color (1)',
    patternColor2Label: 'Layer Pattern Color (2)',
    patternScaleLabel: 'Scale / Density',
    patternRotationLabel: 'Pattern Rotation',
    builtInPatternsHeading: (count) => `Built-in Patterns (${count} Options)`,
    targetShortBoth: 'Top & Bottoms',
    targetShortJersey: 'Top',
    targetShortShorts: 'Bottoms',
    topColorZonesHeading: 'Top Color Zones (Jersey)',
    colorSpecHint: 'HEX & RGB color codes are automatically recorded in the Tech Pack PDF.',
    colorBase: 'Primary Top Color',
    colorPattern1: 'Primary Pattern Color',
    colorPattern2: 'Accent Pattern Color',
    colorCollar: 'Collar & Cuff Color',
    colorCollarTrim: 'Collar Trim / Accent Color',
    colorSleeves: 'Sleeves / Armhole Color',
    colorSidePanels: 'Top Side Panel Color',
    bottomColorZonesHeading: 'Bottoms Color Zones',
    colorShortsBase: 'Primary Bottoms Color',
    colorShortsWaistband: 'Waistband Color',
    colorShortsSidePanels: 'Bottom Side Panel Color',
    colorShortsHem: 'Leg Hem / Cuff Color',
    colorShortsInner: 'Inner Short Color (Liner)',
    uploadLogoHeading: 'Upload Logo / Sponsor (PNG, SVG)',
    sampleLogosHeading: 'Ready-to-Use Sample Logos',
    quickPlacementHeading: 'Quick Placement Presets',
    quickPlacementActive: (name) => `Apply to: ${name}`,
    quickPlacementEmpty: 'Select a logo on the canvas first.',
    typographyHeading: 'Player Name & Numbers (Top & Bottoms)',
    backNameLabel: 'Back Name',
    enableBackNameAria: 'Enable Back Name',
    backNamePlaceholder: 'Enter player name...',
    backNumberLabel: 'Back Number',
    enableBackNumberAria: 'Enable Back Number',
    frontNumberLabel: 'Chest Number',
    enableFrontNumberAria: 'Enable Chest Number',
    syncNumbersBtn: 'Sync Chest & Bottoms Number with Back Number',
    shortsNumberHeading: 'Bottoms Leg Number',
    enableShortsNumberAria: 'Enable Bottoms Number',
    shortsSideAria: 'Bottoms Number Side',
    shortsSideLeft: 'Left Leg',
    shortsSideRight: 'Right Leg',
    archedNameLabel: 'Arch Name',
    uppercaseNameLabel: 'Auto Uppercase',
    rosterHeading: 'Player Roster List',
    rosterAddBtn: 'Add',
    rosterHelpText:
      'Enter team player names & numbers manually. Click check to preview on the kit.',
    rosterPlayerNamePlaceholder: 'Player name',
    rosterPlayerNumPlaceholder: 'No',
    rosterActiveBtn: 'Active',
    rosterApplyBtn: 'Apply to Kit',
    athleticFontsHeading: 'Athletic Font Style',
    textFillColorLabel: 'Text Fill Color',
    textOutlineColorLabel: 'Outline / Stroke Color',
    outlineThicknessLabel: 'Outline Width',
    fabricHeading: 'Fabric Spec & Production Notes',
    projectNameLabel: 'Project / Team Name',
    fabricMaterialLabel: 'Fabric Material',
    printMethodLabel: 'Print / Application Method',
    sizeBreakdownLabel: 'Size Breakdown',
    productionNotesLabel: 'Tailor & Print Shop Instructions',
    productionNotesPlaceholder:
      'Example: Flatlock stitching, 2cm ribbed collar, elastic waist with drawstring...',
    inspectorHeading: 'Properties Inspector',
    manualNameNumberHeading: 'Name & Numbers',
    fontRosterLink: 'Fonts & Roster →',
    showBackNameAria: 'Show Back Name',
    showBackNumberAria: 'Show Back Number',
    showFrontNumberAria: 'Show Chest Number',
    shortsNumberShortLabel: 'Bottoms Number',
    showShortsNumberAria: 'Show Bottoms Number',
    inspectorClickHint:
      'Click any element on the kit or in the layer list below to adjust position, rotation, and scale.',
    frontSideWord: 'Front',
    backSideWord: 'Back',
    posXLabel: 'Position X',
    posYLabel: 'Position Y',
    scaleLabel: 'Scale',
    rotationLabel: 'Rotation',
    opacityLabel: 'Opacity',
    centerBtn: 'Center',
    resetBtn: 'Reset',
    selectedBackName: 'Back Name',
    selectedBackNumber: 'Back Number',
    selectedFrontNumber: 'Chest Number',
    manualBackNameLabel: 'Edit Back Name',
    archShortLabel: 'Arched',
    capsShortLabel: 'Caps',
    manualBackNumberLabel: 'Edit Back Number',
    syncShortBtn: 'Sync to Chest & Bottoms',
    manualFrontNumberLabel: 'Edit Chest Number',
    verticalPosYLabel: 'Vertical Position (Y)',
    textScaleLabel: 'Text Scale',
    textColorLabel: 'Fill Color',
    strokeColorLabel: 'Outline Color',
    layersHeading: 'Layer List',
    itemsCount: (count) => `${count} items`,
    layerNamePrefix: 'Name',
    emptyNameTag: '(Empty)',
    layerBackNumberPrefix: 'Back Number',
    layerFrontNumberPrefix: 'Chest Number',
    pickColorAria: (label) => `Pick color for ${label}`,
    hexCodeAria: (label) => `HEX code for ${label}`,
    exportModalTitle: 'Export Design & Production Tech Pack',
    exportModalSubtitle:
      'Download high-resolution PNG mockups or an A4 landscape Tech Pack PDF ready for manufacturing.',
    closeExportModalAria: 'Close Export Modal',
    exportTabPng: 'Export High-Res Mockup (PNG)',
    exportTabPdf: 'Export PDF Tech Pack (Production)',
    exportKitNameLabel: 'Kit Name (Printed on Export)',
    exportKitNamePlaceholder: 'Example: Garuda Futsal Home 2026',
    pngSideLabel: 'Kit Views to Export',
    pngSideFront: 'Front',
    pngSideBack: 'Back',
    pngSideSplit: 'Split',
    includeHeaderLabelCheck: 'Include Kit Title Banner in PNG',
    includeShortsCheck: 'Include Bottoms in PNG',
    pngBackgroundLabel: 'Background',
    bgTransparent: 'Transparent',
    bgDark: 'Dark',
    bgLight: 'White',
    pngResolutionLabel: 'Resolution Scale (DPI)',
    dpi2x: '2x (HD · 1000px+)',
    dpi3x: '3x (Print · 1500px+)',
    preparingPngBtn: 'Preparing PNG...',
    downloadPngBtn: 'Download PNG Image',
    techPackSummaryTitle: 'Tech Pack A4 Landscape Summary',
    summaryProject: 'Project:',
    summarySport: 'Sport:',
    summaryTop: 'Top:',
    summaryBottom: 'Bottoms:',
    summaryTopOnly: 'Top Only',
    summaryFabricPrint: 'Fabric & Print:',
    officialPaletteHeading: 'Official Color Palette (HEX & RGB)',
    palTopBase: 'Top Primary',
    palPattern1: 'Pattern Primary',
    palPattern2: 'Pattern Accent',
    palCollarCuff: 'Collar / Cuffs',
    palSleeves: 'Sleeves',
    palTopPanels: 'Top Panels',
    palBottomBase: 'Bottoms Primary',
    palBottomWaist: 'Waist & Trim',
    creatingPdfBtn: 'Generating PDF Tech Pack...',
    downloadPdfBtn: 'Download Tech Pack PDF (A4)',
    pngDefaultSubtitle: 'Custom Sports Kit Design',
    pdfHeaderTitle: 'PROKIT STUDIO — GARMENT PRODUCTION TECH PACK',
    pdfHeaderMeta: (project, sport, date) =>
      `Kit Name: ${project}   |   Sport: ${sport}   |   Date: ${date}`,
    pdfBlueprintTitle: (project, hasShorts) =>
      hasShorts
        ? `BLUEPRINT: ${(project || 'SPORTS KIT').toUpperCase()}`
        : `BLUEPRINT: ${(project || 'JERSEY').toUpperCase()}`,
    pdfFrontLabel: 'FRONT VIEW',
    pdfBackLabel: 'BACK VIEW',
    pdfSpecBoxTitle: 'CUTTING & FABRIC SPECIFICATIONS',
    pdfRowKitName: 'Kit Name',
    pdfRowSport: 'Sport',
    pdfRowTopCut: 'Top Cutting',
    pdfRowBottomCut: 'Bottoms Style',
    pdfRowBottomTopOnly: 'Top Only (No Bottoms)',
    pdfRowDetails: 'Construction',
    pdfRowDetailsPlain: 'Standard Clean',
    pdfRowFabricPrint: 'Fabric & Print',
    pdfDetailCuffs: 'Sleeve Cuffs',
    pdfDetailMesh: 'Mesh Panels',
    pdfDetailShoulder: 'Shoulder Stripes',
    pdfDetailHem: 'Hem Rib Trim',
    pdfDetailZipper: 'Front Zipper',
    pdfPaletteBoxTitle: 'OFFICIAL COLOR PALETTE (HEX & RGB)',
    pdfNotesBoxTitle: 'MANUFACTURING NOTES & SIZE BREAKDOWN',
    pdfSizeBreakdownPrefix: 'Size Breakdown:',
    pdfSpecialNotesPrefix: 'Production Notes:',
    pdfNoExtraNotes: 'No additional production notes.',
    pdfRosterTitle: 'PLAYER NAMES & NUMBERS ROSTER (PRODUCTION SHEET)',
    pdfRosterSub: (project, count) =>
      `Project: ${project}   |   Total Players: ${count} sets`,
    pdfColNo: 'NO.',
    pdfColBackName: 'BACK NAME',
    pdfColBackNum: 'BACK NO.',
    pdfColFrontNum: 'CHEST NO.',
    pdfColShortsNum: 'BOTTOMS NO.',
    pdfColSize: 'SIZE',
    unnamedProject: 'Untitled Kit',
  },
};

export const EN_SPORT_TEXT: Record<SportType, { label: string; desc: string }> = {
  futsal: { label: 'Football / Futsal', desc: 'Standard match-day athletic cut for pitch & court' },
  minisoccer: { label: 'Mini Soccer 7v7', desc: 'Lightweight modern silhouette with V-split shorts' },
  basket: { label: 'Basketball (Singlet)', desc: 'Sleeveless tank cut with thick collar & armhole rib' },
  padel: { label: 'Padel & Tennis', desc: 'Clean polo zipper / cricket collar & breathable fit' },
  badminton: { label: 'Badminton', desc: 'Lightweight cut with basic polo, laced, or zipper collar' },
  sepeda: { label: 'Cycling', desc: 'Aero compression fit with front zipper & 3 rear pockets' },
  esports: { label: 'Esports Pro', desc: 'Streetwear / raglan cut built for full-bleed graphics' },
  lari: { label: 'Running', desc: 'Ultra-cool cut with breathable mesh side panels' },
  maraton: { label: 'Marathon / Trail Run', desc: 'Featherlight singlet paired with athletic split shorts' },
  voli: { label: 'Volleyball', desc: 'Dynamic athletic fit in short or long sleeve' },
  fitness: { label: 'Gym / Cross-Training', desc: 'Muscle-tank or compression fit for high-intensity training' },
};

export const EN_CUT_TEXT: Record<CutType, { label: string; desc: string }> = {
  'set-in': { label: 'Set-in Regular', desc: 'Classic short sleeve with shoulder seam' },
  'pro-authentic': { label: 'Pro Authentic Curved-Hem', desc: 'Athletic slim match cut with curved drop-tail hem' },
  raglan: { label: 'Short Raglan', desc: 'Diagonal sleeve seam from collar to underarm' },
  'drop-shoulder': { label: 'Drop-Shoulder / Street', desc: 'Relaxed dropped shoulder & wide streetwear sleeves' },
  'long-sleeve': { label: 'Set-in Long Sleeve', desc: 'Full arm coverage down to ribbed wrist cuffs' },
  'raglan-long': { label: 'Long Raglan Sleeve', desc: 'Diagonal long sleeves for goalkeepers & esports' },
  sleeveless: { label: 'Sleeveless / Singlet', desc: 'Open armhole athletic cut for basketball & running' },
  'muscle-tank': { label: 'Muscle Tank (Wide)', desc: 'Wide sleeveless shoulder cut for gym, padel & running' },
  compression: { label: 'Compression / Base-Fit', desc: 'Body-hugging aerodynamic second-skin cut' },
};

export const EN_SHORTS_CUT_TEXT: Record<ShortsCutType, { label: string; desc: string }> = {
  standard: { label: 'Standard Shorts (Futsal/Volley)', desc: 'Mid-thigh athletic cut with waist drawstring' },
  'pro-split': { label: 'Pro V-Split Shorts', desc: 'Modern outer-leg V-notch split for pitch & futsal' },
  basket: { label: 'Basketball Baggy Shorts', desc: 'Relaxed knee-length cut with wide side mesh panels' },
  'street-court': { label: 'Street / Esports Court Cut', desc: 'Wide straight leg with heavyweight elastic waistband' },
  running: { label: 'Running Split Shorts', desc: 'Lightweight short leg with curved athletic side notch' },
  'double-layer': { label: '2-in-1 Double Shorts', desc: 'Split athletic outer short layered over fitted inner short' },
  skort: { label: 'Athletic Skort (Skirt + Inner Short)', desc: 'Pleated A-line sports skirt with integrated inner shorts' },
  cycling: { label: 'Aero Cycling Shorts (Pad)', desc: 'Compression fit with leg grippers & padded chamois' },
  'compression-tight': { label: 'Compression Tight (Inner)', desc: 'Above-knee base tight for gym, football & track' },
  'training-pants': { label: 'Long Training Pants (Track)', desc: 'Tapered full-length track pants with pockets & ankle cuffs' },
};

export const EN_COLLAR_LABELS: Record<CollarType, string> = {
  'o-neck-basic': 'O-Neck Basic',
  'o-neck-variasi': 'O-Neck Split Trim',
  'o-neck-1': 'O-Neck Ribbed',
  'v-neck-stack': 'V-Neck Layered',
  'v-neck-triangle': 'V-Neck Triangle',
  'v-neck-outside': 'V-Neck Overlap Cut',
  'v-neck-2-warna': 'Two-Tone V-Neck',
  'v-neck-basic': 'V-Neck Basic',
  'v-neck-silang': 'Crossover V-Neck',
  'v-neck-variasi': 'V-Neck Insert',
  'cricket-variasi': 'Cricket Trim Collar',
  'polo-triangle': 'Polo Triangle',
  cricket: 'Cricket Collar',
  'polo-v-neck': 'Polo V-Neck',
  'polo-inside': 'Polo Hidden Placket',
  'polo-tali': 'Laced Polo Collar',
  'polo-basic': 'Polo Classic Buttons',
  'polo-zipper': 'Polo Zipper',
  'sanghai-zipper': 'Mandarin Zip Collar',
  puma: 'Sculpted V-Collar',
};

export const EN_PATTERN_LABELS: Record<PatternType, string> = {
  solid: 'Solid Plain',
  stripes: 'Vertical Stripes',
  hoops: 'Horizontal Hoops',
  diagonal: 'Diagonal Sash',
  'sash-cross': 'Cross Sash (X)',
  half: 'Half & Half',
  'split-arch': 'Curved Side Wings',
  chevron: 'Chevron / V-Shape',
  zigzag: 'Tight Zigzag',
  gradient: 'Vertical Fade',
  'mesh-grad': 'Dual Mesh Gradient',
  topography: 'Topographic Lines',
  glitch: 'Glitch / Soundwave',
  marble: 'Fluid Marble Smoke',
  geometric: '3D Geometric',
  argyle: 'Argyle Diamonds',
  pinstripes: 'Fine Pinstripes',
  batik: 'Modern Batik / Kawung',
  camo: 'Digital Camo',
  honeycomb: 'Hexagon Honeycomb',
  lightning: 'Volt Lightning',
  wave: 'Dynamic Waves',
  brush: 'Paint Brush Strokes',
  checker: 'Checkerboard',
  pixel: 'Pixel Matrix',
  terrazzo: 'Terrazzo / Confetti',
  halftone: 'Halftone Dots',
  radial: 'Radial Burst',
  sunburst: 'Sunburst Rays',
  crosshatch: 'Crosshatch Weave',
  custom: 'Custom Upload',
};

export const EN_BLEND_LABELS: Record<PatternBlendMode, string> = {
  normal: 'Normal',
  multiply: 'Multiply (Darken)',
  screen: 'Screen (Lighten)',
  overlay: 'Overlay (Contrast)',
};

export const EN_TARGET_LABELS: Record<PatternTarget, string> = {
  both: 'Top & Bottoms',
  jersey: 'Top Only',
  shorts: 'Bottoms Only',
};

export const EN_FONT_TEXT: Record<JerseyFontId, { label: string; desc: string }> = {
  barlow: { label: 'Pro Condensed', desc: 'Modern league standard' },
  oswald: { label: 'Classic Block', desc: 'Bold & timeless athletic block' },
  bebas: { label: 'Pro Tall Caps', desc: 'Clean tall European style' },
  anton: { label: 'Heavy Impact', desc: 'Thick high-visibility display' },
  russo: { label: 'Futuristic Esports', desc: 'Aggressive sporty geometry' },
  chakra: { label: 'Cyber Tech Cut', desc: 'Sharp chamfered 2026 look' },
  teko: { label: 'Tall Athletic', desc: 'Slim vertical athletic type' },
  blackops: { label: 'Varsity Stencil', desc: 'College & basketball stencil' },
};

export const EN_LOGO_SLOT_LABELS: Record<LogoSlotType, string> = {
  crest: 'Team Crest / Badge',
  apparel: 'Apparel Brand Logo',
  'sponsor-front': 'Main Chest Sponsor',
  'sponsor-sleeve': 'Sleeve Sponsor',
  'sponsor-back': 'Back Sponsor',
  'shorts-leg': 'Bottoms Leg Logo',
};

export const EN_PLACEMENT_LABELS: Record<string, string> = {
  'Dada Kiri': 'Left Chest',
  'Dada Kanan': 'Right Chest',
  'Dada Tengah': 'Center Chest',
  'Lengan Kanan': 'Right Sleeve',
  'Lengan Kiri': 'Left Sleeve',
  'Punggung Atas': 'Upper Back',
  'Punggung Bawah': 'Lower Back',
};

export const EN_PRESET_LABELS: Record<string, string> = {
  'futsal-klasik': 'Classic Futsal Kit',
  'basket-pro': 'Pro Basketball Kit',
  'esports-neon': 'Neon Esports Jersey',
  'sepeda-aero': 'Aero Cycling Kit',
  'padel-elite': 'Padel & Tennis Elite',
  'minisoccer-retro': 'Mini Soccer Retro 2026',
  'kiper-raglan-long': 'Goalkeeper / Esports Pro',
};

export const EN_PRINT_METHODS: Record<PrintMethod, string> = {
  'Full Printing Sublimasi': 'Full Sublimation Print',
  'Kombinasi Sublimasi + Polyflex': 'Sublimation + PU Polyflex Combo',
  'Sablon Polyflex PU': 'PU Polyflex Heat Transfer',
  'Sablon DTF High-Res': 'High-Res DTF Print',
  'Sablon Plastisol HD': 'HD Plastisol Screen Print',
  '3D Silicone / Rubber Patch': '3D Silicone / Rubber Patch',
  'Sublimasi + Reflective 3M': 'Sublimation + 3M Reflective',
};

export function getPatternTargetLabel(target: PatternTarget, lang: AppLanguage): string {
  if (lang === 'en') return EN_TARGET_LABELS[target];
  if (target === 'both') return 'Atasan & Celana';
  if (target === 'jersey') return 'Atasan Saja';
  return 'Celana Saja';
}

export function getPatternTargetShortLabel(target: PatternTarget, lang: AppLanguage): string {
  const t = UI_STRINGS[lang];
  if (target === 'both') return t.targetShortBoth;
  if (target === 'jersey') return t.targetShortJersey;
  return t.targetShortShorts;
}

export function getViewModeLabel(mode: ViewMode, lang: AppLanguage): string {
  const t = UI_STRINGS[lang];
  if (mode === 'front') return t.viewFront;
  if (mode === 'back') return t.viewBack;
  return t.viewSplit;
}

export function getGarmentFocusLabel(focus: GarmentFocus, lang: AppLanguage): string {
  const t = UI_STRINGS[lang];
  if (focus === 'full') return t.focusFull;
  if (focus === 'jersey') return t.focusJersey;
  return t.focusShorts;
}
