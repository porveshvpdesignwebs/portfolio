import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, RotateCcw, Volume2, VolumeX } from 'lucide-react';

const CONFETTI_COLORS = [
  '#a855f7', // neon purple
  '#c084fc', // soft violet
  '#38bdf8', // electric blue
  '#2563eb', // deep electric blue
  '#ec4899', // vibrant pink
  '#f472b6', // neon rose
  '#22d3ee', // cyan
  '#facc15', // gold pop
];

const FLOATING_EMOJIS = ['😂', '🤣', '💀'];

/**
 * Generates a funny celebratory party-horn + pop + ta-da sound using Web Audio API.
 * Zero external audio files required.
 */
function playCelebrationSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    // 1. Confetti pop thump
    const popOsc = ctx.createOscillator();
    const popGain = ctx.createGain();
    popOsc.type = 'sine';
    popOsc.frequency.setValueAtTime(190, now);
    popOsc.frequency.exponentialRampToValueAtTime(52, now + 0.14);
    popGain.gain.setValueAtTime(0.32, now);
    popGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    popOsc.connect(popGain).connect(ctx.destination);
    popOsc.start(now);
    popOsc.stop(now + 0.18);

    // 2. Comedic rising slide-whistle / kazoo flourish
    const slideOsc = ctx.createOscillator();
    const slideGain = ctx.createGain();
    slideOsc.type = 'triangle';
    slideOsc.frequency.setValueAtTime(320, now + 0.08);
    slideOsc.frequency.exponentialRampToValueAtTime(760, now + 0.34);
    slideOsc.frequency.exponentialRampToValueAtTime(540, now + 0.48);
    slideGain.gain.setValueAtTime(0.001, now + 0.08);
    slideGain.gain.linearRampToValueAtTime(0.16, now + 0.14);
    slideGain.gain.exponentialRampToValueAtTime(0.001, now + 0.52);
    slideOsc.connect(slideGain).connect(ctx.destination);
    slideOsc.start(now + 0.08);
    slideOsc.stop(now + 0.55);

    // 3. Playful "ta-da!" neon synth chord (C5 - E5 - G5 - C6)
    const chord = [523.25, 659.25, 783.99, 1046.5];
    chord.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 3 ? 'sine' : 'sawtooth';
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2200, now + 0.38);

      const start = now + 0.36 + idx * 0.06;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(idx === 3 ? 0.1 : 0.055, start + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.65);

      osc.connect(filter).connect(gain).connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.7);
    });

    // Cleanly close AudioContext after playback
    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 1400);
  } catch {
    // Audio playback may be blocked by browser policy; fail silently
  }
}

/**
 * Full-screen dual-cannon confetti burst rendered on a non-blocking HTML5 Canvas.
 */
function ConfettiCanvas({ burstTrigger }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = [];

    const spawnCannon = (originX, originY, dir, count = 68) => {
      for (let i = 0; i < count; i++) {
        const angle =
          dir === 'right'
            ? -Math.PI * (0.14 + Math.random() * 0.34)
            : -Math.PI * (0.52 + Math.random() * 0.34);
        const speed = 10 + Math.random() * 14;
        particles.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - Math.random() * 3,
          w: 7 + Math.random() * 8,
          h: 5 + Math.random() * 6,
          color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.28,
          gravity: 0.28 + Math.random() * 0.08,
          drag: 0.985,
          opacity: 1,
          shape: Math.random() > 0.35 ? 'rect' : 'circle',
        });
      }
    };

    const launchVolley = () => {
      // Launch colourful confetti from BOTH sides of the screen!
      spawnCannon(0, canvas.height * 0.72, 'right', 78);
      spawnCannon(canvas.width, canvas.height * 0.72, 'left', 78);
      // Secondary high cannons for extra chaos
      window.setTimeout(() => {
        if (!canvasRef.current) return;
        spawnCannon(0, canvas.height * 0.38, 'right', 42);
        spawnCannon(canvas.width, canvas.height * 0.38, 'left', 42);
      }, 280);
    };

    launchVolley();

    let rafId = 0;
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vx *= p.drag;
        p.vy *= p.drag;
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;

        if (p.y > canvas.height + 40) {
          particles.splice(i, 1);
          continue;
        }

        if (p.y > canvas.height * 0.85) {
          p.opacity = Math.max(0, p.opacity - 0.02);
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;

        if (p.shape === 'rect') {
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.w / 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (particles.length > 0) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [burstTrigger]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20"
    />
  );
}

/**
 * Full-screen futuristic VYRO Admin Reveal Prank experience.
 * Clean, modular, responsive, and completely non-blocking for button clicks.
 */
