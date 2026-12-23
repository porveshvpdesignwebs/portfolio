import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Calendar,
  Clock,
  ExternalLink,
  FolderOpen,
  Gamepad2,
  GraduationCap,
  Laptop,
  Lock,
  Mail,
  Search,
  Sparkles,
  Tag,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import { achievements } from '../data/achievements';
import GlassCard from './GlassCard';
import SectionHeading from './SectionHeading';
import VoxelCube from './VoxelCube';
import VyroPrankOverlay from './VyroPrankOverlay';

function getCubeVariant(category) {
  const key = String(category || '').toLowerCase();
  if (key.includes('gam')) return 'bordo';
  if (key.includes('comm')) return 'green';
  if (key.includes('tech')) return 'cream';
  return 'green';
}

function getBadgeIcon(iconType, hasTagStatus) {
  if (hasTagStatus) return Lock;
  switch (iconType) {
    case 'discord':
      return Sparkles;
    case 'tech':
      return Laptop;
    case 'academics':
      return GraduationCap;
    case 'gamepad':
      return Gamepad2;
    case 'growth':
      return Sparkles;
    default:
      return Tag;
  }
}

/**
 * Glossy 3D-styled blocky face emblem inspired by the uploaded icon,
 * reimagined strictly in the Bordo (#6C151E) / Green (#0F3D3A) / Cream (#F5DABF) glass theme.
 */
