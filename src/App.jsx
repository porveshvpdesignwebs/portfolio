import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import AmbientBackground from './components/AmbientBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Interests from './components/Interests';
import Achievements from './components/Achievements';
import Goal from './components/Goal';
import DiscordSection from './components/DiscordSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Toast from './components/Toast';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [toast, setToast] = useState({ open: false, title: '', description: '' });
  const timerRef = useRef(null);

  const showToast = useCallback((title, description = '') => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setToast({ open: true, title, description });
    timerRef.current = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, open: false }));
    }, 3200);
  }, []);

  const closeToast = useCallback(() => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setToast((prev) => ({ ...prev, open: false }));
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip">
        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-bordo focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-cream"
        >
          Skip to main content
        </a>

        <AmbientBackground />
        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main>
          <Hero />
          <About />
          <Interests />
          <Achievements />
          <Goal />
          <DiscordSection onCopySuccess={showToast} />
          <Contact onCopySuccess={showToast} />
        </main>

        <Footer />

        <Toast
          open={toast.open}
          title={toast.title}
          description={toast.description}
          onClose={closeToast}
        />
      </div>
    </MotionConfig>
  );
}
