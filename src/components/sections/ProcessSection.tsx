import type { NavTarget } from '../../data/siteData';
import { Hero40 } from '../blocks/Hero40';

interface ProcessSectionProps {
  onNavigate: (to: NavTarget, options?: { service?: string }) => void;
  reducedMotion: boolean;
}

export function ProcessSection({ onNavigate, reducedMotion }: ProcessSectionProps) {
  return (
    <Hero40
      id="our-process"
      headingLevel="h2"
      eyebrow="05. How We Work · 4 Work Stages"
      heading="Understand. Identify. Build. Improve."
      description="Instead of pushing fixed packages, we listen to where your business is today, find what is slowing down inquiries, build the right website and marketing plan, and keep improving it with real results."
      primaryCtaLabel="Book a Free Exploration Call"
      secondaryCtaLabel="Explore All Services"
      secondaryCtaRoute="/services"
      onNavigate={onNavigate}
      reducedMotion={reducedMotion}
    />
  );
}