function MinecraftGlassEmblem() {
  return (
    <div className="relative flex h-[74px] w-[74px] items-center justify-center rounded-2xl border border-cream/40 bg-gradient-to-br from-forest-500/85 via-forest/90 to-forest-950 shadow-[0_14px_32px_-8px_rgba(0,0,0,0.62),inset_0_1px_1px_rgba(245,218,191,0.48),inset_0_-10px_18px_rgba(108,21,30,0.34)] backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105">
      {/* Subtle inner glass bevel frame */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[5px] rounded-xl border border-cream/20"
      />
      {/* Top glossy glass reflection */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-2 top-1 h-5 rounded-t-xl bg-gradient-to-b from-cream/35 to-transparent"
      />
      {/* Crisp recessed blocky face with dark top bevel & luminous cream/emerald bottom rim */}
      <svg
        viewBox="0 0 8 8"
        shapeRendering="crispEdges"
        className="relative z-10 h-12 w-12 drop-shadow-[0_3px_8px_rgba(0,0,0,0.45)]"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="mcRecessFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1E0609" />
            <stop offset="55%" stopColor="#2B090E" />
            <stop offset="100%" stopColor="#071918" />
          </linearGradient>
        </defs>

        {/* Eyes (2×2 each) */}
        <rect x="1" y="1.2" width="2" height="2" fill="url(#mcRecessFill)" />
        <rect x="5" y="1.2" width="2" height="2" fill="url(#mcRecessFill)" />
        {/* Center nose & mouth block */}
        <rect x="3" y="3.2" width="2" height="1" fill="url(#mcRecessFill)" />
        <rect x="2" y="4.2" width="4" height="2" fill="url(#mcRecessFill)" />
        {/* Mouth side prongs */}
        <rect x="2" y="6.2" width="1" height="1" fill="url(#mcRecessFill)" />
        <rect x="5" y="6.2" width="1" height="1" fill="url(#mcRecessFill)" />

        {/* Subtle dark top inner bevel shadows */}
        <rect x="1" y="1.2" width="2" height="0.22" fill="rgba(4,18,17,0.75)" />
        <rect x="5" y="1.2" width="2" height="0.22" fill="rgba(4,18,17,0.75)" />
        <rect x="3" y="3.2" width="2" height="0.18" fill="rgba(4,18,17,0.75)" />
        <rect x="2" y="4.2" width="1" height="0.18" fill="rgba(4,18,17,0.75)" />
        <rect x="5" y="4.2" width="1" height="0.18" fill="rgba(4,18,17,0.75)" />

        {/* Luminous Cream / sage bottom lip highlights (matches embossed reference) */}
        <rect x="1" y="3.02" width="2" height="0.2" fill="rgba(245,218,191,0.52)" />
        <rect x="5" y="3.02" width="2" height="0.2" fill="rgba(245,218,191,0.52)" />
        <rect x="3" y="6.02" width="2" height="0.2" fill="rgba(245,218,191,0.48)" />
        <rect x="2" y="7.02" width="1" height="0.2" fill="rgba(245,218,191,0.52)" />
        <rect x="5" y="7.02" width="1" height="0.2" fill="rgba(245,218,191,0.52)" />
      </svg>
    </div>
  );
}

/**
 * Glossy 3D-styled Discord logo emblem crafted strictly in the Bordo / Green / Cream theme.
 */
function DiscordGlassEmblem() {
  return (
    <div className="relative flex h-[74px] w-[74px] items-center justify-center rounded-2xl border border-cream/40 bg-gradient-to-br from-forest-500/80 via-forest/90 to-forest-950 shadow-[0_14px_32px_-8px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(245,218,191,0.45),inset_0_-10px_18px_rgba(108,21,30,0.32)] backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105">
      {/* Inner pixel bevel frame matching the voxel cube style */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[6px] rounded-xl border border-cream/20"
      />
      {/* Top glossy glass reflection */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-2 top-1 h-5 rounded-t-xl bg-gradient-to-b from-cream/35 to-transparent"
      />
      {/* Discord Clyde mark styled in Cream glass with subtle Bordo depth shadow */}
      <svg
        viewBox="0 0 127.14 96.36"
        className="relative z-10 h-10 w-10 drop-shadow-[0_4px_10px_rgba(108,21,30,0.55)]"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="discordCreamGlass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FBF3EA" />
            <stop offset="55%" stopColor="#F5DABF" />
            <stop offset="100%" stopColor="#E2848E" />
          </linearGradient>
        </defs>
        <path
          d="M107.7 8.07A105.15 105.15 0 0 0 81.47 0a72.06 72.06 0 0 0-3.36 6.83 97.68 97.68 0 0 0-29.11 0A72.37 72.37 0 0 0 45.64 0a105.89 105.89 0 0 0-26.25 8.09C2.79 32.65-1.71 56.6.54 80.21a105.73 105.73 0 0 0 32.17 16.15 77.7 77.7 0 0 0 6.89-11.11 68.42 68.42 0 0 1-10.85-5.18c.91-.66 1.8-1.34 2.66-2a75.57 75.57 0 0 0 64.32 0c.87.71 1.76 1.39 2.66 2a68.68 68.68 0 0 1-10.87 5.19 77 77 0 0 0 6.89 11.1 105.25 105.25 0 0 0 32.19-16.14c2.64-27.38-4.51-51.11-18.9-72.15ZM42.45 65.69C36.18 65.69 31 60 31 53s5-12.74 11.43-12.74S54 46 53.89 53s-5.05 12.69-11.44 12.69Zm42.24 0C78.41 65.69 73.25 60 73.25 53s5-12.74 11.44-12.74S96.23 46 96.12 53s-5.04 12.69-11.43 12.69Z"
          fill="url(#discordCreamGlass)"
          stroke="rgba(15, 61, 58, 0.35)"
          strokeWidth="2.2"
        />
      </svg>
    </div>
  );
}

/**
 * Matching glossy 3D glass icon tile for other achievement cards.
 */
function GlassIconEmblem({ icon: Icon, tone = 'green' }) {
  const palette =
    tone === 'bordo'
      ? 'from-bordo-500/85 via-bordo/90 to-bordo-950 shadow-[0_14px_32px_-8px_rgba(108,21,30,0.65),inset_0_1px_1px_rgba(245,218,191,0.45),inset_0_-10px_18px_rgba(4,18,17,0.35)]'
      : tone === 'cream'
        ? 'from-cream-50/80 via-cream/70 to-cream-400/75 text-bordo shadow-[0_14px_32px_-8px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.75),inset_0_-10px_18px_rgba(15,61,58,0.22)]'
        : 'from-forest-500/80 via-forest/90 to-forest-950 shadow-[0_14px_32px_-8px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(245,218,191,0.45),inset_0_-10px_18px_rgba(108,21,30,0.32)]';

  const iconColor = tone === 'cream' ? 'text-bordo' : 'text-cream';

  return (
    <div
      className={`relative flex h-[74px] w-[74px] items-center justify-center rounded-2xl border border-cream/40 bg-gradient-to-br backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105 ${palette}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[6px] rounded-xl border border-cream/25"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-2 top-1 h-5 rounded-t-xl bg-gradient-to-b from-white/30 to-transparent"
      />
      <Icon className={`relative z-10 h-9 w-9 ${iconColor}`} strokeWidth={1.9} />
    </div>
  );
}

function renderCardArtwork(entry, cubeVariant) {
  if (entry.image) {
    return (
      <img
        src={entry.image}
        alt={entry.title}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
    );
  }

  let visual = null;
  switch (entry.iconType) {
    case 'minecraft':
      visual = <MinecraftGlassEmblem />;
      break;
    case 'discord':
      visual = <DiscordGlassEmblem />;
      break;
    case 'tech':
      visual = <GlassIconEmblem icon={Laptop} tone="cream" />;
      break;
    case 'academics':
      visual = <GlassIconEmblem icon={GraduationCap} tone="green" />;
      break;
    case 'gamepad':
      visual = <GlassIconEmblem icon={Gamepad2} tone="bordo" />;
      break;
    case 'growth':
      visual = <GlassIconEmblem icon={Sparkles} tone="green" />;
      break;
    case 'cube':
    default:
      visual = (
        <div className="transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105">
          <VoxelCube size={52} variant={cubeVariant} />
        </div>
      );
      break;
  }

  return (
    <>
      <div className="voxel-grid absolute inset-0 opacity-60" />
      <div className="relative z-10">{visual}</div>
    </>
  );
}

function formatCountdown(targetIso, nowMs) {
  const diffMs = new Date(targetIso).getTime() - nowMs;
  if (!Number.isFinite(diffMs)) return '--:--:--:--';
  if (diffMs <= 0) return 'Window Open';

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const pad = (value) => String(value).padStart(2, '0');
  return `${pad(days)}:${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

const INTEREST_SUGGESTIONS = ['Minecraft', 'Gaming', 'Community', 'Tech & Coding'];
const MC_MODE_SUGGESTIONS = ['Survival', 'SMP', 'Bedwars', 'Skyblock', 'Creative'];

// Chunky 3D blocky glyphs matching the portfolio's globe-glass 3D text style
const MC_GLYPHS = {
  M: 'M0 0 H2.8 L5 5.4 L7.2 0 H10 V12 H7.2 V5.6 L5.6 9.5 H4.4 L2.8 5.6 V12 H0 Z',
  I: 'M1 0 H9 V2.6 H6.5 V9.4 H9 V12 H1 V9.4 H3.5 V2.6 H1 Z',
  N: 'M0 0 H3 L7 6.8 V0 H10 V12 H7 L3 5.2 V12 H0 Z',
  E: 'M0 0 H10 V2.6 H3.1 V4.7 H8.8 V7.3 H3.1 V9.4 H10 V12 H0 Z',
  C: 'M1 0 H10 V2.6 H3.2 V9.4 H10 V12 H1 V11 H0 V1 H1 Z',
  R: 'M0 0 H9 V1 H10 V6 H9 V7 H7 L10 12 H6.6 L3.8 7 H3 V12 H0 Z M3 2.5 V4.6 H7 V2.5 Z',
  A: 'M1 0 H9 V1 H10 V12 H6.9 V7.8 H3.1 V12 H0 V1 H1 Z M3.1 2.5 V5.2 H6.9 V2.5 Z',
  F: 'M0 0 H10 V2.6 H3.1 V4.9 H8.6 V7.5 H3.1 V12 H0 Z',
  T: 'M0 0 H10 V2.7 H6.5 V12 H3.5 V2.7 H0 Z',
};

function MinecraftTextLogo() {
  const word = 'MINECRAFT';
  const stepX = 11.4;
  const viewW = word.length * stepX - 1.4 + 3;
  const viewH = 17.5;
  const depthLayers = [3.2, 2.4, 1.6, 0.8];

  const letters = word.split('').map((char, idx) => ({
    char,
    x: 1.5 + idx * stepX,
    d: MC_GLYPHS[char],
  }));

  return (
    <svg
      viewBox={`0 0 ${viewW} ${viewH}`}
      className="h-auto w-full max-w-[260px] drop-shadow-[0_10px_18px_rgba(0,0,0,0.62)] sm:max-w-[300px]"
      role="img"
      aria-label="Minecraft"
    >
      <defs>
        <linearGradient id="mcTextGlass" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="rgba(245, 218, 191, 0.9)" />
          <stop offset="32%" stopColor="rgba(42, 138, 131, 0.72)" />
          <stop offset="72%" stopColor="rgba(15, 61, 58, 0.95)" />
          <stop offset="100%" stopColor="rgba(108, 21, 30, 0.9)" />
        </linearGradient>
        <linearGradient id="mcTextDepth" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#071F1D" />
          <stop offset="55%" stopColor="#1E0609" />
          <stop offset="100%" stopColor="#6C151E" />
        </linearGradient>
      </defs>

      {depthLayers.map((dy, idx) => (
        <g key={dy} transform={`translate(0, ${1.2 + dy})`}>
          {letters.map((l) => (
            <path
              key={`mc-d-${idx}-${l.x}`}
              d={l.d}
              transform={`translate(${l.x}, 0)`}
              fillRule="evenodd"
              fill={idx === 0 ? '#041211' : 'url(#mcTextDepth)'}
              stroke={idx === 0 ? '#F5DABF' : '#041211'}
              strokeOpacity={idx === 0 ? 0.36 : 0.8}
              strokeWidth={idx === 0 ? 0.45 : 0.32}
            />
          ))}
        </g>
      ))}

      <g transform="translate(0, 1.2)">
        {letters.map((l) => (
          <path
            key={`mc-f-${l.x}`}
            d={l.d}
            transform={`translate(${l.x}, 0)`}
            fillRule="evenodd"
            fill="url(#mcTextGlass)"
            stroke="#F5DABF"
            strokeOpacity="0.9"
            strokeWidth="0.42"
          />
        ))}
      </g>
    </svg>
  );
}

function MinecraftPlayRequestPanel({ config, onClose }) {
  const [step, setStep] = useState('permission'); // 'permission' | 'form'
  const [playerName, setPlayerName] = useState('');
  const [mcUsername, setMcUsername] = useState('');
  const [serverName, setServerName] = useState('');
  const [discord, setDiscord] = useState('');
  const [gameMode, setGameMode] = useState('');
  const [error, setError] = useState('');

  const tName = playerName.trim();
  const tMc = mcUsername.trim();
  const tServer = serverName.trim();
  const tDiscord = discord.trim();
  const tMode = gameMode.trim();

  const subject = tName
    ? `Let's Play Minecraft! — ${tName}${tServer ? ` (${tServer})` : ''}`
    : "Let's Play Minecraft Together!";

  const body = [
    'Hello Porvesh,',
    '',
    'I am interested in playing Minecraft with you!',
    '',
    `Player Name: ${tName || '[Your Name]'}`,
    `Minecraft Username: ${tMc || '[Your Minecraft Username]'}`,
    `Minecraft Server Name: ${tServer || '[Server Name / IP]'}`,
    `Game Mode: ${tMode || 'Any mode'}`,
    `Discord: ${tDiscord || 'Not provided'}`,
    '',
    "Let me know when you're free to jump on and play!",
    '',
    'Best regards,',
    tName || '[Your Name]',
  ].join('\n');

  const mailtoUrl = `mailto:${config.adminEmail}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    config.adminEmail
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const handleOpenMail = (event) => {
    if (!tName || !tMc || !tServer) {
      event.preventDefault();
      setError('Please enter your Name, Minecraft Username, and Minecraft Server Name.');
      return;
    }
    setError('');
  };

  const addModeChip = (chip) => {
    setGameMode((prev) => {
      const current = prev.trim();
      if (!current) return chip;
      if (current.toLowerCase().includes(chip.toLowerCase())) return current;
      return `${current}, ${chip}`;
    });
  };

  return (
    <div className="mt-2 space-y-5">
      {/* Top Minecraft Logo + 3D Text Logo Header (always shown at top of popup) */}
      <div className="flex flex-col items-center gap-3 pb-1 text-center">
        <MinecraftGlassEmblem />
        <MinecraftTextLogo />
      </div>

      {step === 'permission' ? (
        <div className="glass-panel flex flex-col items-center rounded-2xl border border-cream/25 bg-gradient-to-br from-forest/20 via-cream-50/25 to-bordo/15 p-6 text-center dark:from-forest/50 dark:via-forest-900/60 dark:to-bordo/25">
          <h4 className="editorial-serif text-2xl sm:text-3xl">
            <span className="serif-gradient">Want to Play Minecraft With Me?</span>
          </h4>

          <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            Request permission to send an email to{' '}
            <span className="font-mono text-xs text-[var(--text-primary)]">
              {config.adminEmail}
            </span>{' '}
            letting Porvesh know you&rsquo;re interested in playing Minecraft together.
            Next, enter your username and server details to send it straight via mail.
          </p>

          <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => setStep('form')}
              className="btn-bordo inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold active:scale-[0.98]"
            >
              <Gamepad2 className="h-4 w-4" />
              Yes, Continue
            </button>

            <button
              type="button"
              onClick={onClose}
              className="glass-panel inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-cream/50"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setStep('permission')}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back
            </button>
            <span className="font-mono text-[11px] text-[var(--text-muted)]">
              To: {config.adminEmail}
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="mc-name"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)]"
              >
                Your Name <span className="text-bordo dark:text-bordo-300">*</span>
              </label>
              <input
                id="mc-name"
                type="text"
                maxLength={80}
                placeholder="Enter your name"
                value={playerName}
                onChange={(e) => {
                  setPlayerName(e.target.value);
                  if (error) setError('');
                }}
                className="glass-input w-full rounded-xl px-4 py-2.5 text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="mc-ign"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)]"
              >
                Minecraft Username <span className="text-bordo dark:text-bordo-300">*</span>
              </label>
              <input
                id="mc-ign"
                type="text"
                maxLength={40}
                placeholder="e.g. SteveBuilder"
                value={mcUsername}
                onChange={(e) => {
                  setMcUsername(e.target.value);
                  if (error) setError('');
                }}
                className="glass-input w-full rounded-xl px-4 py-2.5 font-mono text-sm"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="mc-server"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)]"
              >
                Minecraft Server Name <span className="text-bordo dark:text-bordo-300">*</span>
              </label>
              <input
                id="mc-server"
                type="text"
                maxLength={100}
                placeholder="e.g. Hypixel or My SMP"
                value={serverName}
                onChange={(e) => {
                  setServerName(e.target.value);
                  if (error) setError('');
                }}
                className="glass-input w-full rounded-xl px-4 py-2.5 font-mono text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="mc-discord"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)]"
              >
                Discord <span className="text-[var(--text-muted)]">(Optional)</span>
              </label>
              <input
                id="mc-discord"
                type="text"
                maxLength={50}
                placeholder="e.g. player_one"
                value={discord}
                onChange={(e) => setDiscord(e.target.value)}
                className="glass-input w-full rounded-xl px-4 py-2.5 font-mono text-sm"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="mc-mode"
              className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)]"
            >
              Preferred Game Mode <span className="text-[var(--text-muted)]">(Optional)</span>
            </label>
            <input
              id="mc-mode"
              type="text"
              maxLength={120}
              placeholder="e.g. Survival SMP, Bedwars, Building..."
              value={gameMode}
              onChange={(e) => setGameMode(e.target.value)}
              className="glass-input w-full rounded-xl px-4 py-2.5 text-sm"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {MC_MODE_SUGGESTIONS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => addModeChip(chip)}
                  className="glass-chip rounded-md px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-transform hover:scale-105"
                >
                  + {chip}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-bordo-400/60 bg-bordo/20 px-3.5 py-2.5 text-xs text-[var(--text-primary)]"
            >
              {error}
            </p>
          )}

          <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
            <a
              href={gmailUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleOpenMail}
              className="btn-bordo inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold active:scale-[0.98]"
            >
              <Mail className="h-4 w-4" />
              Send Invite (Gmail)
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <a
              href={mailtoUrl}
              onClick={handleOpenMail}
              className="btn-glass-green inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-semibold tracking-wide active:scale-[0.98]"
            >
              <Mail className="h-3.5 w-3.5" />
              Default Mail App
            </a>
          </div>

          <p className="text-center font-mono text-[10px] text-[var(--text-muted)]">
            Redirects to mail pre-filled with your Minecraft details &amp; server name
          </p>
        </div>
      )}
    </div>
  );
}

function DiscordFriendRequestPanel({ config, onClose }) {
  const [step, setStep] = useState('permission'); // 'permission' | 'form'
  const [name, setName] = useState('');
  const [discordId, setDiscordId] = useState('');
  const [interest, setInterest] = useState('');
  const [error, setError] = useState('');

  const trimmedName = name.trim();
  const trimmedDiscord = discordId.trim();
  const trimmedInterest = interest.trim();

  const subject = trimmedName
    ? `Discord Friend Request from ${trimmedName}${trimmedDiscord ? ` (@${trimmedDiscord})` : ''}`
    : `Discord Friend Request — @${config.adminDiscord}`;

  const body = [
    'Hello Porvesh (Admin),',
    '',
    `I would like to send you a friend request on Discord (@${config.adminDiscord}).`,
    '',
    `Name: ${trimmedName || '[Your Name]'}`,
    `Discord ID: ${trimmedDiscord || '[Your Discord ID]'}`,
    `Interest: ${trimmedInterest || '[Your Interests]'}`,
    '',
    'Looking forward to connecting and chatting with you!',
    '',
    'Best regards,',
    trimmedName || '[Your Name]',
  ].join('\n');

  const mailtoUrl = `mailto:${config.adminEmail}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    config.adminEmail
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const handleOpenMail = (url, openInNewTab) => (event) => {
    if (!trimmedName || !trimmedDiscord || !trimmedInterest) {
      event.preventDefault();
      setError('Please fill in your Name, Discord ID, and Interest before sending.');
      return;
    }
    setError('');
    if (openInNewTab) {
      // Allow native anchor navigation in new tab
      return;
    }
    void url;
  };

  const addInterestChip = (chip) => {
    setError('');
    setInterest((prev) => {
      const current = prev.trim();
      if (!current) return chip;
      if (current.toLowerCase().includes(chip.toLowerCase())) return current;
      return `${current}, ${chip}`;
    });
  };

  if (step === 'permission') {
    return (
      <div className="mt-4">
        <div className="glass-panel flex flex-col items-center rounded-2xl border border-cream/25 bg-gradient-to-br from-forest/20 via-cream-50/25 to-bordo/15 p-6 text-center dark:from-forest/50 dark:via-forest-900/60 dark:to-bordo/25">
          <DiscordGlassEmblem />

          <h4 className="editorial-serif mt-5 text-2xl sm:text-3xl">
            <span className="serif-gradient">Send a Friend Request to Admin?</span>
          </h4>

          <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            Do you want to request permission to add{' '}
            <strong className="font-mono text-[var(--text-primary)]">@{config.adminDiscord}</strong>{' '}
            on Discord through email? Next, enter your Discord ID, name, and interests to
            prepare a message for{' '}
            <span className="font-mono text-xs text-[var(--text-primary)]">
              {config.adminEmail}
            </span>
            .
          </p>

          <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => setStep('form')}
              className="btn-bordo inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold active:scale-[0.98]"
            >
              <UserPlus className="h-4 w-4" />
              Yes, Continue
            </button>

            <button
              type="button"
              onClick={onClose}
              className="glass-panel inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-cream/50"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-4 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setStep('permission')}
          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back
        </button>
        <span className="font-mono text-[11px] text-[var(--text-muted)]">
          To: {config.adminEmail}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fr-name"
            className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)]"
          >
            Your Name <span className="text-bordo dark:text-bordo-300">*</span>
          </label>
          <input
            id="fr-name"
            type="text"
            maxLength={80}
            placeholder="Enter your name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError('');
            }}
            className="glass-input w-full rounded-xl px-4 py-2.5 text-sm"
          />
        </div>

        <div>
          <label
            htmlFor="fr-discord"
            className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)]"
          >
            Your Discord ID <span className="text-bordo dark:text-bordo-300">*</span>
          </label>
          <input
            id="fr-discord"
            type="text"
            maxLength={50}
            placeholder="e.g. player_one"
            value={discordId}
            onChange={(e) => {
              setDiscordId(e.target.value);
              if (error) setError('');
            }}
            className="glass-input w-full rounded-xl px-4 py-2.5 font-mono text-sm"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="fr-interest"
          className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-secondary)]"
        >
          Your Interest <span className="text-bordo dark:text-bordo-300">*</span>
        </label>
        <textarea
          id="fr-interest"
          rows={3}
          maxLength={300}
          placeholder="Tell me what you enjoy (e.g., Minecraft survival, tech, Discord hangouts)..."
          value={interest}
          onChange={(e) => {
            setInterest(e.target.value);
            if (error) setError('');
          }}
          className="glass-input w-full resize-none rounded-xl px-4 py-2.5 text-sm leading-relaxed"
        />

        {/* Quick-select interest chips */}
        <div className="mt-2 flex flex-wrap gap-1.5">
          {INTEREST_SUGGESTIONS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => addInterestChip(chip)}
              className="glass-chip rounded-md px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-transform hover:scale-105"
            >
              + {chip}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-xl border border-bordo-400/60 bg-bordo/20 px-3.5 py-2.5 text-xs text-[var(--text-primary)]"
        >
          {error}
        </p>
      )}

      <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
        <a
          href={gmailUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleOpenMail(gmailUrl, true)}
          className="btn-bordo inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold active:scale-[0.98]"
        >
          <Mail className="h-4 w-4" />
          Send Request (Gmail)
          <ExternalLink className="h-3.5 w-3.5" />
        </a>

        <a
          href={mailtoUrl}
          onClick={handleOpenMail(mailtoUrl, false)}
          className="btn-glass-green inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-semibold tracking-wide active:scale-[0.98]"
        >
          <Mail className="h-3.5 w-3.5" />
          Default Mail App
        </a>
      </div>

      <p className="text-center font-mono text-[10px] text-[var(--text-muted)]">
        Opens your mail app with a pre-filled Discord friend request &amp; your details
      </p>
    </div>
  );
}

