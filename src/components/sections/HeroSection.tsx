import type { NavTarget } from '../../data/siteData';
import { Hero34 } from '../blocks/Hero34';

interface HeroSectionProps {
  onNavigate: (to: NavTarget, options?: { service?: string }) => void;
  reducedMotion: boolean;
}

export function HeroSection({ onNavigate, reducedMotion }: HeroSectionProps) {
  return <Hero34 onNavigate={onNavigate} reducedMotion={reducedMotion} />;
}
