import { useTheme } from '../context/useTheme';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './common/Icons';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const { isDark } = useTheme();

  return (
    <footer className={`border-t py-8 pb-12 transition-colors ${isDark ? 'border-white/10' : 'border-[#16171A]/12'}`}>
      <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-[12px] text-[var(--text-muted)]">
          © {CURRENT_YEAR} Giridharun S / Karur, Tamil Nadu, India
        </p>

        <div className="flex items-center gap-4">
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className={`inline-flex min-h-[44px] items-center gap-1.5 px-2 text-[12px] font-medium rounded-lg transition-colors focus-amber ${
              isDark ? 'text-[var(--text-muted)] hover:text-white' : 'text-[#3F3F46] hover:text-[#C2410C]'
            }`}
          >
            <LinkedinIcon className="h-3.5 w-3.5" />
            <span>LinkedIn</span>
          </a>
          <span
            className={`h-1 w-1 rounded-full ${isDark ? 'bg-white/20' : 'bg-[#16171A]/20'}`}
            aria-hidden="true"
          />
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className={`inline-flex min-h-[44px] items-center gap-1.5 px-2 text-[12px] font-medium rounded-lg transition-colors focus-amber ${
              isDark ? 'text-[var(--text-muted)] hover:text-white' : 'text-[#3F3F46] hover:text-[#C2410C]'
            }`}
          >
            <GithubIcon className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`min-h-[44px] px-2 rounded-lg text-[12px] font-mono transition-all duration-150 ease-out active:scale-95 active:duration-[50ms] active:ease-linear motion-reduce:active:scale-100 cursor-pointer focus-amber ${
            isDark ? 'text-[var(--text-muted)] hover:text-white' : 'text-[#3F3F46] hover:text-[#C2410C] font-medium'
          }`}
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
