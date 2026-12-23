import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';

export default function Toast({ open, title, description, onClose }) {
  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed bottom-6 right-6 z-50 flex max-w-sm flex-col items-end"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel-strong pointer-events-auto flex items-start gap-3 rounded-2xl border border-cream/35 px-4 py-3.5 shadow-2xl"
          >
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-bordo text-cream shadow-glow-bordo">
              <Check className="h-4 w-4" strokeWidth={2.6} />
            </div>
            <div className="min-w-0 flex-1 pr-2">
              <p className="text-sm font-semibold text-[var(--text-primary)]">{title}</p>
              {description && (
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{description}</p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close notification"
              className="rounded-md p-1 text-[var(--text-muted)] transition-colors hover:bg-bordo/20 hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
