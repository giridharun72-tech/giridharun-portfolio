import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Mail, MapPin, Copy, Check, ExternalLink, Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon } from './common/Icons';
import SectionTransition from './common/SectionTransition';
import TiltCard from './common/TiltCard';
import TransmissionStatusModal from './common/TransmissionStatusModal';
import { DEFAULT_GLASS_VARS, handleGlassPointerMove } from './common/glassPrimitives';
import { RealGlassLayers, SectionGlassBacklight } from './common/ModalHudOverlay';
import { useTheme } from '../context/useTheme';

function CopyField({
  label,
  value,
  href,
  icon: Icon,
  showCopiedText = false,
}: {
  label: string;
  value: string;
  href?: string;
  icon: React.ComponentType<{ className?: string }>;
  showCopiedText?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const { isDark } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const fieldRef = useRef<HTMLDivElement>(null);

  const handleCopy = () => {
    navigator.clipboard.writeText(value).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div
      ref={fieldRef}
      style={DEFAULT_GLASS_VARS}
      onMouseMove={(e) => handleGlassPointerMove(e, fieldRef, prefersReducedMotion)}
      className="real-glass-card relative overflow-hidden flex items-center gap-3 rounded-xl px-4 py-3.5 transition-colors"
    >
      <RealGlassLayers />
      <Icon className="relative z-10 h-4 w-4 text-[var(--text-muted)] shrink-0" />
      <div className="relative z-10 flex-1 min-w-0">
        <span className="text-[11px] text-[var(--text-muted)] block">{label}</span>
        {href ? (
          <a
            href={href}
            className={`text-[13px] font-mono truncate block hover:underline underline-offset-2 transition-colors focus-amber ${
              isDark ? 'text-zinc-100 hover:text-[#FBBF24]' : 'text-[#111827] hover:text-[#DC2626] font-medium'
            }`}
          >
            {value}
          </a>
        ) : (
          <span className={`text-[13px] font-mono truncate block ${isDark ? 'text-zinc-100' : 'text-[#111827] font-medium'}`}>
            {value}
          </span>
        )}
      </div>
      <button
        type="button"
        onClick={handleCopy}
        className={`relative z-10 shrink-0 inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-mono transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber ${
          copied
            ? isDark
              ? 'border border-[#F59E0B]/60 bg-[#F59E0B]/16 text-[#FBBF24]'
              : 'border border-[#DC2626]/45 bg-[#DC2626]/10 text-[#DC2626]'
            : isDark
            ? 'real-glass-recessed text-zinc-200 hover:border-[#F59E0B]/65 hover:text-[#FBBF24]'
            : 'real-glass-recessed text-[#374151] hover:border-[#DC2626] hover:text-[#DC2626]'
        }`}
        aria-label={`Copy ${label}`}
      >
        {copied ? (
          <>
            <Check className={`h-3.5 w-3.5 ${isDark ? 'text-[#F59E0B]' : 'text-[#DC2626]'}`} />
            <span>Copied!</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" />
            {showCopiedText && <span className="hidden sm:inline">Copy Email</span>}
          </>
        )}
      </button>
    </div>
  );
}

function LocationGlassCard() {
  const { isDark } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={cardRef}
      style={DEFAULT_GLASS_VARS}
      onMouseMove={(e) => handleGlassPointerMove(e, cardRef, prefersReducedMotion)}
      className="real-glass-card relative overflow-hidden flex items-center gap-3 rounded-xl px-4 py-3.5 transition-colors"
    >
      <RealGlassLayers />
      <MapPin className="relative z-10 h-4 w-4 text-[var(--text-muted)] shrink-0" />
      <div className="relative z-10 flex-1 min-w-0">
        <span className="text-[11px] text-[var(--text-muted)] block">Location &amp; Availability</span>
        <span className={`text-[13px] font-mono truncate block ${isDark ? 'text-zinc-100' : 'text-[#111827] font-medium'}`}>
          Karur, Tamil Nadu / Open to Internships
        </span>
      </div>
    </div>
  );
}

function SocialGlassLink({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon?: React.ReactNode;
}) {
  const { isDark } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const linkRef = useRef<HTMLAnchorElement>(null);

  return (
    <a
      ref={linkRef}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={DEFAULT_GLASS_VARS}
      onMouseMove={(e) => handleGlassPointerMove(e, linkRef, prefersReducedMotion)}
      className={`real-glass-card relative overflow-hidden inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-[13px] transition-all duration-200 focus-amber ${
        isDark
          ? 'text-zinc-200 hover:text-[#FBBF24]'
          : 'text-[#111827] hover:text-[#DC2626] font-medium'
      }`}
    >
      <RealGlassLayers />
      <span className="relative z-10 inline-flex items-center gap-2">
        {icon}
        <span>{label}</span>
        <ExternalLink className="h-3 w-3 text-[var(--text-muted)] shrink-0" />
      </span>
    </a>
  );
}

