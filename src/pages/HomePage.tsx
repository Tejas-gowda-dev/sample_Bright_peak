import type { CapabilityPreview, NavTarget } from '../data/siteData';
import type { NavigateOptions } from '../hooks/useRouter';
import { ScrollVideoSection } from '../components/sections/ScrollVideoSection';
import { ProcessSection } from '../components/sections/ProcessSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { IndustriesSection } from '../components/sections/IndustriesSection';
import { AboutSection } from '../components/sections/AboutSection';
import { FaqSection } from '../components/sections/FaqSection';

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
      <ScrollVideoSection onNavigate={onNavigate} reducedMotion={reducedMotion} />

      {/* "How We Work" Scroll-Linked 4-Stage Visual Progression */}
      <ProcessSection onNavigate={onNavigate} reducedMotion={reducedMotion} />

      {/* "Core Services" 4-Card Interactive Showcase (One-Button Reveal) */}
      <ServicesSection onNavigate={onNavigate} reducedMotion={reducedMotion} />

      {/* "Industries We Serve" (8 Core Industries -> Links to /industries Page) */}
      <IndustriesSection
        initialIndustry={preselectedIndustry}
        onNavigate={onNavigate}
        reducedMotion={reducedMotion}
      />

      {/* "About & Trust" ("One Partner for Your Entire Digital Presence" + Credibility Block) */}
      <AboutSection onNavigate={onNavigate} reducedMotion={reducedMotion} />

      {/* "Top 5 FAQs" (Liquid-Glass Spillway Accordion) */}
      <FaqSection reducedMotion={reducedMotion} />
    </>
  );
}
