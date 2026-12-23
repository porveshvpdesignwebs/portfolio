import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, MapPin } from 'lucide-react';
import GlassCard from './GlassCard';
import VyroPrankOverlay from './VyroPrankOverlay';

/**
 * Update `mapsUrl` with your exact Google Maps share link anytime!
 */
export const SCHOOL_LOCATION = {
  name: 'Holy Innocent School',
  detail: 'Currently pursuing 10th Standard',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Holy+Innocent+School',
};

function WorldContinentsSvg() {
  return (
    <svg
      viewBox="0 0 240 120"
      className="h-full w-1/2 shrink-0"
      fill="none"
      aria-hidden="true"
    >
      {/* Stylized abstract landmasses in warm Cream/Bordo tint */}
      <path
        d="M20 28c10-6 24-4 32 4 6 6 2 14-4 18-8 6-6 14-12 18-8 4-16-2-18-10-2-8-6-22 2-30Z"
        fill="rgba(245, 218, 191, 0.34)"
        stroke="rgba(245, 218, 191, 0.48)"
        strokeWidth="0.6"
      />
      <path
        d="M46 66c8-2 16 4 18 12 2 10-4 22-10 28-6 4-14-4-12-14 2-8-4-24 4-26Z"
        fill="rgba(245, 218, 191, 0.3)"
        stroke="rgba(245, 218, 191, 0.42)"
        strokeWidth="0.6"
      />
      <path
        d="M96 24c14-8 38-10 56-4 18 4 38 2 50 12 8 8 4 20-8 24-12 4-18 12-26 16-8 4-14-4-20-6-8-2-10 10-16 14-8 4-16-4-18-14-2-8-14-8-18-16-4-8-8-20 0-26Z"
        fill="rgba(245, 218, 191, 0.36)"
        stroke="rgba(245, 218, 191, 0.5)"
        strokeWidth="0.6"
      />
      <path
        d="M104 56c10-4 22 0 26 10 4 12-2 26-10 34-8 6-18-2-20-12-2-10-6-28 4-32Z"
        fill="rgba(168, 42, 56, 0.42)"
        stroke="rgba(245, 218, 191, 0.45)"
        strokeWidth="0.6"
      />
      <path
        d="M150 56c4-2 8 2 10 8 2 6-2 14-6 18-4 2-8-4-8-10 0-6-2-14 4-16Z"
        fill="rgba(245, 218, 191, 0.48)"
        stroke="rgba(245, 218, 191, 0.62)"
        strokeWidth="0.7"
      />
      <path
        d="M188 76c10-4 22 0 26 8 4 8-4 16-14 16-10 0-20-6-18-14 0-4 2-8 6-10Z"
        fill="rgba(245, 218, 191, 0.32)"
        stroke="rgba(245, 218, 191, 0.44)"
        strokeWidth="0.6"
      />
    </svg>
  );
}

/**
 * Interactive 3D glossy globe showing the school location.
 * Clicking anywhere on the globe or CTA redirects to Google Maps.
 */
export default function SchoolGlobe() {
  const prefersReducedMotion = useReducedMotion();
  const [prankOpen, setPrankOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="mt-6"
    >
      <GlassCard
        strong
        hoverGlow="green"
        className="voxel-corner-mark p-6 sm:p-8"
      >
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          {/* Interactive 3D Glossy Globe Button/Link */}
          <a
            href={SCHOOL_LOCATION.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${SCHOOL_LOCATION.name} in Google Maps`}
            className="group relative flex shrink-0 items-center justify-center rounded-full p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
          >
            {/* Outer ambient orbital ring */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full border border-cream/25 transition-transform duration-500 group-hover:scale-105 group-hover:border-cream/55"
              style={{
                transform: 'rotateX(70deg) rotateZ(-18deg) scale(1.2)',
              }}
            />

            {/* Soft ambient halo behind globe */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute h-36 w-36 rounded-full bg-bordo/45 blur-2xl transition-opacity duration-500 group-hover:opacity-95"
            />

            {/* 3D Glossy Sphere */}
            <div className="globe-sphere h-36 w-36 sm:h-44 sm:w-44">
              {/* Rotating landmass layer */}
              <div
                className="globe-map-track"
                style={prefersReducedMotion ? { animation: 'none' } : undefined}
              >
                <WorldContinentsSvg />
                <WorldContinentsSvg />
              </div>

              {/* Latitude / Longitude glossy wireframe overlay */}
              <svg
                viewBox="0 0 100 100"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                fill="none"
                aria-hidden="true"
              >
                <ellipse cx="50" cy="50" rx="22" ry="49" stroke="#F5DABF" strokeWidth="0.6" />
                <ellipse cx="50" cy="50" rx="40" ry="49" stroke="#F5DABF" strokeWidth="0.5" />
                <line x1="1" y1="50" x2="99" y2="50" stroke="#F5DABF" strokeWidth="0.6" />
                <ellipse cx="50" cy="30" rx="45" ry="9" stroke="#F5DABF" strokeWidth="0.5" />
                <ellipse cx="50" cy="70" rx="45" ry="9" stroke="#F5DABF" strokeWidth="0.5" />
              </svg>

              {/* Specular glass reflection highlight */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-[16%] top-[10%] h-[34%] w-[44%] -rotate-12 rounded-full bg-gradient-to-br from-white/50 via-cream/25 to-transparent blur-[2px]"
              />

              {/* Subtle bottom bordo rim bounce light */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bordo/65 via-bordo/20 to-transparent"
              />

              {/* Glowing Location Pin */}
              <div className="pointer-events-none absolute left-[58%] top-[44%] -translate-x-1/2 -translate-y-1/2">
                {!prefersReducedMotion && (
                  <span className="globe-pin-pulse absolute inset-0 rounded-full bg-cream/75" />
                )}
                <span className="relative flex h-6 w-6 items-center justify-center rounded-full border border-cream bg-bordo text-cream shadow-lg shadow-black/50 transition-transform duration-300 group-hover:scale-125">
                  <MapPin className="h-3.5 w-3.5" strokeWidth={2.5} />
                </span>
              </div>
            </div>
          </a>

          {/* Location Copy & Direct Maps Action */}
          <div className="flex-1 text-center md:text-left">
            <span className="glass-chip mb-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em]">
              <MapPin className="h-3 w-3 text-bordo dark:text-cream" />
              School Location
            </span>

            <h3 className="editorial-serif text-3xl sm:text-4xl">
              <span className="serif-gradient serif-sweep-animated">
                {SCHOOL_LOCATION.name}
              </span>
            </h3>

            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {SCHOOL_LOCATION.detail}. Click the 3D globe or button below to open the
              location directly in Google Maps.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <button
                type="button"
                onClick={() => setPrankOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-purple-400/55 px-6 py-3 text-sm font-bold text-white shadow-[0_0_26px_-4px_rgba(168,85,247,0.65)] transition-all hover:scale-[1.03] hover:brightness-110 active:scale-[0.98]"
                style={{
                  background:
                    'linear-gradient(135deg, #7c3aed 0%, #2563eb 52%, #db2777 100%)',
                }}
              >
                🔍 Discover Where Our Admin Studied
              </button>

              <a
                href={SCHOOL_LOCATION.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-bordo inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold active:scale-[0.98]"
              >
                <MapPin className="h-4 w-4" />
                Open in Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </GlassCard>

      <VyroPrankOverlay open={prankOpen} onClose={() => setPrankOpen(false)} />
    </motion.div>
  );
}