export default function VyroPrankOverlay({ open, onClose }) {
  const [burstKey, setBurstKey] = useState(0);
  const [muted, setMuted] = useState(false);

  // Deterministic floating emoji configuration
  const emojiStream = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        emoji: FLOATING_EMOJIS[i % FLOATING_EMOJIS.length],
        leftPct: 4 + ((i * 19) % 92),
        size: 26 + (i % 4) * 10,
        duration: 3.4 + (i % 5) * 0.55,
        delay: (i % 7) * 0.22,
        drift: (i % 2 === 0 ? 1 : -1) * (24 + (i % 4) * 18),
      })),
    []
  );

  // Trigger confetti + optional sound whenever opened
  useEffect(() => {
    if (!open) return;
    setBurstKey((k) => k + 1);
    if (!muted) playCelebrationSound();
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  // Close cleanly with Escape & lock background page scroll
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const handleReplay = useCallback(() => {
    setBurstKey((k) => k + 1);
    if (!muted) playCelebrationSound();
  }, [muted]);

  const toggleMute = useCallback(() => {
    setMuted((prev) => !prev);
  }, []);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="VYRO Admin Education Reveal Prank"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-[120] flex items-center justify-center overflow-y-auto bg-[#070512]/95 p-4 backdrop-blur-2xl"
        >
          {/* Neon Purple, Electric Blue & Vibrant Pink Ambient Orbs */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed -left-24 -top-24 h-[460px] w-[460px] rounded-full bg-purple-600/35 blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed -right-24 top-1/4 h-[480px] w-[480px] rounded-full bg-sky-500/30 blur-[130px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed bottom-[-120px] left-1/3 h-[460px] w-[460px] rounded-full bg-pink-500/30 blur-[125px]"
          />

          {/* Futuristic subtle cyber grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 opacity-25"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(168,85,247,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.14) 1px, transparent 1px)',
              backgroundSize: '42px 42px',
            }}
          />

          {/* Dual-Side Confetti Canvas */}
          <ConfettiCanvas burstTrigger={burstKey} />

          {/* Floating Laughing Emojis (😂🤣💀) */}
          <div
            key={`emojis-${burstKey}`}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
          >
            {emojiStream.map((item) => (
              <motion.span
                key={item.id}
                initial={{
                  opacity: 0,
                  y: '108vh',
                  x: 0,
                  rotate: -18,
                  scale: 0.7,
                }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  y: '-14vh',
                  x: [0, item.drift, -item.drift * 0.6],
                  rotate: [-18, 22, -12],
                  scale: [0.7, 1.15, 0.9],
                }}
                transition={{
                  duration: item.duration,
                  delay: item.delay,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
                className="absolute select-none"
                style={{
                  left: `${item.leftPct}%`,
                  fontSize: `${item.size}px`,
                }}
              >
                {item.emoji}
              </motion.span>
            ))}
          </div>

          {/* Animated Left & Right Party Poppers + Burst Rings */}
          <motion.div
            key={`poppers-${burstKey}`}
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 bottom-8 z-30 flex justify-between px-4 sm:bottom-12 sm:px-10"
          >
            <motion.div
              initial={{ scale: 0.4, rotate: -40, opacity: 0 }}
              animate={{
                scale: [0.4, 1.45, 1.05],
                rotate: [-40, 18, 0],
                opacity: [0, 1, 0.9],
              }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative text-5xl sm:text-7xl"
            >
              <span className="absolute -inset-4 rounded-full bg-pink-500/40 blur-xl" />
              <span className="relative">🎉</span>
            </motion.div>

            <motion.div
              initial={{ scale: 0.4, rotate: 40, opacity: 0 }}
              animate={{
                scale: [0.4, 1.45, 1.05],
                rotate: [40, -18, 0],
                opacity: [0, 1, 0.9],
              }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative text-5xl sm:text-7xl"
            >
              <span className="absolute -inset-4 rounded-full bg-sky-500/40 blur-xl" />
              <span className="relative inline-block -scale-x-100">🎉</span>
            </motion.div>
          </motion.div>

          {/* Top-Right Mute / Unmute Sound Control */}
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute celebration sound' : 'Mute celebration sound'}
            className="fixed right-4 top-4 z-50 inline-flex items-center gap-2 rounded-full border border-purple-400/50 bg-[#120d26]/85 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-white shadow-[0_0_24px_rgba(168,85,247,0.4)] backdrop-blur-md transition-all hover:scale-105 hover:border-pink-400 sm:right-6 sm:top-6"
          >
            {muted ? (
              <>
                <VolumeX className="h-4 w-4 text-pink-400" />
                Muted
              </>
            ) : (
              <>
                <Volume2 className="h-4 w-4 text-sky-400" />
                Sound On
              </>
            )}
          </button>

          {/* Central Futuristic Prank Reveal Card */}
          <motion.div
            key={`card-${burstKey}`}
            initial={{ opacity: 0, scale: 0.38, y: 42, rotate: -3 }}
            animate={{
              opacity: 1,
              scale: [0.38, 1.08, 0.98, 1],
              y: 0,
              rotate: [-3, 1.5, -0.5, 0],
            }}
            exit={{ opacity: 0, scale: 0.82, y: 20 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-40 my-auto w-full max-w-2xl rounded-3xl p-[2px] shadow-[0_0_70px_-10px_rgba(168,85,247,0.65),0_0_45px_-12px_rgba(236,72,153,0.55)]"
            style={{
              background:
                'linear-gradient(135deg, #a855f7 0%, #38bdf8 50%, #ec4899 100%)',
            }}
          >
            <div className="relative overflow-hidden rounded-[22px] bg-[#0b071a]/95 px-6 py-8 text-center backdrop-blur-xl sm:px-10 sm:py-10">
              {/* Top glowing stripe */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-purple-500 via-sky-400 to-pink-500"
              />

              {/* Headline Prank Teaser */}
              <motion.p
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16, duration: 0.45 }}
                className="font-sans text-xl font-black tracking-tight text-white sm:text-3xl"
              >
                WAIT... YOU ACTUALLY CLICKED IT? 😂
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28, duration: 0.45 }}
                className="mt-2.5 text-xs font-bold uppercase tracking-[0.14em] text-pink-300 sm:text-sm"
              >
                BRO REALLY THOUGHT HE WAS ABOUT TO DISCOVER CLASSIFIED INFORMATION!
              </motion.p>

              {/* Unlocked Alert Pill */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.42, type: 'spring', stiffness: 320, damping: 18 }}
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-sky-400/60 bg-sky-500/15 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-sky-300 shadow-[0_0_24px_rgba(56,189,248,0.35)] sm:text-xs"
              >
                <span className="animate-pulse">
                  🚨 ADMIN EDUCATION RECORDS UNLOCKED 🚨
                </span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.56, duration: 0.5 }}
                className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-purple-100/85 sm:text-base"
              >
                After years of research, countless assignments, and legendary classroom
                memories...
              </motion.p>

              {/* Dramatic Zoom-In School Reveal Box */}
              <motion.div
                initial={{ opacity: 0, scale: 0.45 }}
                animate={{ opacity: 1, scale: [0.45, 1.12, 1] }}
                transition={{ delay: 0.72, duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                className="relative mt-6 overflow-hidden rounded-2xl border border-pink-400/50 bg-gradient-to-r from-purple-900/60 via-indigo-950/75 to-pink-900/60 px-5 py-6 shadow-[0_0_40px_-8px_rgba(236,72,153,0.65)]"
              >
                <p
                  className="text-2xl font-black tracking-tight text-transparent sm:text-4xl"
                  style={{
                    backgroundImage:
                      'linear-gradient(90deg, #c084fc 0%, #38bdf8 50%, #f472b6 100%)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                  }}
                >
                  🏫 HOLY INNOCENT SCHOOL
                </p>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.94, duration: 0.45 }}
                className="mt-5 text-sm font-medium text-white/90 sm:text-base"
              >
                You expected a secret? We gave you school history! 😂
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.06, duration: 0.45 }}
                className="mt-2 font-mono text-xs font-semibold text-sky-300 sm:text-sm"
              >
                Nice try, Detective. 🕵️
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.16, duration: 0.45 }}
                className="mt-3 font-mono text-xs font-bold uppercase tracking-[0.22em] text-purple-300"
              >
                — VYRO ADMINISTRATION
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.24, duration: 0.4 }}
                className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center"
              >
                <button
                  type="button"
                  onClick={handleReplay}
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white shadow-[0_0_28px_rgba(236,72,153,0.5)] transition-all hover:scale-[1.04] hover:brightness-110 active:scale-[0.98]"
                  style={{
                    background:
                      'linear-gradient(135deg, #a855f7 0%, #38bdf8 52%, #ec4899 100%)',
                  }}
                >
                  <RotateCcw className="h-4 w-4" />
                  REPLAY THE CHAOS 😂
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-purple-400/45 bg-white/5 px-6 py-3.5 text-sm font-semibold text-purple-100 backdrop-blur-md transition-all hover:scale-[1.03] hover:border-sky-400 hover:bg-white/10 active:scale-[0.98]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to Website
                </button>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
