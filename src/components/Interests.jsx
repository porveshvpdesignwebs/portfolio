import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Gamepad2,
  Laptop,
  MessageCircle,
  Rocket,
  X,
} from 'lucide-react';
import GlassCard from './GlassCard';
import SectionHeading from './SectionHeading';
import VoxelCube from './VoxelCube';

const INTERESTS = [
  {
    id: 'gaming',
    index: '01',
    emoji: '🎮',
    title: 'Gaming',
    summary: 'Minecraft and other online games',
    detail:
      'Exploring survival worlds, designing creative builds, planning strategies, and teaming up with other players online.',
    tags: ['Minecraft', 'Strategy', 'Co-op'],
    icon: Gamepad2,
    tone: 'bordo',
    // Subtle fan angle & vertical offset for the interactive card deck
    fanRotate: -9,
    fanY: 22,
  },
  {
    id: 'community',
    index: '02',
    emoji: '💬',
    title: 'Community Engagement',
    summary: 'Active Discord profile and interaction',
    detail:
      'Connecting with fellow gamers, chatting across digital hangouts, collaborating on ideas, and keeping conversations welcoming.',
    tags: ['Discord', 'Collaboration', 'Networking'],
    icon: MessageCircle,
    tone: 'green',
    fanRotate: -3,
    fanY: 4,
  },
  {
    id: 'technology',
    index: '03',
    emoji: '💻',
    title: 'Technology',
    summary: 'Interested in computers and digital platforms',
    detail:
      'Curious about how hardware, web platforms, and creative software fit together to power modern digital experiences.',
    tags: ['Computers', 'Platforms', 'Web'],
    icon: Laptop,
    tone: 'cream',
    fanRotate: 3,
    fanY: 4,
  },
  {
    id: 'growth',
    index: '04',
    emoji: '🚀',
    title: 'Personal Growth',
    summary: 'Always eager to learn and explore new opportunities',
    detail:
      'Building stronger communication, creativity, and technical skills step by step through new challenges and projects.',
    tags: ['Learning', 'Creativity', 'Skills'],
    icon: Rocket,
    tone: 'bordo',
    fanRotate: 9,
    fanY: 22,
  },
];

