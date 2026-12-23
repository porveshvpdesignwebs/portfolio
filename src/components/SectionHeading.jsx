import { motion } from 'framer-motion';

/**
 * Editorial high-contrast serif section heading with the signature
 * directional gradient sweep inspired by the representation image.
 */
export default function SectionHeading({
  eyebrow,
  title,
  accent,
  subtitle,
  align = 'center',
  gradient = 'default',
}) {
  const gradientClass =
    gradient === 'bordo'
      ? 'serif-gradient-bordo'
      : gradient === 'green'
        ? 'serif-gradient-green'
        : 'serif-gradient';

  const alignClass =
    align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 flex max-w-3xl flex-col gap-3 ${alignClass}`}
    >
      {eyebrow && (
        <span className="glass-chip inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.18em]">
          <span
            aria-hidden="true"
            className="inline-block h-2 w-2 rounded-[2px] bg-bordo dark:bg-cream"
          />
          {eyebrow}
        </span>
      )}

      <h2 className="editorial-serif text-4xl sm:text-5xl md:text-6xl">
        <span className={`${gradientClass} serif-sweep-animated`}>{title}</span>
        {accent && (
          <>
            {' '}
            <span className={`${gradientClass} serif-sweep-animated italic font-bold`}>
              {accent}
            </span>
          </>
        )}
      </h2>

      {subtitle && (
        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
