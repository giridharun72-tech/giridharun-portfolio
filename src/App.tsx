import { MotionConfig } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { ThemeProvider } from './context/ThemeContext';
import BootLoader from './components/common/BootLoader';
import StudioCockpitFrame from './components/layout/StudioCockpitFrame';
import CustomCursor from './components/common/CustomCursor';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Internship from './components/Internship';
import Achievements from './components/Achievements';
import Academics from './components/Academics';
import Certifications from './components/Certifications';
import Skills from './components/Skills';
import Contact from './components/Contact';
import HireMeCta from './components/HireMeCta';
import Footer from './components/Footer';
import NotFound from './components/NotFound';

interface AppProps {
  initialPath?: string;
  isPrerender?: boolean;
}

function isHomePath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return normalized === '/' || normalized === '/index.html';
}

export default function App({ initialPath, isPrerender = false }: AppProps) {
  const pathname =
    initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
  const showHome = isHomePath(pathname);

  return (
    <MotionConfig reducedMotion={isPrerender ? 'always' : 'user'}>
      <ThemeProvider>
        {/* Fast hardware PCB boot sequence (client-only, once per session) */}
        {!isPrerender && showHome && <BootLoader />}

        {/* Desktop fine-pointer hardware cursor */}
        {!isPrerender && <CustomCursor />}

        {/* Studio Cockpit HUD Frame with integrated navigation, z-0 theme backgrounds & day/night toggle */}
        <StudioCockpitFrame>
          <main>
            {showHome ? (
              <>
                <Hero />
                <Projects />
                <Internship />
                <Achievements />
                <Academics />
                <Certifications />
                <Skills />
                <Contact />
                <HireMeCta />
              </>
            ) : (
              <NotFound />
            )}
          </main>
          <Footer />
        </StudioCockpitFrame>
        {!isPrerender && <Analytics />}
      </ThemeProvider>
    </MotionConfig>
  );
}
