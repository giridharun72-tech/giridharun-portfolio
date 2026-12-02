import { useState } from 'react';
import { Mail, Phone, Copy, Check, ExternalLink, Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon } from './common/Icons';
import SectionTransition from './common/SectionTransition';
import TiltCard from './common/TiltCard';
import { useTheme } from '../context/ThemeContext';

function CopyField({
  label,
  value,
  icon: Icon,
  showCopiedText = false,
}: {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  showCopiedText?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const { isDark } = useTheme();

  const handleCopy = () => {
    navigator.clipboard.writeText(value).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div
      className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 transition-colors ${
        isDark
          ? 'border-white/[0.08] bg-[#111113]/80'
          : 'border-[#16171A]/[0.12] bg-white shadow-xs'
      }`}
    >
      <Icon className="h-4 w-4 text-[var(--text-muted)] shrink-0" />
      <div className="flex-1 min-w-0">
        <span className="text-[11px] text-[var(--text-muted)] block">{label}</span>
        <span className={`text-[13px] font-mono truncate block ${isDark ? 'text-zinc-200' : 'text-[#16171A] font-medium'}`}>
          {value}
        </span>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        className={`shrink-0 inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-mono transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber ${
          copied
            ? isDark
              ? 'border-[#F59E0B]/45 bg-[#F59E0B]/15 text-[#FBBF24]'
              : 'border-[#C2410C]/45 bg-[#C2410C]/10 text-[#C2410C]'
            : isDark
            ? 'border-white/10 bg-white/[0.03] text-zinc-400 hover:border-[#F59E0B]/60 hover:text-zinc-100'
            : 'border-[#16171A]/12 bg-[#FAFAFB] text-[#3F3F46] hover:border-[#C2410C] hover:text-[#C2410C]'
        }`}
        aria-label={`Copy ${label}`}
      >
        {copied ? (
          <>
            <Check className={`h-3.5 w-3.5 ${isDark ? 'text-[#F59E0B]' : 'text-[#C2410C]'}`} />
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

export default function Contact() {
  const { isDark } = useTheme();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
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
        setName('');
        setEmail('');
        setMessage('');
        setBotcheck(false);
      } else {
        setStatus('error');
        setErrorMessage(
          data.message || 'Unable to deliver your message right now (service limit or server error).'
        );
      }
    } catch {
      setStatus('error');
      setErrorMessage('Network error while sending. Your message has been preserved.');
    }
  };

  return (
    <SectionTransition id="contact" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-2">
            <span className="font-mono text-[11px] tracking-widest text-[var(--accent-amber)] uppercase">// 07</span>
            <span className="h-px w-6 bg-[var(--accent-amber)]/40" />
            <span className="font-mono text-[11px] tracking-widest text-[var(--text-muted)] uppercase">TRANSMISSION &amp; COLLABORATION</span>
          </div>
          <h2 className={`text-3xl md:text-4xl font-extrabold tracking-tight mb-3 transition-colors ${
            isDark ? 'text-white' : 'text-[#16171A]'
          }`}>
            Get in Touch
          </h2>
          <p className={`text-[15px] max-w-xl transition-colors ${isDark ? 'text-zinc-400' : 'text-[#3F3F46]'}`}>
            Open to collaborations, internships, and conversations about embedded systems and engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column: Direct Contact Cards & Links */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4 h-full">
            <div className="space-y-4">
              <CopyField label="Email" value={PERSONAL_INFO.email} icon={Mail} showCopiedText />
              <CopyField label="Phone" value={PERSONAL_INFO.phone} icon={Phone} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3.5 text-[13px] transition-all duration-200 focus-amber ${
                  isDark
                    ? 'border-white/[0.08] bg-[#111113]/80 text-zinc-300 hover:border-[#F59E0B]/70 hover:text-white'
                    : 'border-[#16171A]/[0.12] bg-white text-[#16171A] hover:border-[#C2410C] hover:text-[#C2410C] font-medium shadow-xs'
                }`}
              >
                <GithubIcon className="h-4 w-4 shrink-0" />
                <span>GitHub</span>
                <ExternalLink className="h-3 w-3 text-[var(--text-muted)] shrink-0" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3.5 text-[13px] transition-all duration-200 focus-amber ${
                  isDark
                    ? 'border-white/[0.08] bg-[#111113]/80 text-zinc-300 hover:border-[#F59E0B]/70 hover:text-white'
                    : 'border-[#16171A]/[0.12] bg-white text-[#16171A] hover:border-[#C2410C] hover:text-[#C2410C] font-medium shadow-xs'
                }`}
              >
                {/* LinkedIn icon — inline SVG (lucide-react version has no Linkedin export) */}
                <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                  <rect x="2" y="9" width="4" height="12"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3 text-[var(--text-muted)] shrink-0" />
              </a>
              <a
                href={PERSONAL_INFO.iotHub}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3.5 text-[13px] transition-all duration-200 focus-amber ${
                  isDark
                    ? 'border-white/[0.08] bg-[#111113]/80 text-zinc-300 hover:border-[#F59E0B]/70 hover:text-white'
                    : 'border-[#16171A]/[0.12] bg-white text-[#16171A] hover:border-[#C2410C] hover:text-[#C2410C] font-medium shadow-xs'
                }`}
              >
                <span>IoT Hub</span>
                <ExternalLink className="h-3 w-3 text-[var(--text-muted)] shrink-0" />
              </a>
            </div>
          </div>

          {/* Right Column: Compact Minimalist Direct Contact Form */}
          <div className="lg:col-span-7 h-full">
            <TiltCard className="p-6 h-full">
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
                  <span className="font-mono text-[11px] tracking-widest text-zinc-500 uppercase">
                    // DIRECT MESSAGE
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className={`block text-[11px] font-mono uppercase tracking-wider mb-1.5 ${
                        isDark ? 'text-zinc-400' : 'text-zinc-600'
                      }`}
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-[13px] outline-none transition-colors ${
                        isDark
                          ? 'border-white/10 bg-[#09090B]/90 text-zinc-100 placeholder:text-zinc-600 focus:border-[#F59E0B]/70 focus:ring-1 focus:ring-[#F59E0B]/30'
                          : 'border-[#16171A]/15 bg-[#FAFAFB] text-[#16171A] placeholder:text-zinc-500 focus:border-[#C2410C] focus:ring-1 focus:ring-[#C2410C]/30'
                      }`}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className={`block text-[11px] font-mono uppercase tracking-wider mb-1.5 ${
                        isDark ? 'text-zinc-400' : 'text-[#3F3F46]'
                      }`}
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-[13px] outline-none transition-colors ${
                        isDark
                          ? 'border-white/10 bg-[#09090B]/90 text-zinc-100 placeholder:text-zinc-600 focus:border-[#F59E0B]/70 focus:ring-1 focus:ring-[#F59E0B]/30'
                          : 'border-[#16171A]/15 bg-[#FAFAFB] text-[#16171A] placeholder:text-zinc-500 focus:border-[#C2410C] focus:ring-1 focus:ring-[#C2410C]/30'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className={`block text-[11px] font-mono uppercase tracking-wider mb-1.5 ${
                      isDark ? 'text-zinc-400' : 'text-[#3F3F46]'
                    }`}
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a project idea, internship opportunity, or hardware question..."
                    className={`w-full rounded-lg border px-3.5 py-2.5 text-[13px] outline-none resize-none transition-colors ${
                      isDark
                        ? 'border-white/10 bg-[#09090B]/90 text-zinc-100 placeholder:text-zinc-600 focus:border-[#F59E0B]/70 focus:ring-1 focus:ring-[#F59E0B]/30'
                        : 'border-[#16171A]/15 bg-[#FAFAFB] text-[#16171A] placeholder:text-zinc-500 focus:border-[#C2410C] focus:ring-1 focus:ring-[#C2410C]/30'
                    }`}
                  />
                </div>

                <div className="pt-1 space-y-3">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-[13px] font-semibold transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
                      isDark
                        ? 'bg-white text-zinc-950 hover:bg-zinc-200 shadow-sm'
                        : 'bg-zinc-950 text-white hover:bg-zinc-800 shadow-sm'
                    }`}
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                  {status === 'success' && (
                    <div
                      role="status"
                      className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-[12px] backdrop-blur-md ${
                        isDark
                          ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                          : 'border-emerald-600/30 bg-emerald-50 text-emerald-800'
                      }`}
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                      <span>Message sent successfully! Thank you for reaching out.</span>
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
    </SectionTransition>
  );
}
