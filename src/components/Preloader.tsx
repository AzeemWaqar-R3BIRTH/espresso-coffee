import { useEffect, useState } from 'react';
import { AGENCY_CONFIG, CLIENT_CONFIG } from '../data/proposalData';

interface PreloaderProps {
  bypass: boolean;
  onComplete: () => void;
}

export function Preloader({ bypass, onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(bypass ? 100 : 12);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (bypass) {
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 680;
    let rafId = 0;
    let fadeTimer = 0;

    const tick = (now: number) => {
      const ratio = Math.min(1, (now - start) / duration);
      setProgress(Math.round(12 + ratio * 88));
      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setFading(true);
        fadeTimer = window.setTimeout(() => {
          onComplete();
        }, 260);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(fadeTimer);
    };
  }, [bypass, onComplete]);

  if (bypass) return null;

  return (
    <div
      data-cursor-theme="dark"
      aria-label="Loading Commercial Growth Proposal"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#093B32] px-6 text-[#FAF8F4] transition-opacity duration-300 ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex w-full max-w-sm flex-col items-center text-center">
        <img
          src="./assets/brand/rex-media-logo-light.png"
          alt={`${AGENCY_CONFIG.name} Logo`}
          className="h-11 w-auto object-contain sm:h-12"
          referrerPolicy="no-referrer"
        />
        <p className="mt-5 font-sans text-xs font-semibold tracking-[0.2em] text-[#E5C6A0] uppercase">
          {CLIENT_CONFIG.brandName} · Commercial Growth Proposal
        </p>

        <div className="mt-6 h-[2px] w-full overflow-hidden bg-[#FAF8F4]/15">
          <div
            className="h-full bg-[#FFCA28] transition-transform duration-100 ease-out origin-left"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
        <span className="tabular-metrics mt-3 text-[11px] tracking-[0.16em] text-[#E5C6A0]/80">
          {progress}%
        </span>
      </div>
    </div>
  );
}