export default function Contact() {
  const { isDark } = useTheme();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [formPulse, setFormPulse] = useState(false);
  const [cooldownSeconds, setCooldownSeconds] = useState(0);

  useEffect(() => {
    if (cooldownSeconds <= 0) return;
    const id = window.setInterval(() => {
      setCooldownSeconds((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [cooldownSeconds]);

  useEffect(() => {
    let timerId = 0;
    const onHighlight = (e: Event) => {
      const detail = (e as CustomEvent<{ id?: string }>).detail;
      if (detail?.id === 'direct-message') {
        window.clearTimeout(timerId);
        setFormPulse(true);
        timerId = window.setTimeout(() => setFormPulse(false), 1200);
      }
    };
    window.addEventListener('portfolio:highlight-target', onHighlight);
    return () => {
      window.clearTimeout(timerId);
      window.removeEventListener('portfolio:highlight-target', onHighlight);
    };
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalOpen(false);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (botcheck || cooldownSeconds > 0) return;
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const accessKey =
      import.meta.env.VITE_WEB3FORMS_KEY || '2d402a99-cf83-4cdf-89ad-0cdf082b2c61';

    setStatus('submitting');
    setErrorMessage('');

    try {
      const formData = new FormData(e.currentTarget);
      formData.append('access_key', accessKey);
      formData.append('subject', `Portfolio Contact from ${name.trim()} (${email.trim()})`);
      formData.append('from_name', name.trim());

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setStatus('success');
        setModalOpen(true);
        setName('');
        setEmail('');
        setMessage('');
        setBotcheck(false);
        setCooldownSeconds(10);
      } else {
        setStatus('error');
        setErrorMessage(
          data.message || 'Unable to deliver your message right now (service limit or server error).'
        );
        setModalOpen(true);
      }
    } catch {
      setStatus('error');
      setErrorMessage('Network error while sending. Your message has been preserved.');
      setModalOpen(true);
    }
  };

  const fieldClasses = `w-full rounded-lg border px-3.5 py-2.5 text-[13px] outline-none transition-colors ${
    isDark
      ? 'border-white/12 bg-[#09090B]/70 text-zinc-100 placeholder:text-zinc-400 focus:border-[#F59E0B]/70 focus:ring-1 focus:ring-[#F59E0B]/30'
      : 'border-[#111827]/15 bg-[#f4f4f5] text-[#18181b] placeholder:text-zinc-500 focus:border-[#DC2626] focus:ring-1 focus:ring-[#DC2626]/30'
  }`;

  return (
    <SectionTransition id="contact" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12">
          <div className="mb-2">
            <span className="font-mono text-[11px] tracking-widest text-[var(--accent-amber)] uppercase">07 / CONTACT</span>
          </div>
          <h2 className={`text-3xl md:text-4xl font-extrabold tracking-tight mb-3 transition-colors ${
            isDark ? 'text-white' : 'text-[#111827]'
          }`}>
            Get in Touch
          </h2>
          <p className={`text-[15px] max-w-xl transition-colors ${isDark ? 'text-zinc-300' : 'text-[#374151]'}`}>
            Open to collaborations, internships, and conversations about embedded systems and engineering.
          </p>
        </div>

        <div className="relative">
          <SectionGlassBacklight />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column: Direct Contact Cards & Links */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4 h-full">
            <div className="space-y-4">
              <CopyField
                label="Email"
                value={PERSONAL_INFO.email}
                href={`mailto:${PERSONAL_INFO.email}`}
                icon={Mail}
                showCopiedText
              />
              <LocationGlassCard />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <SocialGlassLink
                href={PERSONAL_INFO.github}
                label="GitHub"
                icon={<GithubIcon className="h-4 w-4 shrink-0" />}
              />
              <SocialGlassLink
                href={PERSONAL_INFO.linkedin}
                label="LinkedIn"
                icon={
                  <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                }
              />
            </div>
          </div>

          {/* Right Column: Compact Minimalist Direct Contact Form */}
          <div className="lg:col-span-7 h-full">
            <TiltCard
              className={`p-6 h-full transition-all duration-300 ${
                formPulse
                  ? isDark
                    ? 'ring-2 ring-[#F59E0B] shadow-[0_0_32px_rgba(245,158,11,0.35)]'
                    : 'ring-2 ring-[#DC2626] shadow-[0_0_28px_rgba(220,38,38,0.28)]'
                  : ''
              }`}
            >
              <form onSubmit={handleSubmit} className="space-y-4" style={{ transform: 'translateZ(18px)' }}>
                {/* Hidden spam-bot honeypot checkbox */}
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={botcheck}
                  onChange={(e) => setBotcheck(e.target.checked)}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                <div className="flex items-center justify-between mb-1">
                  <span className={`font-mono text-[11px] tracking-widest uppercase ${isDark ? 'text-zinc-300' : 'text-[#374151]'}`}>
                    // DIRECT MESSAGE
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className={`block text-[11px] font-mono uppercase tracking-wider mb-1.5 ${
                        isDark ? 'text-zinc-300' : 'text-[#374151]'
                      }`}
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      maxLength={100}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className={fieldClasses}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className={`block text-[11px] font-mono uppercase tracking-wider mb-1.5 ${
                        isDark ? 'text-zinc-300' : 'text-[#374151]'
                      }`}
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      maxLength={120}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={fieldClasses}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className={`block text-[11px] font-mono uppercase tracking-wider mb-1.5 ${
                      isDark ? 'text-zinc-300' : 'text-[#374151]'
                    }`}
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    required
                    maxLength={2000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a project idea, internship opportunity, or hardware question..."
                    className={`${fieldClasses} resize-none`}
                  />
                </div>

                <div className="pt-1 space-y-3">
                  <button
                    type="submit"
                    disabled={status === 'submitting' || cooldownSeconds > 0}
                    className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-[13px] font-semibold transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
                      isDark
                        ? 'bg-[#F59E0B] text-[#16171A] hover:bg-[#FBBF24] shadow-[0_0_20px_rgba(245,158,11,0.28)]'
                        : 'bg-[#DC2626] text-white hover:bg-[#B91C1C] shadow-sm'
                    }`}
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : cooldownSeconds > 0 ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Sent ({cooldownSeconds}s)</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                  <p className={`text-[11.5px] leading-relaxed ${isDark ? 'text-zinc-400' : 'text-[#4B5563]'}`}>
                    Replies typically within 24 hours. Sent directly to{' '}
                    <span className="font-mono">{PERSONAL_INFO.email}</span> — never shared or used for marketing.
                  </p>

                  {status === 'success' && (
                    <div
                      role="status"
                      className={`real-glass-recessed flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-[12px] ${
                        isDark
                          ? 'border-[#F59E0B]/40 bg-[#F59E0B]/10 text-zinc-100'
                          : 'border-[#DC2626]/35 bg-[#DC2626]/8 text-[#111827]'
                      }`}
                    >
                      <CheckCircle2
                        className={`h-4 w-4 shrink-0 mt-0.5 ${
                          isDark ? 'text-[#FBBF24]' : 'text-[#DC2626]'
                        }`}
                      />
                      <div className="space-y-0.5 leading-snug">
                        <span
                          className={`block font-mono text-[10px] font-semibold tracking-widest uppercase ${
                            isDark ? 'text-[#FBBF24]' : 'text-[#DC2626]'
                          }`}
                        >
                          // UPLINK_ACK · DISPATCHED
                        </span>
                        <p className={isDark ? 'text-zinc-200' : 'text-[#374151]'}>
                          Payload delivered to {PERSONAL_INFO.email} — I&apos;ll follow up directly.
                        </p>
                      </div>
                    </div>
                  )}

                  {status === 'error' && (
                    <div
                      role="alert"
                      className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-[12px] backdrop-blur-md ${
                        isDark
                          ? 'border-red-500/35 bg-red-500/10 text-red-300'
                          : 'border-red-600/35 bg-red-50 text-red-800'
                      }`}
                    >
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-400" />
                      <div className="space-y-1 leading-relaxed">
                        <p>{errorMessage || 'Error sending message.'}</p>
                        <p>
                          You can email me directly at{' '}
                          <a
                            href={`mailto:${PERSONAL_INFO.email}`}
                            className={`underline font-medium transition-colors ${
                              isDark ? 'hover:text-white' : 'hover:text-red-950'
                            }`}
                          >
                            {PERSONAL_INFO.email}
                          </a>
                          .
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </form>
            </TiltCard>
          </div>
        </div>
        </div>
      </div>

      <TransmissionStatusModal
        isOpen={modalOpen}
        mode={status === 'error' ? 'error' : 'success'}
        errorMessage={errorMessage}
        contactEmail={PERSONAL_INFO.email}
        onClose={handleCloseModal}
      />
    </SectionTransition>
  );
}