function MinecraftTagStatusPanel({ tagStatus }) {
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="mt-4 space-y-5">
      {/* Tracked Minecraft Name Header */}
      <div className="text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
          Minecraft Name
        </p>
        <p className="editorial-serif mt-1 text-3xl sm:text-4xl">
          <span className="serif-gradient">{tagStatus.trackedName}</span>
        </p>
      </div>

      {/* Glossy Status Grid (Locked, Searches, Drop Window, Live Countdown) */}
      <div className="glass-panel rounded-2xl border border-bordo/25 bg-gradient-to-br from-forest/15 via-cream-50/40 to-bordo/10 p-5 dark:border-cream/25 dark:from-forest/45 dark:via-forest-900/55 dark:to-bordo/20">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              <Lock className="h-3 w-3 text-bordo dark:text-bordo-300" />
              Status
            </p>
            <p className="mt-1 font-mono text-sm font-semibold text-[var(--text-primary)] sm:text-base">
              {tagStatus.status}
            </p>
          </div>
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              <Search className="h-3 w-3 text-forest dark:text-forest-300" />
              Searches
            </p>
            <p className="mt-1 font-mono text-sm font-semibold text-[var(--text-primary)] sm:text-base">
              {tagStatus.searches}
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 border-t border-[var(--glass-border)] pt-4 text-center sm:grid-cols-2">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              <Calendar className="h-3 w-3 text-bordo dark:text-cream/80" />
              Drop Window
            </p>
            <div className="mt-1.5 space-y-1 font-mono text-xs text-[var(--text-primary)] sm:text-sm">
              {tagStatus.dropWindows.map((win) => (
                <p key={win.iso}>{win.label}</p>
              ))}
            </div>
          </div>
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              <Clock className="h-3 w-3 text-forest dark:text-forest-300" />
              Time Remaining
            </p>
            <div className="mt-1.5 space-y-1 font-mono text-xs font-semibold tabular-nums text-forest dark:text-forest-100 sm:text-sm">
              {tagStatus.dropWindows.map((win) => (
                <p key={win.iso}>{formatCountdown(win.iso, nowMs)}</p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Profiles & Name History */}
      <div>
        <p className="mb-2.5 text-center font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-secondary)]">
          Profiles:{' '}
          <span className="font-semibold text-[var(--text-primary)]">
            {tagStatus.profilesCount}
          </span>
        </p>

        <div className="glass-panel overflow-hidden rounded-2xl border border-cream/25">
          {/* Active Profile Row */}
          <div className="flex items-center justify-between gap-3 border-b border-[var(--glass-border)] bg-gradient-to-r from-bordo/35 via-forest/35 to-transparent px-4 py-3.5 sm:px-5">
            <div className="min-w-0">
              <p className="truncate font-mono text-lg font-bold tracking-wide text-[var(--text-primary)] sm:text-xl">
                {tagStatus.currentProfile}
              </p>
            </div>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cream/35 bg-gradient-to-br from-bordo to-forest text-cream shadow-glow-bordo">
              <User className="h-5 w-5" />
            </div>
          </div>

          {/* Name History Rows */}
          <div className="divide-y divide-[var(--glass-border)]/70">
            {tagStatus.history.map((row) => (
              <div
                key={`${row.order}-${row.name}`}
                className={`flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2.5 font-mono text-xs sm:flex-nowrap sm:px-5 sm:text-[13px] ${
                  row.highlighted
                    ? 'bg-bordo/25 font-semibold text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                <span className="w-4 shrink-0 text-[var(--text-muted)]">{row.order}</span>
                <span
                  className={`min-w-0 flex-1 truncate ${
                    row.highlighted ? 'text-bordo dark:text-cream' : 'text-[var(--text-primary)]'
                  }`}
                >
                  {row.name}
                </span>
                {row.changedAt && (
                  <div className="flex w-full items-center justify-between gap-3 pl-7 text-[11px] text-[var(--text-muted)] sm:w-auto sm:justify-end sm:pl-0 sm:text-xs">
                    <span className="tabular-nums">{row.changedAt}</span>
                    <span className="tabular-nums text-[var(--text-secondary)]">{row.margin}</span>
                    <span className="w-12 text-right tabular-nums text-[var(--text-secondary)]">
                      {row.duration}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Achievements() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState(null);
  const [prankOpen, setPrankOpen] = useState(false);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(achievements.map((item) => item.category).filter(Boolean)));
    return ['All', ...unique];
  }, []);

  const filteredAchievements = useMemo(() => {
    if (selectedCategory === 'All') return achievements;
    return achievements.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  return (
    <section id="achievements" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <SectionHeading
        eyebrow="Achievements"
        title="Milestones &"
        accent="highlights."
        subtitle="A curated collection of highlights across gaming, community, technology, and learning."
      />

      {/* Category Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter achievements by category"
        className="mb-10 flex flex-wrap items-center justify-center gap-2.5"
      >
        {categories.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-xl px-4 py-2 font-mono text-xs font-medium uppercase tracking-[0.12em] transition-all ${
                active
                  ? 'btn-bordo'
                  : 'glass-panel text-[var(--text-secondary)] hover:border-cream/40 hover:text-[var(--text-primary)]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Achievement Cards Grid */}
      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filteredAchievements.map((entry) => {
            const cubeVariant = getCubeVariant(entry.category);
            const BadgeIcon = getBadgeIcon(entry.iconType, Boolean(entry.tagStatus));

            return (
              <motion.div
                key={entry.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <GlassCard
                  as="article"
                  hoverGlow={cubeVariant}
                  onClick={() => {
                    if (entry.id === 'school-journey') {
                      setPrankOpen(true);
                    } else {
                      setSelectedItem(entry);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      if (entry.id === 'school-journey') {
                        setPrankOpen(true);
                      } else {
                        setSelectedItem(entry);
                      }
                    }
                  }}
                  aria-label={`View details for ${entry.title}`}
                  className="h-full cursor-pointer p-5"
                  contentClassName="flex flex-col"
                >
                  {/* Glossy themed artwork panel */}
                  <div className="relative mb-5 flex h-40 w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--glass-border)] bg-gradient-to-br from-bordo/30 via-forest/40 to-forest-950/60">
                    {renderCardArtwork(entry, cubeVariant)}

                    {/* Left themed label badge */}
                    {entry.badge && (
                      <span
                        className={`absolute left-3 top-3 inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-cream ${
                          entry.tagStatus || entry.iconType === 'gamepad'
                            ? 'border-cream/35 bg-bordo/85'
                            : 'border-cream/35 bg-forest/85'
                        }`}
                      >
                        <BadgeIcon className="h-2.5 w-2.5" />
                        {entry.badge}
                      </span>
                    )}

                    {/* Right category badge */}
                    <span className="glass-chip absolute right-3 top-3 inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider">
                      <Tag className="h-2.5 w-2.5" />
                      {entry.category}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col">
                    <div className="mb-2 flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                      <Calendar className="h-3 w-3" />
                      {entry.date}
                    </div>

                    <h3 className="editorial-serif text-xl leading-tight text-[var(--text-primary)] sm:text-2xl">
                      {entry.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {entry.description}
                    </p>

                    <div className="mt-auto pt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-bordo dark:text-cream/80">
                      {entry.tagStatus
                        ? 'Click to view status →'
                        : entry.friendRequest
                          ? 'Click to send request →'
                          : entry.playRequest
                            ? 'Click to play together →'
                            : entry.id === 'school-journey'
                              ? '🔍 Discover →'
                              : 'Click to expand →'}
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/65 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="achievement-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className={`glass-panel-strong relative my-auto w-full rounded-3xl p-6 sm:p-8 ${
                selectedItem.tagStatus || selectedItem.friendRequest || selectedItem.playRequest
                  ? 'max-w-2xl'
                  : 'max-w-lg'
              }`}
            >
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close achievement details"
                className="glass-panel absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl text-[var(--text-primary)] hover:border-cream/50"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-4 flex flex-wrap items-center gap-2 pr-10">
                <span className="glass-chip rounded-md px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider">
                  {selectedItem.category}
                </span>
                {selectedItem.badge && (
                  <span className="rounded-md border border-cream/35 bg-bordo px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-cream">
                    {selectedItem.badge}
                  </span>
                )}
              </div>

              {selectedItem.image && (
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="mb-5 h-52 w-full rounded-2xl border border-[var(--glass-border)] object-cover"
                />
              )}

              <p className="mb-2 flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                <Calendar className="h-3.5 w-3.5" />
                {selectedItem.date}
              </p>

              <h3
                id="achievement-modal-title"
                className="editorial-serif text-3xl text-[var(--text-primary)]"
              >
                {selectedItem.title}
              </h3>

              {selectedItem.tagStatus ? (
                <MinecraftTagStatusPanel tagStatus={selectedItem.tagStatus} />
              ) : selectedItem.friendRequest ? (
                <DiscordFriendRequestPanel
                  config={selectedItem.friendRequest}
                  onClose={() => setSelectedItem(null)}
                />
              ) : selectedItem.playRequest ? (
                <MinecraftPlayRequestPanel
                  config={selectedItem.playRequest}
                  onClose={() => setSelectedItem(null)}
                />
              ) : (
                <>
                  <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
                    {selectedItem.description}
                  </p>

                  {selectedItem.externalLink && (
                    <div className="glass-panel mt-6 rounded-2xl border border-cream/25 bg-gradient-to-br from-forest/20 via-cream-50/30 to-bordo/15 p-5 dark:from-forest/45 dark:via-forest-900/55 dark:to-bordo/25">
                      <div className="flex items-start gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cream/35 bg-gradient-to-br from-bordo to-forest text-cream shadow-glow-bordo">
                          <FolderOpen className="h-5 w-5" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                            Portfolio Google Drive
                          </p>
                          <p className="mt-1 text-sm text-[var(--text-secondary)]">
                            {selectedItem.externalLink.description}
                          </p>
                        </div>
                      </div>

                      <a
                        href={selectedItem.externalLink.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-bordo mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold tracking-wide active:scale-[0.98]"
                      >
                        <FolderOpen className="h-4 w-4" />
                        {selectedItem.externalLink.label}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <VyroPrankOverlay open={prankOpen} onClose={() => setPrankOpen(false)} />
    </section>
  );
}
