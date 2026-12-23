import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  ExternalLink,
  Gamepad2,
  MessageSquare,
  UserPlus,
  Users,
} from 'lucide-react';
import GlassCard from './GlassCard';
import SectionHeading from './SectionHeading';
import VoxelCube from './VoxelCube';

/**
 * Update `openUrl` with your Discord server invite or profile link
 * (e.g., "https://discord.gg/YOUR_INVITE" or "https://discord.com/users/YOUR_ID")
 */
const DISCORD_CONFIG = {
  username: 'techripa',
  displayName: 'Porvesh',
  tagline: 'Gamer • Tech Enthusiast • Creator',
  openUrl: 'https://discord.com/app',
  tags: ['Minecraft', 'Discord Community', 'Tech & Builds'],
};

const QUICK_STEPS = [
  { step: '01', label: 'Open Discord', icon: ExternalLink },
  { step: '02', label: 'Add Friend', icon: UserPlus },
  { step: '03', label: 'Search techripa', icon: MessageSquare },
];

export default function DiscordSection({ onCopySuccess }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(DISCORD_CONFIG.username);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = DISCORD_CONFIG.username;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    onCopySuccess?.(
      'Discord ID copied!',
      `"${DISCORD_CONFIG.username}" is ready to paste in Discord.`
    );
    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section id="discord" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <SectionHeading
        eyebrow="Discord"
        title="Open"
        accent="Discord."
        gradient="green"
        subtitle="Jump straight into Discord to connect, squad up for Minecraft, or chat about tech and creative ideas."
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <GlassCard
          strong
          tilt={false}
          className="voxel-corner-mark relative overflow-hidden rounded-3xl p-6 sm:p-10"
        >
          {/* Ambient glow strictly in Bordo & Green */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-bordo/35 blur-[95px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-forest/50 blur-[95px]"
          />

          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left — Glossy Discord Profile Preview Card */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-forest-950/65 shadow-2xl dark:bg-forest-950/75">
                {/* Banner */}
                <div className="relative flex h-24 items-center justify-end overflow-hidden bg-gradient-to-br from-bordo via-bordo-800 to-forest px-5">
                  <div className="voxel-grid absolute inset-0 opacity-50" />
                  <div className="relative z-10 opacity-85">
                    <VoxelCube size={34} variant="cream" spin spinDuration={24} />
                  </div>
                </div>

                {/* Avatar + Identity */}
                <div className="relative px-6 pb-6 pt-12">
                  {/* Overlapping glossy voxel avatar */}
                  <div className="absolute -top-9 left-6 flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-2xl border-4 border-[#0a2321] bg-gradient-to-br from-bordo to-forest shadow-glow-bordo">
                    <Gamepad2 className="h-7 w-7 text-cream" strokeWidth={2} />
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-[#0a2321] bg-forest-300"
                    />
                  </div>

                  <p className="editorial-serif text-2xl text-cream">
                    {DISCORD_CONFIG.displayName}
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-medium text-cream/80">
                    @{DISCORD_CONFIG.username}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-cream/70">
                    {DISCORD_CONFIG.tagline}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {DISCORD_CONFIG.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-cream/20 bg-forest/55 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-cream/90"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right — Launch Actions & Quick Connect Flow */}
            <div className="flex flex-col lg:col-span-7">
              <span className="glass-chip mb-4 inline-flex w-fit items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em]">
                <Users className="h-3.5 w-3.5" />
                Active Community Member
              </span>

              <h3 className="editorial-serif text-3xl sm:text-4xl">
                <span className="serif-gradient serif-sweep-animated">
                  Let&rsquo;s hang out &amp; build together on Discord.
                </span>
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Copy my username below, open Discord, and send a friend request. Always
                happy to chat about Minecraft worlds, tech setups, or creative projects.
              </p>

              {/* Username & Action Buttons */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={DISCORD_CONFIG.openUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-bordo inline-flex items-center justify-center gap-2.5 rounded-xl px-7 py-3.5 text-sm font-semibold tracking-wide active:scale-[0.98]"
                >
                  <MessageSquare className="h-4 w-4" />
                  Open Discord
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="btn-glass-green inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold tracking-wide active:scale-[0.98]"
                  aria-label={`Copy Discord username ${DISCORD_CONFIG.username}`}
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" />
                      Copied: {DISCORD_CONFIG.username}
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy &ldquo;{DISCORD_CONFIG.username}&rdquo;
                    </>
                  )}
                </button>
              </div>

              {/* Clean 3-Step Mini Row */}
              <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[var(--glass-border)] pt-6 sm:grid-cols-3">
                {QUICK_STEPS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.step}
                      className="flex items-center gap-3 rounded-xl border border-[var(--glass-border)] bg-forest/15 px-3.5 py-3 dark:bg-forest-950/45"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-bordo/85 text-cream">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                          Step {item.step}
                        </p>
                        <p className="truncate text-xs font-semibold text-[var(--text-primary)]">
                          {item.label}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </section>
  );
}
