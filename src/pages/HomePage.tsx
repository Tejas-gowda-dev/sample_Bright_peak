import { Suspense, lazy } from 'react';
import type { CapabilityPreview, NavTarget } from '../data/siteData';
import type { NavigateOptions } from '../hooks/useRouter';
import { ScrollVideoSection } from '../components/sections/ScrollVideoSection';

const ProcessSection = lazy(() =>
  import('../components/sections/ProcessSection').then((m) => ({ default: m.ProcessSection }))
);
const ServicesSection = lazy(() =>
  import('../components/sections/ServicesSection').then((m) => ({
    default: m.ServicesSection,
  }))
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

export function HomePage({
  onNavigate,
  preselectedIndustry,
  reducedMotion,
}: HomePageProps) {
  return (
    <>
      {/* Continuous Scroll-Controlled 3D Video Sequence with Scene-by-Scene Titles */}
      <ScrollVideoSection reducedMotion={reducedMotion} />

      <Suspense fallback={<div className="min-h-screen bg-white" aria-hidden="true" />}>
        {/* "How We Work" Scroll-Linked 4-Stage Visual Progression */}
        <ProcessSection onNavigate={onNavigate} reducedMotion={reducedMotion} />

        {/* "Core Services" 4-Card Interactive Showcase */}
        <ServicesSection onNavigate={onNavigate} reducedMotion={reducedMotion} />

        {/* "Industries We Serve" */}
        <IndustriesSection
          initialIndustry={preselectedIndustry}
          onNavigate={onNavigate}
          reducedMotion={reducedMotion}
        />

        {/* "About & Trust" */}
        <AboutSection onNavigate={onNavigate} reducedMotion={reducedMotion} />

        {/* "Top 5 FAQs" */}
        <FaqSection reducedMotion={reducedMotion} />
      </Suspense>
    </>
  );
}
