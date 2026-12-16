import { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, ArrowRight, SkipForward } from 'lucide-react';
import { AGENCY_CONFIG, CLIENT_CONFIG } from '../data/proposalData';
import { DIVE_DURATION_SEC, evaluateEspressoShotDive } from '../utils/diveAnimation';
import { rexAudio } from '../utils/audioEngine';

interface EspressoIntroPortalProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onEnterProposal: () => void;
}

interface CoffeeBean {
  angle: number;
  radiusRatio: number;
  size: number;
  spin: number;
  speed: number;
}

const COFFEE_BEANS: CoffeeBean[] = [
  { angle: 0.35, radiusRatio: 1.38, size: 13, spin: 0.4, speed: 0.16 },
  { angle: 1.15, radiusRatio: 1.54, size: 11, spin: 1.7, speed: -0.12 },
  { angle: 2.15, radiusRatio: 1.44, size: 14, spin: 2.4, speed: 0.14 },
  { angle: 2.92, radiusRatio: 1.62, size: 10, spin: 0.9, speed: -0.18 },
  { angle: 3.85, radiusRatio: 1.42, size: 12, spin: 3.1, speed: 0.11 },
  { angle: 4.82, radiusRatio: 1.55, size: 13, spin: 1.2, speed: -0.15 },
  { angle: 5.58, radiusRatio: 1.36, size: 11, spin: 2.8, speed: 0.13 },
];

