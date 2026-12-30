import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Image as ImageIcon,
  Presentation,
  Printer,
  X,
  Check,
} from 'lucide-react';
import { ContactInfo, SLIDE_META } from '../../data/portfolioData';
import { RenderSlide } from '../SlideDeckRenderer';
import {
  downloadBrandLogoPng,
  exportElementPng,
  exportPortfolioPdf,
  exportPortfolioPptx,
} from '../../utils/exportHelpers';

interface DeckViewerModalProps {
  contact: ContactInfo;
  onClose: () => void;
}

const ScaledPreviewSlide: React.FC<{
  pageNumber: number;
  contact: ContactInfo;
}> = ({ pageNumber, contact }) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.65);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => {
      const r = el.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return;
      setScale(Math.max(0.1, Math.min(r.width / 1280, r.height / 720)));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="w-full h-full flex items-center justify-center overflow-hidden">
      <div
        style={{
          width: 1280,
          height: 720,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
        className="shrink-0 shadow-2xl rounded-[4px] overflow-hidden"
      >
        <RenderSlide pageNumber={pageNumber} contact={contact} />
      </div>
    </div>
  );
};

export const DeckViewerModal: React.FC<DeckViewerModalProps> = ({
  contact,
  onClose,
}) => {
  const [currentSlide, setCurrentSlide] = useState(1);
  const [exportingPdf, setExportingPdf] = useState(false);
  const [pdfProgress, setPdfProgress] = useState({ current: 0, total: 18 });
  const [exportingPptx, setExportingPptx] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const offscreenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setCurrentSlide((s) => Math.min(18, s + 1));
      if (e.key === 'ArrowLeft') setCurrentSlide((s) => Math.max(1, s - 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const showNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice((prev) => (prev === msg ? null : prev)), 3000);
  };

  const handlePdf = async () => {
    if (!offscreenRef.current || exportingPdf) return;
    setExportingPdf(true);
    setPdfProgress({ current: 0, total: 18 });
    try {
      await exportPortfolioPdf(offscreenRef.current, (current, total) => {
        setPdfProgress({ current, total });
      });
      showNotice('18-page PDF portfolio downloaded.');
    } catch {
      showNotice('PDF export failed. Use Print → Save as PDF instead.');
    } finally {
      setExportingPdf(false);
    }
  };

  const handlePptx = async () => {
    if (exportingPptx) return;
    setExportingPptx(true);
    try {
      await exportPortfolioPptx(contact);
      showNotice('Editable 18-slide .pptx downloaded.');
    } catch {
      showNotice('Could not export .pptx file.');
    } finally {
      setExportingPptx(false);
    }
  };

  const handlePng = async () => {
    const node = offscreenRef.current?.querySelector<HTMLElement>(
      `[data-slide-number="${currentSlide}"]`
    );
    if (!node) return;
    await exportElementPng(
      node,
      `satish-digital-page-${String(currentSlide).padStart(2, '0')}.png`,
      2
    );
    showNotice(`Page ${String(currentSlide).padStart(2, '0')} PNG saved.`);
  };

  const handleLogo = async () => {
    await downloadBrandLogoPng('color');
    showNotice('Brand Logo PNG saved.');
  };

  return (
    <div className="no-print fixed inset-0 z-50 bg-[#0B1426] text-white flex flex-col">
      {/* Top Toolbar */}
      <div className="h-[62px] px-4 sm:px-6 border-b border-white/12 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <FileText className="w-4 h-4 text-[#60A5FA] shrink-0" />
          <span className="font-heading text-[13.5px] font-bold truncate">
            18-Page Portfolio Deck
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleLogo}
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-[12px] font-medium cursor-pointer"
          >
            <ImageIcon className="w-3.5 h-3.5 text-[#60A5FA]" />
            Logo PNG
          </button>
          <button
            onClick={handlePng}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-[12px] font-medium cursor-pointer"
          >
            <ImageIcon className="w-3.5 h-3.5" />
            Slide PNG
          </button>
          <button
            onClick={handlePptx}
            disabled={exportingPptx}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-[12px] font-medium cursor-pointer disabled:opacity-60"
          >
            <Presentation className="w-3.5 h-3.5 text-[#60A5FA]" />
            {exportingPptx ? 'Saving...' : '.pptx'}
          </button>
          <button
            onClick={() => window.print()}
            className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-[12px] font-medium cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            Print
          </button>
          <button
            onClick={handlePdf}
            disabled={exportingPdf}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-[12px] font-semibold cursor-pointer disabled:opacity-70"
          >
            <Download className="w-3.5 h-3.5" />
            {exportingPdf
              ? `${pdfProgress.current}/${pdfProgress.total}`
              : 'Export PDF'}
          </button>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-lg hover:bg-white/10 flex items-center justify-center ml-1 cursor-pointer"
            aria-label="Close deck viewer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Slide Canvas */}
      <div className="flex-1 min-h-0 p-4 sm:p-8 flex items-center justify-center relative">
        <ScaledPreviewSlide pageNumber={currentSlide} contact={contact} />
        {notice && (
          <div className="absolute bottom-5 right-5 bg-[#101D38] border border-white/20 text-white text-[12px] px-4 py-2.5 rounded-lg flex items-center gap-2 shadow-xl">
            <Check className="w-4 h-4 text-[#60A5FA]" />
            <span>{notice}</span>
          </div>
        )}
      </div>

      {/* Bottom Controls */}
      <div className="h-[60px] px-4 sm:px-6 border-t border-white/12 flex items-center justify-between gap-4 shrink-0">
        <div className="text-[12.5px] text-[#CBD5E1] truncate">
          {String(currentSlide).padStart(2, '0')}. {SLIDE_META[currentSlide - 1].title}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentSlide((s) => Math.max(1, s - 1))}
            disabled={currentSlide === 1}
            className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-35 flex items-center justify-center cursor-pointer"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="font-mono text-[12px] tabular-nums px-2">
            {String(currentSlide).padStart(2, '0')} / 18
          </span>
          <button
            onClick={() => setCurrentSlide((s) => Math.min(18, s + 1))}
            disabled={currentSlide === 18}
            className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-35 flex items-center justify-center cursor-pointer"
            aria-label="Next slide"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Offscreen full-resolution container for crisp PDF/PNG capture */}
      <div
        ref={offscreenRef}
        aria-hidden="true"
        className="print-only-deck"
        style={{
          position: 'fixed',
          left: '-20000px',
          top: 0,
          width: '1280px',
          pointerEvents: 'none',
          zIndex: -1,
        }}
      >
        {SLIDE_META.map((s) => (
          <div key={s.number} className="print-slide-wrapper">
            <RenderSlide pageNumber={s.number} contact={contact} />
          </div>
        ))}
      </div>
    </div>
  );
};
