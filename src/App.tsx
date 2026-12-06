import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { PlatformProvider } from './context/PlatformContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { CursorAccent } from './components/CursorAccent';
import { IntroLoader } from './components/IntroLoader';
import { AuthEnrollmentModal } from './components/AuthEnrollmentModal';
import { LegalModal } from './components/LegalModal';
import { HomePage } from './pages/HomePage';
import { CoursesPage } from './pages/CoursesPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { InstructorsPage } from './pages/InstructorsPage';
import { InstructorDetailPage } from './pages/InstructorDetailPage';
import { ExamsPage } from './pages/ExamsPage';
import { ResultsPage } from './pages/ResultsPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 });
    }
  }, [pathname, hash]);
  return null;
}

function AnimatedRoutes({ introPhase }: { introPhase: 'holding' | 'flying' | 'done' }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: introPhase === 'holding' ? 0 : 1, y: introPhase === 'holding' ? 10 : 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="flex-1"
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage introPhase={introPhase} />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/courses/:slug" element={<CourseDetailPage />} />
          <Route path="/instructors" element={<InstructorsPage />} />
          <Route path="/instructors/:slug" element={<InstructorDetailPage />} />
          <Route path="/exams" element={<ExamsPage />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="*" element={<HomePage introPhase={introPhase} />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  );
}

export default function App() {
  const [introPhase, setIntroPhase] = useState<'holding' | 'flying' | 'done'>('holding');

  const handleIntroPhaseChange = useCallback((phase: 'holding' | 'flying' | 'done') => {
    setIntroPhase(phase);
  }, []);

  return (
    <BrowserRouter>
      <PlatformProvider>
        <ScrollToTop />
        <div className="relative flex min-h-screen flex-col bg-[#F8FAFC] text-[#0B1120]">
          <IntroLoader onPhaseChange={handleIntroPhaseChange} />
          <CursorAccent />
          <Navbar introPhase={introPhase} />
          <AnimatedRoutes introPhase={introPhase} />
          <Footer />
          <WhatsAppFloat />
          <AuthEnrollmentModal />
          <LegalModal />
        </div>
      </PlatformProvider>
    </BrowserRouter>
  );
}
