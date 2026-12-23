import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
  Loader2,
  Mail,
  MessageSquare,
  Send,
} from 'lucide-react';
import GlassCard from './GlassCard';
import SectionHeading from './SectionHeading';

const DISCORD_ID = 'techripa';
const CONTACT_EMAIL = 'porveshvp@gmail.com';
const MESSAGE_MAX = 2000;

const INITIAL_FORM = {
  name: '',
  email: '',
  discord: '',
  message: '',
  website: '', // Hidden honeypot field for bots
};

export default function Contact({ onCopySuccess }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [feedback, setFeedback] = useState('');
  const [fallbackGmailUrl, setFallbackGmailUrl] = useState('');
  const [copied, setCopied] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  // Build professional pre-filled subject & body (dynamically includes sender info if typed)
  const senderName = form.name.trim();
  const senderEmail = form.email.trim();
  const senderDiscord = form.discord.trim();
  const senderMessage = form.message.trim();

  const defaultSubject = senderName
    ? `Inquiry from ${senderName} — Portfolio Contact`
    : "Inquiry via Porvesh's Portfolio";

  const defaultBody = [
    'Hello Porvesh,',
    '',
    'I am reaching out to you via your portfolio website.',
    '',
    `From: ${senderName || '[Your Name]'}`,
    `Sender Email: ${senderEmail || '[Your Email]'}`,
    ...(senderDiscord ? [`Discord: ${senderDiscord}`] : []),
    '',
    'Message:',
    senderMessage || 'Write your message here...',
    '',
    'Best regards,',
    senderName || '[Your Name]',
  ].join('\n');

  const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    defaultSubject
  )}&body=${encodeURIComponent(defaultBody)}`;

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    CONTACT_EMAIL
  )}&su=${encodeURIComponent(defaultSubject)}&body=${encodeURIComponent(defaultBody)}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_EMAIL;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setEmailCopied(true);
    onCopySuccess?.('Email copied!', `"${CONTACT_EMAIL}" is ready to paste.`);
    window.setTimeout(() => setEmailCopied(false), 2400);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === 'error' || status === 'success') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const handleCopyDiscord = async () => {
    try {
      await navigator.clipboard.writeText(DISCORD_ID);
    } catch {
      // Fallback for older browsers / non-HTTPS contexts
      const textarea = document.createElement('textarea');
      textarea.value = DISCORD_ID;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    onCopySuccess?.('Discord ID copied!', `"${DISCORD_ID}" is ready to paste in Discord.`);
    window.setTimeout(() => setCopied(false), 2400);
  };

  const validateClientSide = () => {
    const errors = {};
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedDiscord = form.discord.trim();
    const trimmedMessage = form.message.trim();

    if (trimmedName.length < 2 || trimmedName.length > 80) {
      errors.name = 'Please enter your name (2–80 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (trimmedDiscord && (trimmedDiscord.length > 50 || !/^[a-zA-Z0-9._#\- ]+$/.test(trimmedDiscord))) {
      errors.discord = 'Discord username contains invalid characters or is too long.';
    }
    if (trimmedMessage.length < 10 || trimmedMessage.length > MESSAGE_MAX) {
      errors.message = `Message must be between 10 and ${MESSAGE_MAX} characters.`;
    }
    return errors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const errors = validateClientSide();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus('error');
      setFeedback('Please check the highlighted fields before sending.');
      return;
    }

    setStatus('loading');
    setFeedback('');
    setFieldErrors({});

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setStatus('error');
        if (response.status === 404) {
          setFeedback(
            'The contact API endpoint (/api/contact) was not found. Restart the dev server or run "vercel dev".'
          );
        } else {
          setFeedback(
            data.error ||
              'Could not send your message right now. Please try emailing porveshvp@gmail.com directly.'
          );
        }
        return;
      }

      setStatus('success');
      setFeedback(data.message || 'Message sent! Thanks for reaching out.');
      if (data.emailSent === false) {
        setFallbackGmailUrl(gmailComposeUrl);
      } else {
        setFallbackGmailUrl('');
      }
      setForm(INITIAL_FORM);
    } catch {
      setStatus('error');
      setFeedback(
        'Network error — could not reach the contact API. Make sure you are running with "vercel dev" locally or try emailing porveshvp@gmail.com directly.'
      );
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <SectionHeading
        eyebrow="Contact"
        title="Let's"
        accent="connect."
        gradient="bordo"
        subtitle="Drop a message through the form, email me directly, or copy my Discord ID to squad up and chat."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left — Direct Channels */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-5 lg:col-span-5"
        >
          {/* Email Card */}
          <GlassCard hoverGlow="bordo" className="p-6 sm:p-7">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-bordo text-cream shadow-glow-bordo">
              <Mail className="h-5 w-5" />
            </div>
            <h3 className="editorial-serif text-2xl text-[var(--text-primary)]">Email Me</h3>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              Prefer your own email app? Click below to compose directly.
            </p>
            <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-[var(--glass-border)] bg-bordo/15 px-3.5 py-2.5 dark:bg-forest-950/60">
              <span className="break-all font-mono text-xs text-[var(--text-primary)]">
                {CONTACT_EMAIL}
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={`Copy email address ${CONTACT_EMAIL}`}
                className="shrink-0 rounded-lg border border-[var(--glass-border)] px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-primary)] transition-colors hover:border-cream/50 hover:bg-bordo/25"
              >
                {emailCopied ? (
                  <span className="inline-flex items-center gap-1">
                    <Check className="h-3 w-3" /> Copied
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1">
                    <Copy className="h-3 w-3" /> Copy
                  </span>
                )}
              </button>
            </div>

            <a
              href={gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-bordo mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold active:scale-[0.98]"
            >
              <Mail className="h-4 w-4" />
              Send Email (Gmail)
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <a
              href={mailtoUrl}
              className="btn-glass-green mt-2.5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold tracking-wide active:scale-[0.98]"
            >
              <Mail className="h-3.5 w-3.5" />
              Open Default Mail App
            </a>

            <p className="mt-3 text-center font-mono text-[10px] leading-relaxed text-[var(--text-muted)]">
              Pre-fills To, sender details &amp; a professional subject automatically
            </p>
          </GlassCard>

          {/* Discord Card */}
          <GlassCard hoverGlow="green" className="p-6 sm:p-7">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-forest text-cream shadow-glow-forest">
              <MessageSquare className="h-5 w-5" />
            </div>
            <h3 className="editorial-serif text-2xl text-[var(--text-primary)]">Discord</h3>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              Add me on Discord to talk gaming, Minecraft, or tech projects.
            </p>

            <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-[var(--glass-border)] bg-forest/20 px-4 py-3 dark:bg-forest-950/60">
              <span className="font-mono text-sm font-semibold tracking-wide text-[var(--text-primary)]">
                {DISCORD_ID}
              </span>
              <button
                type="button"
                onClick={handleCopyDiscord}
                className="btn-glass-green inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold active:scale-[0.97]"
                aria-label={`Copy Discord ID ${DISCORD_ID}`}
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>
          </GlassCard>
        </motion.div>

        {/* Right — Full-Stack Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <GlassCard strong tilt={false} className="voxel-corner-mark p-6 sm:p-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Clear note explaining whose details go in the form */}
              <div className="rounded-xl border border-cream/20 bg-forest/25 px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)] dark:bg-forest-950/55 sm:text-sm">
                <strong className="font-semibold text-[var(--text-primary)]">Note:</strong>{' '}
                Enter <strong className="text-[var(--text-primary)]">your own name and email</strong>{' '}
                below so I know who is reaching out and can reply to you. Your message is
                automatically sent to{' '}
                <span className="font-mono text-xs text-[var(--text-primary)]">
                  {CONTACT_EMAIL}
                </span>
                .
              </div>

              {/* Hidden honeypot field — bots fill this, humans never see it */}
              <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field blank</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-secondary)]"
                  >
                    Your Name <span className="text-bordo dark:text-bordo-300">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    maxLength={80}
                    autoComplete="name"
                    placeholder="Enter your name"
                    value={form.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.name)}
                    className="glass-input w-full rounded-xl px-4 py-3 text-sm"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-xs text-bordo dark:text-bordo-300">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-secondary)]"
                  >
                    Your Email <span className="text-bordo dark:text-bordo-300">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={120}
                    autoComplete="email"
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(fieldErrors.email)}
                    className="glass-input w-full rounded-xl px-4 py-3 text-sm"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-bordo dark:text-bordo-300">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-discord"
                  className="mb-1.5 block font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-secondary)]"
                >
                  Discord Username <span className="text-[var(--text-muted)]">(Optional)</span>
                </label>
                <input
                  id="contact-discord"
                  name="discord"
                  type="text"
                  maxLength={50}
                  placeholder="e.g. player_one"
                  value={form.discord}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.discord)}
                  className="glass-input w-full rounded-xl px-4 py-3 font-mono text-sm"
                />
                {fieldErrors.discord && (
                  <p className="mt-1.5 text-xs text-bordo dark:text-bordo-300">
                    {fieldErrors.discord}
                  </p>
                )}
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-secondary)]"
                  >
                    Message <span className="text-bordo dark:text-bordo-300">*</span>
                  </label>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {form.message.length}/{MESSAGE_MAX}
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  maxLength={MESSAGE_MAX}
                  placeholder="Write your message here..."
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.message)}
                  className="glass-input w-full resize-y rounded-xl px-4 py-3 text-sm leading-relaxed"
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 text-xs text-bordo dark:text-bordo-300">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {/* Status Banner */}
              {status === 'success' && (
                <div
                  role="status"
                  className="space-y-3 rounded-xl border border-forest-400/50 bg-forest/30 px-4 py-3.5 text-sm text-[var(--text-primary)]"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-300" />
                    <span>{feedback}</span>
                  </div>
                  {fallbackGmailUrl && (
                    <a
                      href={fallbackGmailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-bordo inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Send Directly via Gmail
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              )}

              {status === 'error' && feedback && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-bordo-400/60 bg-bordo/25 px-4 py-3 text-sm text-[var(--text-primary)]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-bordo-300" />
                  <span>{feedback}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="btn-bordo inline-flex w-full items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-semibold tracking-wide disabled:cursor-not-allowed disabled:opacity-70 active:scale-[0.99]"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </button>

              <p className="text-center font-mono text-[11px] text-[var(--text-muted)]">
                Spam-protected • Replies go straight to your email
              </p>
            </form>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
