import { useTheme } from '../context/ThemeContext';

export default function Footer() {
  const { isDark } = useTheme();

  return (
    <footer className={`border-t py-8 pb-12 transition-colors ${isDark ? 'border-white/10' : 'border-black/10'}`}>
      <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className={`text-[12px] ${isDark ? 'text-zinc-500' : 'text-zinc-500'}`}>
          © {new Date().getFullYear()} Giridharun S · Karur, Tamil Nadu, India
        </p>

        <span
          className={`hidden sm:inline-block h-1.5 w-1.5 rounded-full ${
            isDark ? 'bg-white/20' : 'bg-black/20'
          }`}
          aria-hidden="true"
        />

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`text-[12px] font-mono transition-colors cursor-pointer ${
            isDark ? 'text-zinc-400 hover:text-white' : 'text-zinc-600 hover:text-black font-medium'
          }`}
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