export default function Interests() {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [selectedIdx, setSelectedIdx] = useState(null);

  const selected = selectedIdx !== null ? INTERESTS[selectedIdx] : null;

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedIdx(null);
      if (event.key === 'ArrowRight') {
        setSelectedIdx((prev) => (prev === null ? null : (prev + 1) % INTERESTS.length));
      }
      if (event.key === 'ArrowLeft') {
        setSelectedIdx((prev) =>
          prev === null ? null : (prev - 1 + INTERESTS.length) % INTERESTS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIdx]);

  const goPrev = () =>
    setSelectedIdx((prev) =>
      prev === null ? 0 : (prev - 1 + INTERESTS.length) % INTERESTS.length
    );

  const goNext = () =>
    setSelectedIdx((prev) => (prev === null ? 0 : (prev + 1) % INTERESTS.length));

  return (
    <section id="interests" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <SectionHeading
        eyebrow="My Interests"
        title="Things that"
        accent="spark me."
        gradient="green"
        subtitle="Move your cursor across the card deck to reveal each card, and click any card to pop it out."
      />

      {/* Desktop/Tablet Interactive Fanned Card Deck */}
      <div
        className="hidden md:flex md:min-h-[410px] md:items-center md:justify-center md:py-6"
        onMouseLeave={() => setHoveredIdx(null)}
      >
        <div className="relative flex items-center justify-center">
          {INTERESTS.map((interest, idx) => {
            const Icon = interest.icon;
            const isHovered = hoveredIdx === idx;
            const hasHover = hoveredIdx !== null;
            const distFromHover = hasHover ? idx - hoveredIdx : 0;

            // Smoothly fan cards apart when hovering so the focused card reveals cleanly
            const shiftX = hasHover && !isHovered ? distFromHover * 38 : 0;
            const targetRotate = isHovered || prefersReducedMotion ? 0 : interest.fanRotate;
            const targetY = prefersReducedMotion
              ? 0
              : isHovered
                ? -34
                : hasHover
                  ? interest.fanY + 12
                  : interest.fanY;
            const targetScale = isHovered ? 1.09 : hasHover ? 0.96 : 1;

            const accentBar =
              interest.tone === 'bordo'
                ? 'from-bordo to-bordo-400'
                : interest.tone === 'green'
                  ? 'from-forest to-forest-400'
                  : 'from-cream-300 to-cream';

            return (
              <motion.div
                key={interest.id}
                onMouseEnter={() => setHoveredIdx(idx)}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: targetY }}
                viewport={{ once: true, amount: 0.25 }}
                animate={{
                  x: shiftX,
                  y: targetY,
                  rotate: targetRotate,
                  scale: targetScale,
                  opacity: hasHover && !isHovered ? 0.72 : 1,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 290,
                  damping: 24,
                  mass: 0.85,
                }}
                className={`relative w-[262px] shrink-0 ${idx > 0 ? '-ml-14 lg:-ml-10' : ''}`}
                style={{
                  zIndex: isHovered ? 40 : 10 + idx,
                  transformOrigin: 'center bottom',
                }}
              >
                <GlassCard
                  as="button"
                  type="button"
                  strong={isHovered}
                  onClick={() => setSelectedIdx(idx)}
                  hoverGlow={interest.tone}
                  aria-label={`Open ${interest.title} card`}
                  className={`h-[336px] w-full cursor-pointer p-6 text-left transition-all ${
                    isHovered
                      ? 'border-cream/70 shadow-[0_28px_64px_-16px_rgba(0,0,0,0.72),0_0_28px_-6px_rgba(245,218,191,0.35)]'
                      : 'border-[var(--glass-border)]'
                  }`}
                  contentClassName="flex flex-col"
                >
                  {/* Header row */}
                  <div className="mb-5 flex items-center justify-between">
                    <div className={`h-1.5 w-14 rounded-full bg-gradient-to-r ${accentBar}`} />
                    <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-[var(--text-muted)]">
                      {interest.index}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="mb-5 flex items-center justify-between">
                    <span
                      className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--glass-border)] bg-forest/25 text-2xl dark:bg-cream/10"
                      aria-hidden="true"
                    >
                      {interest.emoji}
                    </span>
                    <Icon className="h-4 w-4 text-[var(--text-muted)] transition-transform duration-300 group-hover:scale-110 group-hover:text-[var(--text-primary)]" />
                  </div>

                  <h3 className="editorial-serif text-2xl leading-tight text-[var(--text-primary)]">
                    {interest.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {interest.summary}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-4">
                    {interest.tags.map((tag) => (
                      <span
                        key={tag}
                        className="glass-chip rounded-md px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-bordo dark:text-cream/80">
                    Click to pop out →
                  </p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Mobile Touch-Friendly Grid */}
      <div className="grid gap-4 sm:grid-cols-2 md:hidden">
        {INTERESTS.map((interest, idx) => {
          const Icon = interest.icon;
          const accentBar =
            interest.tone === 'bordo'
              ? 'from-bordo to-bordo-400'
              : interest.tone === 'green'
                ? 'from-forest to-forest-400'
                : 'from-cream-300 to-cream';

          return (
            <motion.div
              key={interest.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <GlassCard
                as="button"
                type="button"
                onClick={() => setSelectedIdx(idx)}
                hoverGlow={interest.tone}
                className="h-full w-full p-5 text-left"
                contentClassName="flex flex-col"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className={`h-1.5 w-12 rounded-full bg-gradient-to-r ${accentBar}`} />
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {interest.index}
                  </span>
                </div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--glass-border)] bg-forest/20 text-xl dark:bg-cream/10">
                    {interest.emoji}
                  </span>
                  <Icon className="h-4 w-4 text-[var(--text-muted)]" />
                </div>
                <h3 className="editorial-serif text-xl text-[var(--text-primary)]">
                  {interest.title}
                </h3>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{interest.summary}</p>
                <span className="mt-auto pt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-bordo dark:text-cream/80">
                  Tap to pop out →
                </span>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>

      {/* Pop-Out Spotlight Modal when clicking a single card */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
          >
            <motion.div
              key={selected.id}
              role="dialog"
              aria-modal="true"
              aria-labelledby="interest-modal-title"
              initial={{ opacity: 0, scale: 0.78, y: 36, rotate: -3 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 20, rotate: 2 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-strong voxel-corner-mark relative w-full max-w-lg overflow-hidden rounded-3xl p-7 sm:p-9"
            >
              {/* Soft internal Bordo & Green glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-bordo/40 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-forest/50 blur-3xl"
              />

              <button
                type="button"
                onClick={() => setSelectedIdx(null)}
                aria-label="Close interest card"
                className="glass-panel absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-xl text-[var(--text-primary)] hover:border-cream/50"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative z-10">
                <div className="mb-6 flex items-center justify-between pr-10">
                  <div className="flex items-center gap-4">
                    <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cream/35 bg-gradient-to-br from-forest/80 to-bordo/65 text-3xl shadow-glow-bordo">
                      {selected.emoji}
                    </span>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                        Interest • {selected.index} / 0{INTERESTS.length}
                      </p>
                      <h3
                        id="interest-modal-title"
                        className="editorial-serif mt-0.5 text-3xl sm:text-4xl"
                      >
                        <span className="serif-gradient">{selected.title}</span>
                      </h3>
                    </div>
                  </div>

                  <div className="hidden sm:block">
                    <VoxelCube size={34} variant={selected.tone} spin spinDuration={18} />
                  </div>
                </div>

                <p className="text-base font-semibold text-[var(--text-primary)]">
                  {selected.summary}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {selected.detail}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {selected.tags.map((tag) => (
                    <span
                      key={tag}
                      className="glass-chip rounded-lg px-3 py-1 font-mono text-[11px] uppercase tracking-wider"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Prev / Next card cycling */}
                <div className="mt-8 flex items-center justify-between border-t border-[var(--glass-border)] pt-5">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="glass-panel inline-flex items-center gap-1.5 rounded-xl px-4 py-2 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] transition-transform hover:-translate-x-0.5 hover:border-cream/50"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Prev
                  </button>
                  <div className="flex gap-1.5">
                    {INTERESTS.map((item, i) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedIdx(i)}
                        aria-label={`View ${item.title}`}
                        className={`h-2 rounded-full transition-all ${
                          i === selectedIdx ? 'w-6 bg-bordo dark:bg-cream' : 'w-2 bg-[var(--glass-border)]'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={goNext}
                    className="glass-panel inline-flex items-center gap-1.5 rounded-xl px-4 py-2 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] transition-transform hover:translate-x-0.5 hover:border-cream/50"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
