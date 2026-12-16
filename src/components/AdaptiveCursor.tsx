import { useEffect, useRef, useState } from 'react';
import { resolveCursorThemeFromStack, type CursorTheme } from '../utils/cursorLuminance';

export function AdaptiveCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [theme, setTheme] = useState<CursorTheme>('light');
  const [isInteractive, setIsInteractive] = useState(false);

  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluate = () => {
      const shouldEnable =
        finePointer.matches && !reducedMotion.matches && window.innerWidth >= 1024;
      setEnabled(shouldEnable);
      document.body.classList.toggle('custom-cursor-active', shouldEnable);
    };

    evaluate();
    finePointer.addEventListener('change', evaluate);
    reducedMotion.addEventListener('change', evaluate);
    window.addEventListener('resize', evaluate);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      finePointer.removeEventListener('change', evaluate);
      reducedMotion.removeEventListener('change', evaluate);
      window.removeEventListener('resize', evaluate);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let lastSampleTime = 0;
    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;
    let animating = false;

    const sampleStack = (x: number, y: number) => {
      const stack = document.elementsFromPoint(x, y);
      const samples = stack.map((el) => {
        const htmlEl = el as HTMLElement;
        const explicit =
          htmlEl.dataset?.cursorTheme ??
          htmlEl.closest?.('[data-cursor-theme]')?.getAttribute('data-cursor-theme') ??
          null;
        const bg = window.getComputedStyle(el).backgroundColor;
        return { explicitTheme: explicit, backgroundColor: bg };
      });
      setTheme(resolveCursorThemeFromStack(samples));

      const topEl = stack[0] as HTMLElement | undefined;
      const interactive = Boolean(
        topEl?.closest('a, button, input, select, textarea, [role="button"], [data-cursor-interactive="true"]')
      );
      setIsInteractive(interactive);
    };

    const tick = () => {
      const dx = targetX - ringX;
      const dy = targetY - ringY;
      ringX += dx * 0.24;
      ringY += dy * 0.24;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      if (Math.abs(dx) > 0.35 || Math.abs(dy) > 0.35) {
        rafId = requestAnimationFrame(tick);
      } else {
        ringX = targetX;
        ringY = targetY;
        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
        }
        animating = false;
      }
    };

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      }

      if (!animating) {
        animating = true;
        rafId = requestAnimationFrame(tick);
      }

      const now = performance.now();
      if (now - lastSampleTime > 48) {
        lastSampleTime = now;
        sampleStack(targetX, targetY);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isDarkSurface = theme === 'dark';
  const strokeColor = isDarkSurface ? '#FFCA28' : '#121212';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[70] transition-opacity duration-150 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        ref={ringRef}
        className="fixed top-0 left-0 -ml-4 -mt-4 h-8 w-8 rounded-full border transition-[width,height,margin,border-color] duration-150"
        style={{
          borderColor: strokeColor,
          width: isInteractive ? 42 : 30,
          height: isInteractive ? 42 : 30,
          marginLeft: isInteractive ? -21 : -15,
          marginTop: isInteractive ? -21 : -15,
        }}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -ml-[3px] -mt-[3px] h-[6px] w-[6px] rounded-full transition-colors duration-150"
        style={{ backgroundColor: strokeColor }}
      />
    </div>
  );
}
