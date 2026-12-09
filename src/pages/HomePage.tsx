import type { CapabilityPreview, NavTarget } from '../data/siteData';
import { HeroSection } from '../components/sections/HeroSection';
import { AboutSection } from '../components/sections/AboutSection';
import { WebsiteAnatomySection } from '../components/sections/WebsiteAnatomySection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { WhyChooseUsSection } from '../components/sections/WhyChooseUsSection';
import { SelectedProjectsSection } from '../components/sections/SelectedProjectsSection';
import { ProcessSection } from '../components/sections/ProcessSection';
import { TechStackSection } from '../components/sections/TechStackSection';
import { IndustriesSection } from '../components/sections/IndustriesSection';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';
import { FaqSection } from '../components/sections/FaqSection';
import { BuildYourNextProjectSection } from '../components/sections/BuildYourNextProjectSection';
import { LetsTalkRevealSection } from '../components/sections/LetsTalkRevealSection';

interface HomePageProps {
  onNavigate: (to: NavTarget, options?: { service?: string; industry?: string; hash?: string }) => void;
  onSelectPreview: (preview: CapabilityPreview) => void;
  preselectedIndustry: string;
  reducedMotion: boolean;
}

export function HomePage({
  onNavigate,
  onSelectPreview,
  preselectedIndustry,
  reducedMotion,
}: HomePageProps) {
  return (
    <>
      {/* 02 – Immersive 3D Hero */}
      <HeroSection onNavigate={onNavigate} reducedMotion={reducedMotion} />

      {/* 03 – About BrightPeak */}
      <AboutSection onNavigate={onNavigate} reducedMotion={reducedMotion} />

      {/* 03B – How a Website Wins (Empty Grid to Live Site Interactive Narrative) */}
      <WebsiteAnatomySection onNavigate={onNavigate} reducedMotion={reducedMotion} />

      {/* 04 – Services */}
      <ServicesSection onNavigate={onNavigate} reducedMotion={reducedMotion} />

      {/* 05 – Why Choose Us */}
      <WhyChooseUsSection reducedMotion={reducedMotion} />

      {/* 06 – Selected Projects (Capability Previews) */}
      <SelectedProjectsSection
        onSelectPreview={onSelectPreview}
        onNavigate={onNavigate}
        reducedMotion={reducedMotion}
      />

      {/* 07 – Our Process (Hero 40 Split 4-Stage Photo Accordion) */}
      <ProcessSection onNavigate={onNavigate} reducedMotion={reducedMotion} />

      {/* 08 – Technology Stack */}
      <TechStackSection reducedMotion={reducedMotion} />

      {/* 09 – Industries We Serve */}
      <IndustriesSection
        initialIndustry={preselectedIndustry}
        onNavigate={onNavigate}
        reducedMotion={reducedMotion}
      />

      {/* 10 – Testimonials (Open-Slot Verified Endorsements) */}
      <TestimonialsSection onNavigate={onNavigate} reducedMotion={reducedMotion} />

      {/* 11 – FAQ */}
      <FaqSection reducedMotion={reducedMotion} />

      {/* 11B – Build Your Next Project With Us (Frosted Glass Showcase CTA) */}
      <BuildYourNextProjectSection onNavigate={onNavigate} reducedMotion={reducedMotion} />

      {/* 11C – Scroll-Scrubbed "Let's talk about your project." Curtain Reveal */}
      <LetsTalkRevealSection reducedMotion={reducedMotion} />
    </>
  );
}
