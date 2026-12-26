import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ProtectedRoute from './components/ProtectedRoute';

// Hooks
import { useReadMode } from './hooks/useReadMode';
import useSettings from './hooks/useSettings';
import useAuth from './hooks/useAuth';

// Components
import Navbar from './components/Navbar';
import AppNavbar from './components/AppNavbar';
import Footer from './components/Footer';
import SettingsModal from './components/SettingsModal';

// Pages
import ServicesPage from './pages/ServicesPage';
import AuthPage from './pages/AuthPage';
import OnboardingPage from './pages/OnboardingPage';
import ContactPage from './pages/ContactPage';
import SeniorHub from './pages/SeniorHub';
import VolunteerHub from './pages/VolunteerHub';
import MedicinePage from './pages/MedicinePage';
import EventsPage from './pages/EventsPage';
import EmergencyContactsPage from './pages/EmergencyContactsPage';
import DashboardPage from './pages/DashboardPage';
import HappyHeartsPage from './pages/HappyHeartsPage';
import ProfilePage from './pages/ProfilePage';
import VolunteerSessionsPage from './pages/VolunteerSessionsPage';
import VolunteerLeaderboardPage from './pages/VolunteerLeaderboardPage';

export default function App() {
  const location = useLocation();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [config, setConfig] = useSettings();
  const { user, loading: authLoading } = useAuth();

  // Hook handles TTS functionality when Read Mode is active
  useReadMode(config.readMode);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const baseSize = config.textSize === 'normal' ? 16 : config.textSize === 'large' ? 20 : 24;

  // We only show Navbar/Footer on public/marketing pages
  const isPublicRoute = location.pathname === '/' || location.pathname === '/contact-us';

  return (
    <div
      className={`min-h-screen flex flex-col transition-all duration-300 ${config.highContrast ? 'high-contrast bg-[#000] text-[#ffeb3b] font-inter' : 'bg-[var(--color-primary-white)] text-[var(--color-primary-black)] font-inter'}`}
      style={{ '--base-size': `${baseSize}px` }}
    >
      {/* Same common AppNavbar on every page once signed in, Home included.
          Signed out, public pages keep the public Navbar. While the session
          restores, render neither so the tabs never flash/swap. */}
      {isPublicRoute && !authLoading && (user
        ? <AppNavbar />
        : <Navbar openSettings={() => setIsSettingsOpen(true)} />)}

      <main className={`flex-grow relative ${isPublicRoute ? 'pt-28 md:pt-32' : ''}`}>
        {!config.highContrast && (
          <div className="fixed inset-0 pointer-events-none z-[-1] opacity-40 bg-[radial-gradient(circle_at_top_right,_var(--color-accent-orange)_0%,_transparent_25%),_radial-gradient(circle_at_bottom_left,_var(--color-primary-black)_0%,_transparent_30%)] mix-blend-multiply opacity-10"></div>
        )}

        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<ServicesPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/onboarding" element={<ProtectedRoute><OnboardingPage /></ProtectedRoute>} />
            <Route path="/contact-us" element={<ContactPage />} />
            <Route path="/senior-hub" element={<ProtectedRoute><SeniorHub /></ProtectedRoute>} />
            <Route path="/medicine" element={<ProtectedRoute><MedicinePage /></ProtectedRoute>} /><Route path="/events" element={<ProtectedRoute><EventsPage /></ProtectedRoute>} /><Route path="/emergency-contacts" element={<ProtectedRoute><EmergencyContactsPage /></ProtectedRoute>} /><Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} /><Route path="/happy-hearts" element={<ProtectedRoute><HappyHeartsPage /></ProtectedRoute>} /><Route path="/happy-hours" element={<ProtectedRoute><HappyHeartsPage /></ProtectedRoute>} /><Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} /><Route path="/volunteer-hub" element={<ProtectedRoute><VolunteerHub /></ProtectedRoute>} /><Route path="/volunteer-sessions" element={<ProtectedRoute><VolunteerSessionsPage /></ProtectedRoute>} /><Route path="/volunteer-leaderboard" element={<ProtectedRoute><VolunteerLeaderboardPage /></ProtectedRoute>} />
          </Routes>
        </AnimatePresence>
      </main>

      {isPublicRoute && <Footer />}

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        config={config}
        setConfig={setConfig}
      />
    </div>
  );
}