export function EspressoIntroPortal({
  soundEnabled,
  onToggleSound,
  onEnterProposal,
}: EspressoIntroPortalProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDiving, setIsDiving] = useState(false);
  const diveStartMsRef = useRef<number | null>(null);
  const pointerRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const finishedRef = useRef(false);
  const onEnterRef = useRef(onEnterProposal);
  onEnterRef.current = onEnterProposal;

  const triggerDive = useCallback(() => {
    if (diveStartMsRef.current !== null || finishedRef.current) return;
    diveStartMsRef.current = performance.now();
    setIsDiving(true);
    rexAudio.playEspressoDiveCue();
  }, []);

  const handleSkip = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    window.scrollTo({ top: 0, behavior: 'auto' });
    onEnterRef.current();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        triggerDive();
      } else if (event.key === 'Escape') {
        event.preventDefault();
        handleSkip();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [triggerDive, handleSkip]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    const mountMs = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(320, rect.width);
      height = Math.max(360, rect.height);
      dpr = width > 1000 ? 1 : Math.min(1.5, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerRef.current.targetX = Math.max(-1, Math.min(1, nx));
      pointerRef.current.targetY = Math.max(-1, Math.min(1, ny));
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let lastRenderMs = 0;

    const drawRoastedBean = (bx: number, by: number, size: number, rotation: number, alpha: number) => {
      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(rotation);
      ctx.globalAlpha = alpha;

      // Soft warm ground shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
      ctx.beginPath();
      ctx.ellipse(2, 4, size * 0.95, size * 0.62, 0, 0, Math.PI * 2);
      ctx.fill();

      // Roasted Arabica body
      const beanGrad = ctx.createRadialGradient(-size * 0.25, -size * 0.2, size * 0.1, 0, 0, size);
      beanGrad.addColorStop(0, '#6B3E26');
      beanGrad.addColorStop(0.55, '#3E2012');
      beanGrad.addColorStop(1, '#1E0E08');
      ctx.fillStyle = beanGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, size, size * 0.68, 0, 0, Math.PI * 2);
      ctx.fill();

      // Center S-seam highlight
      ctx.strokeStyle = 'rgba(229, 198, 160, 0.55)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-size * 0.72, 0);
      ctx.bezierCurveTo(-size * 0.25, -size * 0.22, size * 0.25, size * 0.22, size * 0.72, 0);
      ctx.stroke();

      ctx.restore();
    };

    const renderFrame = (now: number) => {
      if (finishedRef.current) return;

      const isActiveDive = diveStartMsRef.current !== null;
      const minInterval = isActiveDive ? 16 : 36;
      if (now - lastRenderMs < minInterval) {
        rafId = requestAnimationFrame(renderFrame);
        return;
      }
      lastRenderMs = now;

      const idleSec = (now - mountMs) / 1000;
      const elapsedDive =
        diveStartMsRef.current !== null ? (now - diveStartMsRef.current) / 1000 : 0;
      const pose = evaluateEspressoShotDive(elapsedDive);

      // Smooth pointer parallax easing
      pointerRef.current.x += (pointerRef.current.targetX - pointerRef.current.x) * 0.08;
      pointerRef.current.y += (pointerRef.current.targetY - pointerRef.current.y) * 0.08;

      ctx.save();
      ctx.scale(dpr, dpr);

      // 1. Deep Forest architectural backdrop with warm golden ambient vignette
      const bgGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.44,
        24,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.78
      );
      bgGrad.addColorStop(0, '#125447');
      bgGrad.addColorStop(0.45, '#093B32');
      bgGrad.addColorStop(1, '#041C17');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Compute responsive unit scale so the entire espresso apparatus fits cleanly between top bar & bottom dock
      const isCompact = width < 640;
      const safeHeight = height - (isCompact ? 225 : 200);
      const baseUnit = Math.min(width * 0.42, safeHeight * 0.42, 168);

      const floatY = Math.sin(idleSec * 1.9) * 5 * (1 - pose.centerShift);
      const parallaxX = pointerRef.current.x * 12 * (1 - pose.centerShift);
      const parallaxY = pointerRef.current.y * 8 * (1 - pose.centerShift);

      // Center of the espresso scene (cup mouth sits slightly below vertical center, then lifts to center on dive)
      const sceneX = width * 0.5 + parallaxX;
      const baseCupY = height * (isCompact ? 0.51 : 0.53) + floatY + parallaxY;
      const cupMouthY = baseCupY + (height * 0.5 - baseCupY) * pose.centerShift;

      // Subtle architectural compass rings behind apparatus
      ctx.save();
      ctx.translate(sceneX, cupMouthY - baseUnit * 0.08);
      ctx.strokeStyle = 'rgba(229, 198, 160, 0.11)';
      ctx.lineWidth = 1;
      [1.25, 1.55, 1.9].forEach((mult) => {
        ctx.beginPath();
        ctx.arc(0, 0, baseUnit * mult, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.restore();

      // Apply smooth 2D zoom plunging directly into the demitasse crema mouth
      ctx.save();
      ctx.translate(sceneX, cupMouthY);
      ctx.scale(pose.zoomFactor, pose.zoomFactor);

      // Orbiting roasted coffee beans around the saucer (fade softly as camera plunges)
      const beanAlpha = Math.max(0, 1 - pose.ringExpansion * 1.8);
      if (beanAlpha > 0.01) {
        COFFEE_BEANS.forEach((bean) => {
          const theta = bean.angle + idleSec * bean.speed;
          const bx = Math.cos(theta) * baseUnit * bean.radiusRatio * 1.05;
          const by = Math.sin(theta) * baseUnit * bean.radiusRatio * 0.52 + baseUnit * 0.34;
          drawRoastedBean(
            bx,
            by,
            (bean.size / 150) * baseUnit * 1.12,
            bean.spin + idleSec * bean.speed * 2,
            beanAlpha * 0.92
          );
        });
      }

      // 2. Saucer & Carved Brass Plate beneath Demitasse
      const saucerY = baseUnit * 0.62;
      ctx.save();
      ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
      ctx.beginPath();
      ctx.ellipse(0, saucerY + baseUnit * 0.09, baseUnit * 1.04, baseUnit * 0.25, 0, 0, Math.PI * 2);
      ctx.fill();

      const saucerGrad = ctx.createLinearGradient(-baseUnit, saucerY, baseUnit, saucerY);
      saucerGrad.addColorStop(0, '#D7CEBF');
      saucerGrad.addColorStop(0.5, '#FAF8F4');
      saucerGrad.addColorStop(1, '#CFC5B4');
      ctx.fillStyle = saucerGrad;
      ctx.beginPath();
      ctx.ellipse(0, saucerY, baseUnit * 0.96, baseUnit * 0.22, 0, 0, Math.PI * 2);
      ctx.fill();

      // Gold saucer rim
      ctx.strokeStyle = '#C99A3B';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, saucerY, baseUnit * 0.93, baseUnit * 0.205, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Inner saucer well
      ctx.strokeStyle = 'rgba(122, 82, 44, 0.28)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(0, saucerY, baseUnit * 0.52, baseUnit * 0.11, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // 3. Fluted Ivory Ceramic Espresso Demitasse Cup
      const cupTopW = baseUnit * 0.68;
      const cupBottomW = baseUnit * 0.42;
      const cupHeight = baseUnit * 0.62;
      const cupRimRx = cupTopW;
      const cupRimRy = baseUnit * (0.21 + pose.centerShift * 0.42);

      // Ceramic handle (right side)
      ctx.save();
      ctx.strokeStyle = '#F3EFE7';
      ctx.lineWidth = Math.max(7, baseUnit * 0.085);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(cupTopW * 0.94, cupHeight * 0.42, baseUnit * 0.21, -Math.PI * 0.45, Math.PI * 0.48);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(122, 82, 44, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();

      // Cup outer body silhouette
      const cupGrad = ctx.createLinearGradient(-cupTopW, 0, cupTopW, 0);
      cupGrad.addColorStop(0, '#DDD4C6');
      cupGrad.addColorStop(0.28, '#FAF8F4');
      cupGrad.addColorStop(0.75, '#F2ECE1');
      cupGrad.addColorStop(1, '#C9BFA9');
      ctx.fillStyle = cupGrad;
      ctx.beginPath();
      ctx.moveTo(-cupTopW, 0);
      ctx.bezierCurveTo(-cupTopW * 0.96, cupHeight * 0.65, -cupBottomW * 1.1, cupHeight, -cupBottomW, cupHeight);
      ctx.ellipse(0, cupHeight, cupBottomW, baseUnit * 0.1, 0, Math.PI, 0, true);
      ctx.bezierCurveTo(cupBottomW * 1.1, cupHeight, cupTopW * 0.96, cupHeight * 0.65, cupTopW, 0);
      ctx.closePath();
      ctx.fill();

      // Subtle gold filigree band around cup waist
      ctx.strokeStyle = 'rgba(201, 154, 59, 0.72)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-cupTopW * 0.96, baseUnit * 0.12);
      ctx.quadraticCurveTo(0, baseUnit * 0.28, cupTopW * 0.96, baseUnit * 0.12);
      ctx.stroke();

      // Espresso Crest Monogram on cup front (fades smoothly during top-down dive)
      if (pose.centerShift < 0.7) {
        ctx.save();
        ctx.globalAlpha = 1 - pose.centerShift / 0.7;
        ctx.fillStyle = '#093B32';
        ctx.font = `600 ${Math.round(baseUnit * 0.145)}px "Fraunces", Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('espresso', 0, cupHeight * 0.52);
        ctx.restore();
      }

      // Cup inner chamber & golden crema surface
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(0, 0, cupRimRx, cupRimRy, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#190C07';
      ctx.fill();

      ctx.save();
      ctx.clip();

      // Rising liquid espresso + rich tiger-stripe golden crema
      const cremaScale = 0.76 + pose.pourProgress * 0.22;
      const cremaGrad = ctx.createRadialGradient(
        0,
        0,
        baseUnit * 0.04,
        0,
        0,
        cupRimRx * cremaScale
      );
      cremaGrad.addColorStop(0, pose.cremaBloom > 0.1 ? '#FFCA28' : '#7A4620');
      cremaGrad.addColorStop(0.28, '#D9933B');
      cremaGrad.addColorStop(0.62, '#8F4D1E');
      cremaGrad.addColorStop(0.88, '#46210E');
      cremaGrad.addColorStop(1, '#1E0D07');
      ctx.fillStyle = cremaGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, cupRimRx * 0.96, cupRimRy * 0.96, 0, 0, Math.PI * 2);
      ctx.fill();

      // 4 Concentric Glowing Crema Parallax Rings + Spinning Rosetta Vortex inside chamber
      ctx.save();
      ctx.rotate(pose.vortexRotationRad + idleSec * 0.22);
      const ringAlpha = 0.24 + pose.cremaBloom * 0.62;
      for (let r = 1; r <= 4; r += 1) {
        const radiusFrac = (0.18 * r) + pose.ringExpansion * 0.08 * r;
        ctx.strokeStyle =
          r % 2 === 0
            ? `rgba(255, 202, 40, ${ringAlpha * (1 - r * 0.14)})`
            : `rgba(229, 198, 160, ${ringAlpha * (1 - r * 0.12)})`;
        ctx.lineWidth = r === 1 ? 2.4 : 1.7;
        ctx.beginPath();
        ctx.ellipse(
          0,
          0,
          cupRimRx * radiusFrac,
          cupRimRy * radiusFrac,
          0,
          0,
          Math.PI * 2
        );
        ctx.stroke();
      }

      // Stylized botanical rosetta / crema petals blooming on shot pull
      const petalCount = 8;
      const petalAlpha = 0.22 + pose.cremaBloom * 0.68;
      for (let p = 0; p < petalCount; p += 1) {
        const pAngle = (p / petalCount) * Math.PI * 2;
        ctx.save();
        ctx.rotate(pAngle);
        ctx.strokeStyle = `rgba(250, 248, 244, ${petalAlpha * 0.62})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(
          cupRimRx * 0.22,
          -cupRimRy * 0.18,
          cupRimRx * 0.56,
          0
        );
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
      ctx.restore(); // end inner chamber clip

      // Crisp ceramic rim + gold lip
      ctx.strokeStyle = '#FAF8F4';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, cupRimRx, cupRimRy, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#D9A741';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, cupRimRx * 0.96, cupRimRy * 0.96, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // 4. Precision Brass Espresso Portafilter & Twin Extraction Streams (recedes upward as camera dives)
      const headLift = pose.centerShift * baseUnit * 1.45;
      const headAlpha = Math.max(0, 1 - pose.centerShift * 1.7);
      if (headAlpha > 0.02) {
        ctx.save();
        ctx.globalAlpha = headAlpha;
        ctx.translate(0, -baseUnit * 0.92 - headLift);

        // Twin glossy espresso extraction streams pouring from spouts into cup
        if (pose.pourProgress > 0.02 && pose.pourProgress < 0.99) {
          const streamLen = baseUnit * 0.92 * Math.min(1, pose.pourProgress * 1.65);
          const streamFade = pose.pourProgress > 0.78 ? 1 - (pose.pourProgress - 0.78) / 0.22 : 1;
          const wobble = Math.sin(idleSec * 24) * 1.2;

          [-baseUnit * 0.14, baseUnit * 0.14].forEach((sx) => {
            const streamGrad = ctx.createLinearGradient(sx, baseUnit * 0.22, sx, baseUnit * 0.22 + streamLen);
            streamGrad.addColorStop(0, `rgba(255, 202, 40, ${0.95 * streamFade})`);
            streamGrad.addColorStop(0.35, `rgba(181, 106, 38, ${0.95 * streamFade})`);
            streamGrad.addColorStop(1, `rgba(74, 34, 14, ${0.95 * streamFade})`);
            ctx.strokeStyle = streamGrad;
            ctx.lineWidth = Math.max(3.5, baseUnit * 0.036);
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(sx, baseUnit * 0.22);
            ctx.quadraticCurveTo(sx + wobble, baseUnit * 0.22 + streamLen * 0.5, sx * 0.85, baseUnit * 0.22 + streamLen);
            ctx.stroke();
          });
        }

        // Group head collar (brushed brass cylinder)
        const groupGrad = ctx.createLinearGradient(-baseUnit * 0.54, 0, baseUnit * 0.54, 0);
        groupGrad.addColorStop(0, '#7B5825');
        groupGrad.addColorStop(0.3, '#E8C57B');
        groupGrad.addColorStop(0.55, '#FFF1C1');
        groupGrad.addColorStop(0.85, '#B68536');
        groupGrad.addColorStop(1, '#68471C');

        ctx.fillStyle = groupGrad;
        ctx.beginPath();
        ctx.roundRect(-baseUnit * 0.46, -baseUnit * 0.24, baseUnit * 0.92, baseUnit * 0.26, 6);
        ctx.fill();

        // Portafilter basket
        ctx.fillStyle = '#1E1A17';
        ctx.beginPath();
        ctx.roundRect(-baseUnit * 0.4, 0, baseUnit * 0.8, baseUnit * 0.2, [2, 2, 16, 16]);
        ctx.fill();

        // Brass double-spout yoke
        ctx.fillStyle = groupGrad;
        ctx.beginPath();
        ctx.roundRect(-baseUnit * 0.22, baseUnit * 0.16, baseUnit * 0.44, baseUnit * 0.09, 4);
        ctx.fill();

        // Rotating walnut & brass portafilter handle (swings across 118 deg lock arc)
        const lockRad = ((pose.lockAngleDeg - 28) * Math.PI) / 180;
        const handleTipX = Math.cos(lockRad) * baseUnit * 0.95;
        const handleDepthScale = 0.85 + Math.sin(lockRad) * 0.2;

        ctx.save();
        ctx.strokeStyle = '#D9A741';
        ctx.lineWidth = Math.max(5, baseUnit * 0.06);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(0, baseUnit * 0.08);
        ctx.lineTo(handleTipX * 0.46, baseUnit * 0.09);
        ctx.stroke();

        // Turned walnut handle grip
        ctx.strokeStyle = '#522C18';
        ctx.lineWidth = Math.max(10, baseUnit * 0.11 * handleDepthScale);
        ctx.beginPath();
        ctx.moveTo(handleTipX * 0.44, baseUnit * 0.09);
        ctx.lineTo(handleTipX, baseUnit * 0.1);
        ctx.stroke();

        // Brass end cap glint
        ctx.fillStyle = '#FFCA28';
        ctx.beginPath();
        ctx.arc(handleTipX, baseUnit * 0.1, Math.max(4, baseUnit * 0.045), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.restore();
      }

      // 5. Feathered Warm Steam Ribbons rising from demitasse
      const steamAlpha = Math.max(0.18 * (1 - pose.ringExpansion), pose.steamOpacity * 0.72);
      if (steamAlpha > 0.02) {
        ctx.save();
        ctx.globalAlpha = steamAlpha;
        [-baseUnit * 0.22, 0, baseUnit * 0.24].forEach((offsetX, idx) => {
          const wave = Math.sin(idleSec * 2.1 + idx * 1.7) * 14;
          const steamGrad = ctx.createLinearGradient(0, -baseUnit * 0.05, 0, -baseUnit * 0.85);
          steamGrad.addColorStop(0, 'rgba(250, 248, 244, 0.48)');
          steamGrad.addColorStop(0.55, 'rgba(229, 198, 160, 0.24)');
          steamGrad.addColorStop(1, 'rgba(250, 248, 244, 0)');
          ctx.strokeStyle = steamGrad;
          ctx.lineWidth = 6 + idx * 1.5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(offsetX, -baseUnit * 0.04);
          ctx.bezierCurveTo(
            offsetX + wave,
            -baseUnit * 0.34,
            offsetX - wave * 0.9,
            -baseUnit * 0.58,
            offsetX + wave * 0.5,
            -baseUnit * 0.88
          );
          ctx.stroke();
        });
        ctx.restore();
      }

      ctx.restore(); // end zoom transform

      // 6. Warm Editorial Veil Crossfade into Chapter 01
      if (pose.veilOpacity > 0.005) {
        ctx.fillStyle = `rgba(242, 239, 233, ${pose.veilOpacity})`;
        ctx.fillRect(0, 0, width, height);
      }

      ctx.restore();

      if (pose.isComplete) {
        finishedRef.current = true;
        window.scrollTo({ top: 0, behavior: 'auto' });
        onEnterRef.current();
        return;
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <section
      data-cursor-theme="dark"
      data-testid="espresso-intro-portal"
      data-state={isDiving ? 'diving' : 'idle'}
      aria-label="Interactive 2D Espresso Shot Entrance"
      className="fixed inset-0 z-40 flex flex-col justify-between overflow-hidden bg-[#093B32] text-[#FAF8F4]"
    >
      {/* Interactive 2D Espresso Shot Canvas */}
      <canvas
        ref={canvasRef}
        onClick={triggerDive}
        aria-label="Click the Espresso cup to pull shot and enter proposal"
        className="absolute inset-0 h-full w-full cursor-pointer"
      />

      {/* Top Overlay Controls */}
      <div className="relative z-10 flex items-center justify-between gap-2 px-4 py-4 sm:gap-4 sm:px-8 sm:py-6">
        <div className="flex min-w-0 shrink items-center gap-2 sm:gap-3">
          <img
            src="./assets/brand/rex-media-logo-light.png"
            alt={`${AGENCY_CONFIG.name} Logo`}
            className="h-5 w-auto shrink-0 object-contain sm:h-8"
            referrerPolicy="no-referrer"
          />
          <span className="hidden h-5 w-[1px] bg-[#E5C6A0]/35 sm:inline-block" aria-hidden="true" />
          <span className="hidden font-serif text-base font-medium tracking-tight text-[#FAF8F4] sm:inline sm:text-lg">
            {CLIENT_CONFIG.brandName}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute Proposal Audio' : 'Enable Proposal Audio'}
            className="inline-flex items-center gap-1.5 whitespace-nowrap border border-[#E5C6A0]/30 bg-[#062822]/80 px-2.5 py-1.5 text-[11px] font-medium text-[#FAF8F4] transition-colors hover:border-[#FFCA28] hover:text-[#FFCA28] sm:px-4 sm:py-2 sm:text-xs"
          >
            {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
          </button>

          <button
            type="button"
            onClick={handleSkip}
            className="inline-flex items-center gap-1.5 whitespace-nowrap border border-[#E5C6A0]/30 bg-[#062822]/80 px-2.5 py-1.5 text-[11px] font-medium text-[#E5C6A0] transition-colors hover:border-[#FAF8F4] hover:text-[#FAF8F4] sm:px-4 sm:py-2 sm:text-xs"
          >
            <span>Skip Intro</span>
            <SkipForward className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Non-blocking Compact Bottom Dock */}
      <div className="relative z-10 flex flex-col items-center px-5 pb-7 text-center sm:pb-9">
        <p className="font-sans text-[11px] font-semibold tracking-[0.2em] text-[#E5C6A0] uppercase">
          {CLIENT_CONFIG.brandName} · Karachi Commercial Growth Proposal · {AGENCY_CONFIG.instagramHandle}
        </p>

        <button
          type="button"
          onClick={triggerDive}
          disabled={isDiving}
          className="mt-3 inline-flex items-center gap-2.5 whitespace-nowrap bg-[#FFCA28] px-6 py-3.5 text-sm font-semibold text-[#093B32] transition-transform duration-150 hover:scale-[1.02] hover:bg-[#ffd658] active:scale-[0.99] disabled:opacity-75 sm:px-7"
        >
          <span>{isDiving ? 'Extracting Shot & Entering Proposal' : 'Pull Espresso Shot & Enter Proposal'}</span>
          <ArrowRight className="h-4 w-4" />
        </button>

        <p className="mt-2.5 text-xs text-[#E5C6A0]/80">
          Tap the espresso cup or press Enter · Press Escape to skip · {DIVE_DURATION_SEC.toFixed(2)}s sequence
        </p>
      </div>
    </section>
  );
}
