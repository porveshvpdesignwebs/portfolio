import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Mail, Sparkles, Trophy } from 'lucide-react';
import RoyalPigCharacter3D from './RoyalPigCharacter3D';
import Name3DPlate from './Name3DPlate';

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: prefersReducedMotion ? 0 : 0.1 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-[calc(100vh-76px)] max-w-6xl flex-col justify-center px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Left — Editorial Typography matching representation image */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7"
        >
          <motion.div variants={item} className="mb-6 flex flex-wrap items-center gap-3">
            <span className="glass-chip inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs font-medium tracking-wide">
              <Sparkles className="h-3.5 w-3.5" />
              Hello, welcome to my world
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-forest/30 bg-forest/15 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)] dark:border-cream/20 dark:bg-forest/40 dark:text-cream/90">
              <span className="h-1.5 w-1.5 rounded-full bg-bordo dark:bg-cream" />
              Discord: techripa
            </span>
          </motion.div>

          {/* Signature high-contrast editorial serif with smooth gradient sweep */}
          <motion.h1
            variants={item}
            className="editorial-serif text-[3.1rem] sm:text-7xl lg:text-[5.25rem]"
          >
            <span className="serif-gradient serif-sweep-animated block">
              Hi, I&rsquo;m Porvesh,
            </span>
            <span className="serif-gradient serif-sweep-animated mt-1 block">
              build, play &amp;
            </span>
            <span className="serif-gradient serif-sweep-animated mt-1 block">
              stay <em className="italic font-bold">curious.</em>
            </span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            variants={item}
            className="mt-7 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs font-medium uppercase tracking-[0.2em] text-[var(--text-primary)] sm:text-sm"
          >
            <span>Gamer</span>
            <span aria-hidden="true" className="text-bordo dark:text-cream/60">
              •
            </span>
            <span>Tech Enthusiast</span>
            <span aria-hidden="true" className="text-bordo dark:text-cream/60">
              •
            </span>
            <span>Creator</span>
          </motion.p>

          <motion.p
            variants={item}
            className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            10th standard student at Holy Innocent School exploring Minecraft worlds,
            active Discord communities, and creative digital platforms.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={item}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <a
              href="#achievements"
              className="btn-bordo inline-flex items-center justify-center gap-2.5 rounded-xl px-7 py-3.5 text-sm font-semibold tracking-wide active:scale-[0.98]"
            >
              <Trophy className="h-4 w-4" />
              View Achievements
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              className="btn-glass-green inline-flex items-center justify-center gap-2.5 rounded-xl px-7 py-3.5 text-sm font-semibold tracking-wide active:scale-[0.98]"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </a>
          </motion.div>
        </motion.div>

        {/* Right — Glossy Glass Showcase with Original 3D CSS Voxel Cluster */}
        <motion.div
          initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-center justify-center lg:col-span-5"
        >
          <div className="glass-panel-strong voxel-corner-mark relative w-full max-w-md rounded-3xl p-7 sm:p-9">
            {/* Soft corner glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-bordo/45 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-forest/55 blur-3xl"
            />

            {/* 3D Royal Voxel Character with waving animation + clickable 3D Name */}
            <div className="relative flex flex-col items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 h-52 w-52 rotate-12 rounded-3xl border border-cream/15 bg-gradient-to-br from-bordo/15 via-transparent to-forest/20"
              />
              <RoyalPigCharacter3D />
              <Name3DPlate />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
