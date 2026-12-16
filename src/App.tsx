import { useCallback, useEffect, useMemo, useState } from 'react';
import { CHAPTER_NAV } from './data/proposalData';
import { shouldBypassIntro } from './utils/diveAnimation';
import { rexAudio } from './utils/audioEngine';
import { downloadProposalPdf } from './utils/pdfGenerator';
import { AdaptiveCursor } from './components/AdaptiveCursor';
import { Preloader } from './components/Preloader';
import { EspressoIntroPortal } from './components/EspressoIntroPortal';
import { StickyHeader } from './components/StickyHeader';
import { ProposalChapters } from './components/ProposalChapters';
import { ContactBookingModal } from './components/ContactBookingModal';

export default function App() {
  const initialBypass = useMemo(() => {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    return shouldBypassIntro(window.location.search, reduced);
  }, []);

  const [preloaderDone, setPreloaderDone] = useState<boolean>(initialBypass);
  const [introVisible, setIntroVisible] = useState<boolean>(!initialBypass);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [activeChapterId, setActiveChapterId] = useState<string>(CHAPTER_NAV[0].id);
  const [bookingModalOpen, setBookingModalOpen] = useState<boolean>(false);
  const [bookingInitialScope, setBookingInitialScope] = useState<string | undefined>(undefined);

  // Cleanly dispose Web Audio context on unmount
  useEffect(() => {
    return () => {
      rexAudio.dispose();
    };
  }, []);

  // Track active chapter in StickyHeader via IntersectionObserver
  useEffect(() => {
    if (introVisible) return;
    const elements = CHAPTER_NAV.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveChapterId(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [introVisible]);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      rexAudio.unlockAndSetEnabled(next);
      return next;
    });
  }, []);

  const handleEnterProposal = useCallback(() => {
    setIntroVisible(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleReplayEntrance = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIntroVisible(true);
  }, []);

  // Synchronous PDF click handler (zero async/await before doc.save)
  const handleDownloadPdf = useCallback(() => {
    downloadProposalPdf();
  }, []);

  const handleOpenBookingModal = useCallback((scope?: string) => {
    setBookingInitialScope(scope);
    setBookingModalOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#F2EFE9] text-[#093B32]">
      <AdaptiveCursor />

      {!preloaderDone && (
        <Preloader
          bypass={initialBypass}
          onComplete={() => setPreloaderDone(true)}
        />
      )}

      {introVisible && (
        <EspressoIntroPortal
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          onEnterProposal={handleEnterProposal}
        />
      )}

      <div className={introVisible ? 'pointer-events-none select-none' : ''}>
        <StickyHeader
          activeChapterId={activeChapterId}
          onDownloadPdf={handleDownloadPdf}
          onOpenBookingModal={() => handleOpenBookingModal()}
        />

        <ProposalChapters
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          onDownloadPdf={handleDownloadPdf}
          onOpenBookingModal={handleOpenBookingModal}
          onReplayEntrance={handleReplayEntrance}
        />
      </div>

      <ContactBookingModal
        isOpen={bookingModalOpen}
        initialScope={bookingInitialScope}
        onClose={() => setBookingModalOpen(false)}
      />
    </div>
  );
}
