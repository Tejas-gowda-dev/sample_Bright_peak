import { Suspense, lazy, useEffect, useState } from 'react';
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
import { HomePage } from './pages/HomePage';

const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const IndustriesPage = lazy(() =>
  import('./pages/IndustriesPage').then((m) => ({ default: m.IndustriesPage }))
);
const WorkPage = lazy(() =>
  import('./pages/WorkPage').then((m) => ({ default: m.WorkPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const InsightsPage = lazy(() =>
  import('./pages/InsightsPage').then((m) => ({ default: m.InsightsPage }))
);
const BookCallPage = lazy(() =>
  import('./pages/BookCallPage').then((m) => ({ default: m.BookCallPage }))
);
const PrivacyPage = lazy(() =>
  import('./pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage }))
);
const NotFound4047 = lazy(() =>
  import('./components/blocks/NotFound4047').then((m) => ({ default: m.NotFound4047 }))
);
const ContactCtaSection = lazy(() =>
  import('./components/sections/ContactCtaSection').then((m) => ({
    default: m.ContactCtaSection,
  }))
);
const BuildYourNextProjectSection = lazy(() =>
  import('./components/sections/BuildYourNextProjectSection').then((m) => ({
    default: m.BuildYourNextProjectSection,
  }))
);
const CapabilityDrawer = lazy(() =>
  import('./components/CapabilityDrawer').then((m) => ({ default: m.CapabilityDrawer }))
);
const CookieSettingsModal = lazy(() =>
  import('./components/CookieSettingsModal').then((m) => ({
    default: m.CookieSettingsModal,
  }))
);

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

  // Initialize Google Consent Mode v2 and display compact Cookie prompt after first paint
  useEffect(() => {
    const existing = initializeConsentMode();
    if (existing) {
      setCookiePreferences(existing);
      return;
    }

    const timer = window.setTimeout(() => {
      setCookieModalOpen(true);
    }, 1800);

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

        <Suspense fallback={<div className="min-h-[60vh] bg-white" aria-hidden="true" />}>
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

          {/* Conversion Banner Directly Above Footer */}
          {route !== '/404' && route !== '/book-a-call' && (
            <BuildYourNextProjectSection onNavigate={navigate} reducedMotion={reducedMotion} />
          )}
        </Suspense>
      </main>

      {/* Deferred Footer */}
      <Footer
        onNavigate={navigate}
        onScrollTop={scrollToTop}
        onOpenCookieSettings={() => setCookieModalOpen(true)}
        reducedMotion={reducedMotion}
      />

      {/* Lazy Interactive Modals */}
      {selectedPreview && (
        <Suspense fallback={null}>
          <CapabilityDrawer
            preview={selectedPreview}
            onClose={() => setSelectedPreview(null)}
            onNavigate={navigate}
          />
        </Suspense>
      )}

      {cookieModalOpen && (
        <Suspense fallback={null}>
          <CookieSettingsModal
            open={cookieModalOpen}
            hasSavedPreference={Boolean(cookiePreferences)}
            savedPreferences={cookiePreferences}
            onSave={handleSaveCookiePreferences}
            onClose={() => setCookieModalOpen(false)}
            onNavigate={navigate}
          />
        </Suspense>
      )}

      {/* Smooth Back-to-Top Control */}
      <BackToTopButton visible={showBackToTop} onClick={scrollToTop} />

      {/* Compact Floating Call & WhatsApp Bar */}
      <FloatingWhatsApp
        currentRoute={route}
        preselectedService={preselectedService}
        reducedMotion={reducedMotion}
      />
    </div>
  );
}
