import { MotionConfig } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { ThemeProvider } from './context/ThemeContext';
import BootLoader from './components/common/BootLoader';
import StudioCockpitFrame from './components/layout/StudioCockpitFrame';
import PcbCircuitBackground from './components/PcbCircuitBackground';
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

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        {/* Fast hardware PCB boot sequence (once per session) */}
        <BootLoader />

        {/* 60 FPS interactive PCB circuit background on Carbon Black */}
        <PcbCircuitBackground />

        {/* Desktop fine-pointer hardware cursor */}
        <CustomCursor />

        {/* Studio Cockpit HUD Frame with integrated navigation & day/night toggle */}
        <StudioCockpitFrame>
          <main>
            <Hero />
            <Projects />
            <Internship />
            <Achievements />
            <Academics />
            <Certifications />
            <Skills />
            <Contact />
            <HireMeCta />
          </main>
          <Footer />
        </StudioCockpitFrame>
        <Analytics />
      </ThemeProvider>
    </MotionConfig>
  );
}
