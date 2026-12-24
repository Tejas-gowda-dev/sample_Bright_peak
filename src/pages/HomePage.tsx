import { Suspense, lazy } from 'react';
import type { CapabilityPreview, NavTarget } from '../data/siteData';
import type { NavigateOptions } from '../hooks/useRouter';
import { ImageHeroSection } from '../components/sections/ImageHeroSection';
import { TrustStripSection } from '../components/sections/TrustStripSection';

const ServicesSection = lazy(() =>
  import('../components/sections/ServicesSection').then((m) => ({
    default: m.ServicesSection,
  }))
);
const ProcessSection = lazy(() =>
  import('../components/sections/ProcessSection').then((m) => ({ default: m.ProcessSection }))
);
const IndustriesSection = lazy(() =>
  import('../components/sections/IndustriesSection').then((m) => ({
    default: m.IndustriesSection,
  }))
);
const AboutSection = lazy(() =>
  import('../components/sections/AboutSection').then((m) => ({ default: m.AboutSection }))
);
const FaqSection = lazy(() =>
  import('../components/sections/FaqSection').then((m) => ({ default: m.FaqSection }))
);

interface HomePageProps {
  onNavigate: (to: NavTarget, options?: NavigateOptions) => void;
  onSelectPreview: (preview: CapabilityPreview) => void;
  preselectedIndustry: string;
  reducedMotion: boolean;
}

export function HomePage({ onNavigate, reducedMotion }: HomePageProps) {
  return (
    <>
      {/* 2. Hero Section */}
      <ImageHeroSection onNavigate={onNavigate} />

      {/* 3. Trust Strip (4 quick credibility pillars) */}
      <TrustStripSection />

      <Suspense fallback={<div className="min-h-screen bg-[#FFFFFF]" aria-hidden="true" />}>
        {/* 4. Core Services (4 main offers) */}
        <ServicesSection onNavigate={onNavigate} reducedMotion={reducedMotion} />

        {/* 5. 5-Step Web Development Process */}
        <ProcessSection onNavigate={onNavigate} reducedMotion={reducedMotion} />

        {/* 6. Industries We Serve (All 14 verticals) */}
        <IndustriesSection onNavigate={onNavigate} reducedMotion={reducedMotion} />

        {/* 7. About Brightpeak */}
        <AboutSection onNavigate={onNavigate} reducedMotion={reducedMotion} />

        {/* 8. Top 5 FAQs */}
        <FaqSection reducedMotion={reducedMotion} />
      </Suspense>
    </>
  );
}
