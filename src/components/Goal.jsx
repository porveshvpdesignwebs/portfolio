import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import GlassCard from './GlassCard';
import VoxelCube from './VoxelCube';

export default function Goal() {
  return (
    <section id="goal" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <GlassCard
          strong
          tilt={false}
          className="voxel-corner-mark relative overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12 sm:py-20"
        >
          {/* Ambient glow strictly in Bordo & Green */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-bordo/35 blur-[90px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-forest/45 blur-[90px]"
          />

          <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
            <span className="glass-chip mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em]">
              <Compass className="h-3.5 w-3.5" />
              My Goal
            </span>

            {/* Signature representation-image editorial display quote */}
            <blockquote className="editorial-serif text-3xl leading-[1.08] sm:text-5xl md:text-[3.4rem]">
              <span className="serif-gradient serif-sweep-animated">
                &ldquo;To continuously develop my skills, explore the digital world,
                connect with like-minded people, and turn my interests into meaningful
                opportunities.&rdquo;
              </span>
            </blockquote>

            <div className="mt-10 flex items-center gap-5">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-bordo dark:to-cream/50" />
              <VoxelCube size={28} variant="cream" spin spinDuration={18} />
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-forest dark:to-cream/50" />
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </section>
  );
}
