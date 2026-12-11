import { useEffect, useState } from 'react';
import type { CapabilityPreview } from './data/siteData';
import { useRouter } from './hooks/useRouter';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useLenis } from './hooks/useLenis';
import { useScrollProgress } from './hooks/useScrollProgress';
import {
  initializeConsentMode,
  saveCookiePreferences,
  type CookiePreferences,
} from './utils/cookieConsent';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BackToTopButton } from './components/BackToTopButton';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { CapabilityDrawer } from './components/CapabilityDrawer';
import { CookieSettingsModal } from './components/CookieSettingsModal';
import { ContactCtaSection } from './components/sections/ContactCtaSection';
import { BuildYourNextProjectSection } from './components/sections/BuildYourNextProjectSection';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { WorkPage } from './pages/WorkPage';
import { AboutPage } from './pages/AboutPage';
import { InsightsPage } from './pages/InsightsPage';
import { BookCallPage } from './pages/BookCallPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { NotFound4047 } from './components/blocks/NotFound4047';

export default function App() {
  const {
    route,
    attemptedPath,
    preselectedService,
    inquiryFocusNonce,
    preselectedIndustry,
    navigate,
  } = useRouter();
  const reducedMotion = useReducedMotion();
  const { scrollToTop } = useLenis(reducedMotion, route);
  const { progress, scrolled, showBackToTop } = useScrollProgress();
  const [selectedPreview, setSelectedPreview] = useState<CapabilityPreview | null>(null);
  const [cookiePreferences, setCookiePreferences] = useState<CookiePreferences | null>(null);
  const [cookieModalOpen, setCookieModalOpen] = useState<boolean>(false);

  // Initialize Google Consent Mode v2 and display Cookie Settings on first visit
  useEffect(() => {
    const existing = initializeConsentMode();
    if (existing) {
      setCookiePreferences(existing);
      return;
    }

    const timer = window.setTimeout(() => {
      setCookieModalOpen(true);
    }, 900);

    return () => window.clearTimeout(timer);
  }, []);

  const handleSaveCookiePreferences = (choices: { analytics: boolean; marketing: boolean }) => {
    const saved = saveCookiePreferences(choices);
    setCookiePreferences(saved);
    setCookieModalOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#011E25]">
      {/* Accessible Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-md focus:bg-[#02998D] focus:text-white focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      {/* Persistent Floating Navigation */}
      <Navbar
        currentRoute={route}
        onNavigate={navigate}
        scrolled={scrolled}
        progress={progress}
        reducedMotion={reducedMotion}
      />

      {/* Active Route View */}
      <main id="main-content" className="flex-1">
        {route === '/' && (
          <HomePage
            onNavigate={navigate}
            onSelectPreview={setSelectedPreview}
            preselectedIndustry={preselectedIndustry}
            reducedMotion={reducedMotion}
          />
        )}

        {route === '/services' && (
          <ServicesPage
            initialService={preselectedService}
            onNavigate={navigate}
            reducedMotion={reducedMotion}
          />
        )}

        {route === '/industries' && (
          <IndustriesPage
            initialIndustry={preselectedIndustry}
            onNavigate={navigate}
            reducedMotion={reducedMotion}
          />
        )}

        {route === '/work' && (
          <WorkPage
            onSelectPreview={setSelectedPreview}
            onNavigate={navigate}
            reducedMotion={reducedMotion}
          />
        )}

        {route === '/about' && (
          <AboutPage onNavigate={navigate} reducedMotion={reducedMotion} />
        )}

        {route === '/insights' && (
          <InsightsPage onNavigate={navigate} reducedMotion={reducedMotion} />
        )}

        {route === '/book-a-call' && (
          <BookCallPage
            initialService={preselectedService}
            onNavigate={navigate}
            reducedMotion={reducedMotion}
          />
        )}

        {route === '/privacy' && (
          <PrivacyPage
            cookiePreferences={cookiePreferences}
            onOpenCookieSettings={() => setCookieModalOpen(true)}
            onNavigate={navigate}
            reducedMotion={reducedMotion}
          />
        )}

        {route === '/404' && (
          <NotFound4047
            attemptedPath={attemptedPath}
            onNavigate={navigate}
            reducedMotion={reducedMotion}
          />
        )}

        {/* Persistent 3-Step WhatsApp Inquiry Quiz */}
        {route !== '/404' && route !== '/book-a-call' && (
          <ContactCtaSection
            initialService={preselectedService}
            preselectNonce={inquiryFocusNonce}
            currentRoute={route}
            reducedMotion={reducedMotion}
          />
        )}

        {/* Conversion Banner ("Ready to Turn Your Website Into Your Best Salesperson?") Directly Above Footer */}
        {route !== '/404' && route !== '/book-a-call' && (
          <BuildYourNextProjectSection onNavigate={navigate} reducedMotion={reducedMotion} />
        )}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={navigate}
        onScrollTop={scrollToTop}
        onOpenCookieSettings={() => setCookieModalOpen(true)}
        reducedMotion={reducedMotion}
      />

      {/* Interactive Capability Architecture Slide-Over */}
      <CapabilityDrawer
        preview={selectedPreview}
        onClose={() => setSelectedPreview(null)}
        onNavigate={navigate}
      />

      {/* Privacy & Cookie Consent Manager */}
      <CookieSettingsModal
        open={cookieModalOpen}
        hasSavedPreference={Boolean(cookiePreferences)}
        savedPreferences={cookiePreferences}
        onSave={handleSaveCookiePreferences}
        onClose={() => setCookieModalOpen(false)}
        onNavigate={navigate}
      />

      {/* Smooth Back-to-Top Control */}
      <BackToTopButton visible={showBackToTop} onClick={scrollToTop} />

      {/* Compact Floating 3-Step WhatsApp Quiz Trigger */}
      <FloatingWhatsApp
        currentRoute={route}
        preselectedService={preselectedService}
        reducedMotion={reducedMotion}
      />
    </div>
  );
}
