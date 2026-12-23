import { motion } from 'framer-motion';
import { GraduationCap, Blocks, MessageSquare, Sparkles } from 'lucide-react';
import GlassCard from './GlassCard';
import SectionHeading from './SectionHeading';
import SchoolGlobe from './SchoolGlobe';

const HIGHLIGHTS = [
  {
    icon: GraduationCap,
    label: 'Education',
    value: '10th Standard',
    detail: 'Holy Innocent School',
    tone: 'bordo',
  },
  {
    icon: Blocks,
    label: 'Favorite Sandbox',
    value: 'Minecraft',
    detail: 'Building & Strategy',
    tone: 'green',
  },
  {
    icon: MessageSquare,
    label: 'Community',
    value: 'Discord',
    detail: 'ID: techripa',
    tone: 'cream',
  },
  {
    icon: Sparkles,
    label: 'Mindset',
    value: 'Curious',
    detail: 'Learning Every Day',
    tone: 'bordo',
  },
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <SectionHeading
        eyebrow="About Me"
        title="Passion meets"
        accent="creativity."
        gradient="bordo"
        subtitle="A quick look into who I am, what excites me, and how I spend my time online and offline."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Main Bio Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <GlassCard strong hoverGlow="bordo" className="voxel-corner-mark h-full p-7 sm:p-10">
            <div className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
              <span className="inline-block h-2 w-2 rounded-[2px] bg-bordo dark:bg-cream" />
              player_bio.txt
            </div>

            <p className="text-base leading-[1.85] text-[var(--text-primary)] sm:text-[1.08rem]">
              Hello! I&rsquo;m a passionate gamer, tech enthusiast, and creative individual
              currently pursuing my 10th standard at Holy Innocent School. I have a strong
              interest in gaming, especially Minecraft, where I enjoy exploring, building,
              strategizing, and connecting with other players. I&rsquo;m also an active member
              of the Discord community, where I interact with fellow gamers, collaborate, and
              build connections. I&rsquo;m enthusiastic about technology, digital communities,
              and learning new skills. I enjoy exploring opportunities to improve my creativity,
              communication, and technical abilities.
            </p>

            {/* Subtle editorial pull line */}
            <div className="mt-8 border-l-2 border-bordo pl-5 dark:border-cream/60">
              <p className="editorial-serif text-xl italic sm:text-2xl">
                <span className="serif-gradient">
                  Exploring worlds, building ideas, connecting people.
                </span>
              </p>
            </div>
          </GlassCard>
        </motion.div>

        {/* Quick Highlight Tiles */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            const iconBg =
              item.tone === 'bordo'
                ? 'bg-bordo text-cream shadow-glow-bordo'
                : item.tone === 'green'
                  ? 'bg-forest text-cream shadow-glow-forest'
                  : 'bg-cream text-bordo border border-bordo/20';

            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <GlassCard
                  hoverGlow={item.tone}
                  className="h-full p-6"
                  contentClassName="flex flex-col justify-between"
                >
                  <div className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl ${iconBg}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      {item.label}
                    </p>
                    <p className="editorial-serif mt-1 text-2xl text-[var(--text-primary)]">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">{item.detail}</p>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Interactive 3D Glossy School Globe */}
      <SchoolGlobe />
    </section>
  );
}
