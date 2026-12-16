import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { AGENCY_CONFIG, CHAPTER_NAV, CLIENT_CONFIG } from '../data/proposalData';

interface StickyHeaderProps {
  activeChapterId: string;
  onDownloadPdf: () => void;
  onOpenBookingModal: () => void;
}

export function StickyHeader({
  activeChapterId,
  onDownloadPdf,
  onOpenBookingModal,
}: StickyHeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setDrawerOpen(false);
    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  return (
    <header
      data-cursor-theme="light"
      className="sticky top-0 z-30 border-b editorial-hairline bg-[#FAF8F4]/95 backdrop-blur-md"
    >
      <div className="mx-auto flex h-14 max-w-[1380px] items-center justify-between gap-2 px-3 sm:h-16 sm:gap-4 sm:px-6 lg:gap-6 lg:px-8">
        {/* Zone 1: Transparent Rex Media dark logo + vertical hairline + Client Brand Name */}
        <a
          href="#chapter-01"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('chapter-01');
          }}
          className="flex shrink-0 items-center gap-2 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 sm:gap-2.5"
        >
          <img
            src="./assets/brand/rex-media-logo-dark.png"
            alt={`${AGENCY_CONFIG.name} Logo`}
            className="h-5 w-auto shrink-0 object-contain sm:h-7"
            referrerPolicy="no-referrer"
          />
          <span className="h-4 w-[1px] shrink-0 bg-[#093B32]/20 sm:h-5" aria-hidden="true" />
          <span className="font-serif text-sm font-semibold tracking-tight text-[#093B32] sm:text-lg">
            {CLIENT_CONFIG.brandName}
          </span>
        </a>

        {/* Zone 2: Single-line Chapter Nav Links (Desktop) */}
        <nav
          aria-label="Proposal Chapters"
          className="hidden xl:flex items-center gap-3 text-[12.5px] font-medium text-[#093B32]/75 2xl:gap-4 2xl:text-[13px]"
        >
          {CHAPTER_NAV.map((chapter) => {
            const isActive = activeChapterId === chapter.id;
            return (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(chapter.id);
                }}
                className={`whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors ${
                  isActive
                    ? 'border-[#093B32] text-[#093B32]'
                    : 'border-transparent hover:border-[#7A522C]/50 hover:text-[#093B32]'
                }`}
              >
                <span className="tabular-metrics mr-1 text-[11px] text-[#7A522C]">{chapter.number}</span>{' '}
                <span>{chapter.shortLabel}</span>
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Direct PDF Download + Order Your Growth CTA + Mobile Drawer Trigger */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={onDownloadPdf}
            aria-label="Download Full Proposal PDF"
            className="inline-flex items-center gap-1 whitespace-nowrap border editorial-hairline bg-[#F2EFE9] px-2.5 py-1.5 text-[11px] font-semibold text-[#093B32] transition-colors hover:bg-[#093B32] hover:text-[#FAF8F4] sm:gap-1.5 sm:px-3.5 sm:py-2 sm:text-xs"
          >
            <Download className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden sm:inline">Download PDF</span>
            <span className="sm:hidden">PDF</span>
          </button>

          <button
            type="button"
            onClick={onOpenBookingModal}
            className="inline-flex items-center whitespace-nowrap bg-[#093B32] px-2.5 py-1.5 text-[11px] font-semibold text-[#FAF8F4] transition-colors hover:bg-[#0d4f43] sm:px-4 sm:py-2 sm:text-xs"
          >
            <span className="hidden sm:inline">Order Your Growth</span>
            <span className="sm:hidden">Order</span>
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-controls="mobile-chapter-drawer"
            aria-label={drawerOpen ? 'Close Chapter Navigation' : 'Open Chapter Navigation'}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center border editorial-hairline text-[#093B32] transition-colors hover:bg-[#F2EFE9] sm:h-9 sm:w-9 xl:hidden"
          >
            {drawerOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Overlay Slide-Down Chapter Drawer (never shifts main layout height) */}
      {drawerOpen && (
        <div
          id="mobile-chapter-drawer"
          className="absolute top-full right-0 left-0 z-40 border-b editorial-hairline bg-[#FAF8F4] px-4 py-4 shadow-xl xl:hidden"
        >
          <p className="eyebrow-label mb-3">Proposal Chapters</p>
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {CHAPTER_NAV.map((chapter) => {
              const isActive = activeChapterId === chapter.id;
              return (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(chapter.id);
                  }}
                  className={`flex items-center justify-between border px-3.5 py-2.5 text-sm transition-colors ${
                    isActive
                      ? 'border-[#093B32] bg-[#093B32] text-[#FAF8F4]'
                      : 'editorial-hairline bg-[#F2EFE9]/60 text-[#093B32] hover:bg-[#F2EFE9]'
                  }`}
                >
                  <span className="font-medium">{chapter.shortLabel}</span>
                  <span
                    className={`tabular-metrics text-xs ${
                      isActive ? 'text-[#FFCA28]' : 'text-[#7A522C]'
                    }`}
                  >
                    {chapter.number}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
