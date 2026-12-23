import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

// Crisp blocky pixel-inspired letterform paths (each letter fits a 10×12 grid)
const GLYPHS = {
  P: 'M0 0 H9 V1 H10 V6 H9 V7 H3 V12 H0 Z M3 2.5 V4.5 H7 V2.5 Z',
  O: 'M1 0 H9 V1 H10 V11 H9 V12 H1 V11 H0 V1 H1 Z M3 2.5 V9.5 H7 V2.5 Z',
  R: 'M0 0 H9 V1 H10 V6 H9 V7 H7 L10 12 H6.6 L3.8 7 H3 V12 H0 Z M3 2.5 V4.6 H7 V2.5 Z',
  V: 'M0 0 H3.1 L5 7.4 L6.9 0 H10 L6.8 12 H3.2 Z',
  E: 'M0 0 H10 V2.6 H3.1 V4.7 H8.8 V7.3 H3.1 V9.4 H10 V12 H0 Z',
  S: 'M1 0 H10 V2.6 H3.2 V4.6 H9 V5.6 H10 V11 H9 V12 H0 V9.4 H6.8 V7.2 H1 V6.2 H0 V1 H1 Z',
  H: 'M0 0 H3.1 V4.7 H6.9 V0 H10 V12 H6.9 V7.3 H3.1 V12 H0 Z',
};

const WORD = 'PORVESH';
const STEP_X = 11.8;
const VIEW_W = WORD.length * STEP_X - 1.8 + 4;
const VIEW_H = 19;
const DEPTH_LAYERS = [4.0, 3.3, 2.6, 1.9, 1.2, 0.55];

// Deterministic voxel dust / sparkle trail kicked up during the sweep
const SWEEP_SPARKS = Array.from({ length: 22 }, (_, i) => {
  const tones = ['#F5DABF', '#6C151E', '#2F928B', '#F0CF16', '#D6727C'];
  return {
    id: i,
    leftPct: 6 + (i / 21) * 86,
    topOffset: ((i * 37) % 100) - 50,
    driftX: 60 + (i % 4) * 38,
    driftY: ((i % 2 === 0 ? -1 : 1) * (24 + (i % 5) * 14)),
    size: 8 + (i % 3) * 5,
    color: tones[i % tones.length],
    delay: 1.05 + (i / 21) * 1.15,
  };
});

/**
 * Reusable 3D glossy extruded "PORVESH" SVG wordmark
 * styled to match both the chunky Minecraft outline and the 3D glass globe.
 */
function PorveshWordmarkSvg({ idPrefix, className = '' }) {
  const letters = useMemo(
    () =>
      WORD.split('').map((char, index) => ({
        char,
        x: 2 + index * STEP_X,
        d: GLYPHS[char],
      })),
    []
  );

  const faceId = `${idPrefix}-glassFace`;
  const specId = `${idPrefix}-spec`;
  const depthId = `${idPrefix}-depth`;
  const clipId = `${idPrefix}-frontClip`;

  return (
    <svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      className={`h-auto w-full ${className}`}
      role="presentation"
    >
      <defs>
        <linearGradient id={faceId} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="rgba(245, 218, 191, 0.82)" />
          <stop offset="28%" stopColor="rgba(42, 138, 131, 0.62)" />
          <stop offset="68%" stopColor="rgba(15, 61, 58, 0.94)" />
          <stop offset="100%" stopColor="rgba(108, 21, 30, 0.88)" />
        </linearGradient>

        <linearGradient id={specId} x1="0%" y1="0%" x2="100%" y2="85%">
          <stop offset="0%" stopColor="rgba(255, 252, 248, 0.62)" />
          <stop offset="32%" stopColor="rgba(245, 218, 191, 0.16)" />
          <stop offset="56%" stopColor="rgba(245, 218, 191, 0)" />
          <stop offset="100%" stopColor="rgba(108, 21, 30, 0.28)" />
        </linearGradient>

        <linearGradient id={depthId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#071F1D" />
          <stop offset="55%" stopColor="#1E0609" />
          <stop offset="100%" stopColor="#6C151E" />
        </linearGradient>

        <clipPath id={clipId}>
          {letters.map((l) => (
            <path
              key={`clip-${l.char}-${l.x}`}
              d={l.d}
              transform={`translate(${l.x}, 1.4)`}
              fillRule="evenodd"
            />
          ))}
        </clipPath>
      </defs>

      {/* Stacked 3D Block Extrusion */}
      {DEPTH_LAYERS.map((dy, idx) => (
        <g key={dy} transform={`translate(0, ${1.4 + dy})`}>
          {letters.map((l) => (
            <path
              key={`d-${idx}-${l.char}-${l.x}`}
              d={l.d}
              transform={`translate(${l.x}, 0)`}
              fillRule="evenodd"
              fill={idx === 0 ? '#041211' : `url(#${depthId})`}
              stroke={idx === 0 ? '#F5DABF' : '#041211'}
              strokeOpacity={idx === 0 ? 0.38 : 0.85}
              strokeWidth={idx === 0 ? 0.55 : 0.4}
              strokeLinejoin="miter"
            />
          ))}
        </g>
      ))}

      {/* Front Translucent Glossy Glass Face */}
      <g transform="translate(0, 1.4)">
        {letters.map((l) => (
          <path
            key={`f-${l.char}-${l.x}`}
            d={l.d}
            transform={`translate(${l.x}, 0)`}
            fillRule="evenodd"
            fill={`url(#${faceId})`}
            stroke="#F5DABF"
            strokeOpacity="0.92"
            strokeWidth="0.48"
            strokeLinejoin="miter"
          />
        ))}
      </g>

      {/* Subtle globe wireframe arcs + hairline cracks clipped onto front face */}
      <g clipPath={`url(#${clipId})`} opacity="0.54">
        <rect x="0" y="0" width={VIEW_W} height={VIEW_H} fill={`url(#${specId})`} />
        <ellipse
          cx={VIEW_W * 0.5}
          cy="8"
          rx={VIEW_W * 0.55}
          ry="3.2"
          fill="none"
          stroke="#F5DABF"
          strokeWidth="0.22"
          strokeOpacity="0.62"
        />
        <ellipse
          cx={VIEW_W * 0.5}
          cy="8"
          rx="18"
          ry="14"
          fill="none"
          stroke="#F5DABF"
          strokeWidth="0.2"
          strokeOpacity="0.5"
        />
        <ellipse
          cx={VIEW_W * 0.5}
          cy="8"
          rx="34"
          ry="14"
          fill="none"
          stroke="#F5DABF"
          strokeWidth="0.2"
          strokeOpacity="0.4"
        />
        <polyline points="6,1.4 6,4.2 8.2,4.2" fill="none" stroke="#041211" strokeWidth="0.32" strokeOpacity="0.65" />
        <polyline points="20,9.5 20,7.2 22.4,7.2" fill="none" stroke="#041211" strokeWidth="0.3" strokeOpacity="0.6" />
        <polyline points="38,2.2 38,5.1 40.5,5.1" fill="none" stroke="#041211" strokeWidth="0.3" strokeOpacity="0.58" />
        <polyline points="56,11.2 56,8.8 54,8.8" fill="none" stroke="#041211" strokeWidth="0.32" strokeOpacity="0.6" />
        <polyline points="73,2.5 73,5.2 75.5,5.2" fill="none" stroke="#041211" strokeWidth="0.3" strokeOpacity="0.62" />
        <ellipse cx="14" cy="3.6" rx="10" ry="2.2" fill="rgba(255,252,248,0.34)" />
        <ellipse cx="52" cy="3.4" rx="11" ry="2.0" fill="rgba(245,218,191,0.28)" />
      </g>
    </svg>
  );
}

/**
 * Animated running royal voxel character holding a glowing pixel sweeper/broom
 * that charges across the screen and sweeps "PORVESH" right off the viewport.
 */
function SweepingMinecraftCharacter() {
  return (
    <div className="relative flex items-center select-none">
      {/* Crisp animated running pixel character SVG */}
      <svg
        viewBox="0 0 38 42"
        shapeRendering="crispEdges"
        className="h-40 w-36 drop-shadow-[0_18px_28px_rgba(0,0,0,0.72)] sm:h-52 sm:w-48 md:h-64 md:w-60"
        aria-hidden="true"
      >
        {/* Back leg (animated stride) */}
        <motion.g
          style={{ transformOrigin: '14px 25px' }}
          animate={{ rotate: [26, -26, 26] }}
          transition={{ duration: 0.34, repeat: Infinity, ease: 'linear' }}
        >
          <rect x="11.5" y="25" width="4.5" height="2" fill="#8C0000" />
          <rect x="11.5" y="27" width="4.5" height="4" fill="#4A4A4A" />
          <rect x="11.5" y="27" width="1.5" height="1.5" fill="#7D7D7D" />
          <rect x="13" y="28.5" width="1.5" height="1.5" fill="#7D7D7D" />
          <rect x="11.5" y="31" width="4.5" height="5" fill="#353535" />
          <rect x="11.5" y="36" width="4.5" height="3" fill="#0B0B0B" />
        </motion.g>

        {/* Front leg (opposite stride) */}
        <motion.g
          style={{ transformOrigin: '16px 25px' }}
          animate={{ rotate: [-26, 26, -26] }}
          transition={{ duration: 0.34, repeat: Infinity, ease: 'linear' }}
        >
          <rect x="14" y="25" width="5" height="2" fill="#B80000" />
          <rect x="14" y="27" width="5" height="4.5" fill="#525252" />
          <rect x="14" y="27" width="1.6" height="1.6" fill="#9A9A9A" />
          <rect x="15.6" y="28.6" width="1.6" height="1.6" fill="#9A9A9A" />
          <rect x="17.2" y="27" width="1.8" height="1.6" fill="#9A9A9A" />
          <rect x="14" y="31.5" width="5" height="4.5" fill="#3E3E3E" />
          <rect x="14" y="36" width="5" height="3" fill="#080808" />
        </motion.g>

        {/* Flowing crimson royal coat torso */}
        <rect x="11" y="13" width="9" height="13" fill="#B80000" />
        <rect x="14" y="13" width="4" height="11" fill="#F3F3F3" />
        <rect x="13" y="13" width="1" height="11" fill="#C4C4C4" />
        <rect x="18" y="13" width="1" height="11" fill="#C4C4C4" />
        {/* Gold buttons */}
        <rect x="15.5" y="15" width="1.3" height="1.3" fill="#F9DC1B" />
        <rect x="15.5" y="17.5" width="1.3" height="1.3" fill="#F9DC1B" />
        <rect x="15.5" y="20" width="1.3" height="1.3" fill="#F9DC1B" />
        {/* Red sash belt */}
        <rect x="13.5" y="22" width="5" height="2" fill="#D90808" />
        <rect x="12" y="24" width="7" height="1.2" fill="#E6E6E6" />
        {/* Cape fluttering slightly behind */}
        <motion.path
          d="M11 14 L5 20 L4 27 L11 25 Z"
          fill="#8E0000"
          animate={{ scaleY: [0.94, 1.08, 0.94] }}
          transition={{ duration: 0.28, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '11px 14px' }}
        />

        {/* Head (pink pixel face looking forward right) */}
        <rect x="10.5" y="4" width="10" height="9" fill="#EBA9B0" />
        <rect x="10.5" y="4" width="3" height="9" fill="#D48790" />
        {/* Wide-set eye & snout facing right */}
        <rect x="17" y="7.5" width="1.4" height="1.4" fill="#FFFFFF" />
        <rect x="18.4" y="7.5" width="1.4" height="1.4" fill="#101010" />
        <rect x="16.5" y="9.5" width="4" height="2.4" fill="#F4C1C6" />
        <rect x="17" y="10.2" width="1" height="1" fill="#6F363B" />
        <rect x="19.3" y="10.2" width="1" height="1" fill="#6F363B" />

        {/* Raised 3D Jeweled Gold Crown */}
        <rect x="10" y="2" width="11" height="3" fill="#E0BA0B" />
        <rect x="10" y="0.5" width="1.6" height="1.8" fill="#F0CF16" />
        <rect x="13" y="0.5" width="1.6" height="1.8" fill="#F0CF16" />
        <rect x="16" y="0.5" width="1.6" height="1.8" fill="#F0CF16" />
        <rect x="19.4" y="0.5" width="1.6" height="1.8" fill="#F0CF16" />
        {/* Jewels */}
        <rect x="11.2" y="2.8" width="1.4" height="1.4" fill="#7D22B5" />
        <rect x="14.2" y="2.8" width="1.4" height="1.4" fill="#2A63EA" />
        <rect x="17.2" y="2.8" width="1.4" height="1.4" fill="#78CE2C" />
        <rect x="19.2" y="2.8" width="1.2" height="1.4" fill="#B5192B" />

        {/* Swinging front arm + pixel broom/sweeper */}
        <motion.g
          style={{ transformOrigin: '16px 15px' }}
          animate={{ rotate: [-14, 18, -14] }}
          transition={{ duration: 0.28, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Sleeve + fur cuff + pink hand */}
          <rect x="15" y="14" width="10" height="4" fill="#B80000" />
          <rect x="23" y="14" width="2.2" height="4" fill="#DCDCDC" />
          <rect x="25.2" y="14" width="2.4" height="4" fill="#EBA9B0" />

          {/* Sweeping pixel broom / blade handle */}
          <rect x="25.5" y="3" width="2.2" height="27" fill="#8B5A2B" transform="rotate(-18 26 16)" />
          {/* Glossy cream/gold/emerald sweeper head */}
          <g transform="translate(27, 25) rotate(-18)">
            <rect x="-4" y="0" width="9" height="2.4" fill="#F0CF16" />
            <rect x="-5" y="2.4" width="11" height="4.5" fill="#F5DABF" />
            <rect x="-5" y="5.4" width="11" height="1.8" fill="#6C151E" />
            <rect x="-3" y="2.4" width="1" height="4.8" fill="#D4AC86" />
            <rect x="0" y="2.4" width="1" height="4.8" fill="#D4AC86" />
            <rect x="3" y="2.4" width="1" height="4.8" fill="#D4AC86" />
          </g>
        </motion.g>
      </svg>

      {/* Luminous sweep shock-arc in front of the sweeper */}
      <motion.span
        aria-hidden="true"
        animate={{ opacity: [0.45, 0.95, 0.45], scaleY: [0.92, 1.12, 0.92] }}
        transition={{ duration: 0.28, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none -ml-6 h-36 w-10 rounded-full bg-gradient-to-r from-transparent via-cream/65 to-cream/20 blur-md sm:h-48 sm:w-12"
      />
    </div>
  );
}

/**
 * Interactive 3D extruded "PORVESH" name plate:
 * Click zooms the text to fill the entire screen, then the Minecraft-style
 * royal character sprints across and sweeps the giant text right off screen.
 */
export default function Name3DPlate() {
  const prefersReducedMotion = useReducedMotion();
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [isRespawning, setIsRespawning] = useState(false);
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  useEffect(() => {
    if (!overlayOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        clearTimers();
        setOverlayOpen(false);
        setIsRespawning(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [overlayOpen]);

  const triggerAnimation = () => {
    if (overlayOpen) return;
    clearTimers();
    setOverlayOpen(true);
    setIsRespawning(true);

    const totalMs = prefersReducedMotion ? 1100 : 3250;
    const t1 = window.setTimeout(() => {
      setOverlayOpen(false);
      // Let small name softly pop back into place right as overlay clears
      const t2 = window.setTimeout(() => setIsRespawning(false), 320);
      timersRef.current.push(t2);
    }, totalMs);
    timersRef.current = [t1];
  };

  const skipAnimation = () => {
    clearTimers();
    setOverlayOpen(false);
    setIsRespawning(false);
  };

  return (
    <>
      {/* Small interactive 3D name plate beneath the Hero character */}
      <div className="relative mt-2 flex min-h-[76px] w-full flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {!isRespawning ? (
            <motion.button
              key="porvesh-inline"
              type="button"
              onClick={triggerAnimation}
              aria-label="Click Porvesh to play full-screen sweep animation"
              initial={{ opacity: 0, scale: 0.78, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.3 }}
              whileHover={!prefersReducedMotion ? { scale: 1.07, y: -3 } : undefined}
              whileTap={!prefersReducedMotion ? { scale: 0.96 } : undefined}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="group relative w-full max-w-[340px] cursor-pointer select-none rounded-2xl px-1 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 inset-y-2 rounded-full bg-bordo/40 blur-2xl transition-opacity duration-300 group-hover:bg-cream/25 group-hover:opacity-95"
              />
              <PorveshWordmarkSvg
                idPrefix="inline-porvesh"
                className="relative z-10 drop-shadow-[0_12px_20px_rgba(0,0,0,0.65)]"
              />
            </motion.button>
          ) : (
            <motion.div
              key="porvesh-away"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-[68px]"
              aria-hidden="true"
            />
          )}
        </AnimatePresence>
      </div>

      {/* Full-Screen Cinematic Zoom & Sweep Portal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {overlayOpen && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="Porvesh full-screen sweep animation"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.32 }}
                onClick={skipAnimation}
                className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#041211]/90 backdrop-blur-xl"
              >
                {/* Ambient Bordo / Green spotlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/4 top-1/4 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-bordo/40 blur-[130px]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1/4 right-1/4 h-[560px] w-[560px] translate-x-1/2 translate-y-1/2 rounded-full bg-forest/65 blur-[130px]"
                />
                <div aria-hidden="true" className="voxel-grid pointer-events-none absolute inset-0 opacity-45" />

                {/* 1. GIANT "PORVESH" zooms to fill the screen, then gets swept RIGHT off-screen */}
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0, scale: 0.9 }
                      : { opacity: 0, scale: 0.16, x: 0, rotate: 0, filter: 'blur(4px)' }
                  }
                  animate={
                    prefersReducedMotion
                      ? { opacity: [0, 1, 0], scale: 1 }
                      : {
                          opacity: [0, 1, 1, 1, 0.9],
                          scale: [0.16, 1.06, 1, 1.04, 1],
                          x: ['0vw', '0vw', '0vw', '12vw', '130vw'],
                          rotate: [0, -1, 0, 4, 15],
                          filter: ['blur(4px)', 'blur(0px)', 'blur(0px)', 'blur(0px)', 'blur(2px)'],
                        }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 1.0 }
                      : {
                          duration: 2.85,
                          times: [0, 0.22, 0.34, 0.45, 0.92],
                          ease: [0.22, 1, 0.36, 1],
                        }
                  }
                  className="pointer-events-none relative z-10 w-[94vw] max-w-[1280px] px-2"
                >
                  <PorveshWordmarkSvg
                    idPrefix="fullscreen-porvesh"
                    className="drop-shadow-[0_32px_60px_rgba(0,0,0,0.85)]"
                  />
                </motion.div>

                {/* 2. Voxel Debris & Sparkle Trail flying off behind the sweep */}
                {!prefersReducedMotion && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 flex items-center overflow-hidden"
                  >
                    {SWEEP_SPARKS.map((spark) => (
                      <motion.span
                        key={spark.id}
                        initial={{ opacity: 0, x: 0, y: spark.topOffset, scale: 0.4, rotate: 0 }}
                        animate={{
                          opacity: [0, 1, 1, 0],
                          x: [0, spark.driftX * 0.5, spark.driftX * 1.4],
                          y: [spark.topOffset, spark.topOffset + spark.driftY * 0.6, spark.topOffset + spark.driftY],
                          scale: [0.4, 1.15, 0.2],
                          rotate: [0, 120, 260],
                        }}
                        transition={{
                          duration: 0.72,
                          delay: spark.delay,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="absolute rounded-[2px] border border-cream/55"
                        style={{
                          left: `${spark.leftPct}%`,
                          top: '50%',
                          width: spark.size,
                          height: spark.size,
                          backgroundColor: spark.color,
                          boxShadow: `0 0 14px ${spark.color}`,
                        }}
                      />
                    ))}
                  </div>
                )}

                {/* 3. Minecraft-style royal character sprints in from left & sweeps the giant text off! */}
                {!prefersReducedMotion && (
                  <motion.div
                    initial={{ x: '-65vw', y: 12, opacity: 0 }}
                    animate={{
                      x: ['-65vw', '-32vw', '68vw'],
                      y: [12, 0, -4, 6, 0, 8],
                      opacity: [0, 1, 1],
                    }}
                    transition={{
                      x: {
                        duration: 2.35,
                        delay: 0.62,
                        times: [0, 0.24, 1],
                        ease: [0.35, 0.08, 0.28, 1],
                      },
                      y: {
                        duration: 1.9,
                        delay: 0.62,
                        ease: 'easeInOut',
                      },
                      opacity: { duration: 0.18, delay: 0.62 },
                    }}
                    className="pointer-events-none fixed left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2"
                  >
                    <SweepingMinecraftCharacter />
                  </motion.div>
                )}

                {/* Subtle skip hint at bottom */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.65 }}
                  transition={{ delay: 0.3 }}
                  className="pointer-events-none fixed bottom-7 left-1/2 -translate-x-1/2 font-mono text-[11px] uppercase tracking-[0.2em] text-cream/75"
                >
                  Click anywhere to skip
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
