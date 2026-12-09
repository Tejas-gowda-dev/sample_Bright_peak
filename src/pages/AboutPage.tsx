import {
  BarChart3,
  Box,
  MonitorSmartphone,
  Network,
  ShieldCheck,
  SlidersHorizontal,
  Target,
  Workflow,
} from 'lucide-react';
import { DIFFERENTIATORS, TECH_GROUPS, type NavTarget } from '../data/siteData';
import { AnimatedIcon3D } from '../components/AnimatedIcon3D';
import { Hero40 } from '../components/blocks/Hero40';

interface AboutPageProps {
  onNavigate: (to: NavTarget) => void;
  reducedMotion: boolean;
}

const PRINCIPLE_ICONS = [Target, SlidersHorizontal, Network, ShieldCheck];
const STACK_ICONS = [MonitorSmartphone, Box, BarChart3, Workflow];

export function AboutPage({ onNavigate, reducedMotion }: AboutPageProps) {
  return (
    <div className="pt-[88px] bg-white text-[#011E25]">
      <Hero40
        id="about-hero"
        headingLevel="h1"
        eyebrow="About BrightPeak · Strategy. Systems. Growth."
        heading="Connected websites, systems, and strategy built to move businesses forward."
        description="Businesses rarely stall because of a single missing page—they stall because websites, branding, demand channels, and internal tools are disconnected. Explore our four-stage craft across every engagement."
        primaryCtaLabel="Book a Free Exploration Call"
        secondaryCtaLabel="Explore Our Services"
        secondaryCtaRoute="/services"
        onNavigate={onNavigate}
        reducedMotion={reducedMotion}
      />

      <section className="py-20 sm:py-24 bg-white border-b border-[#DCE8E4]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium text-[#02998D] mb-3">Operating Principles</p>
            <h2 className="font-[Sora] text-3xl font-semibold tracking-tight">
              Standards we hold across every build.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {DIFFERENTIATORS.map((item, idx) => {
              const IconComp = PRINCIPLE_ICONS[idx % PRINCIPLE_ICONS.length];
              return (
                <div
                  key={item.index}
                  className="group rounded-2xl bg-white border border-[#DCE8E4] hover:border-[#02998D] p-7 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <AnimatedIcon3D
                      icon={IconComp}
                      theme="light"
                      size="md"
                      floatDelay={idx * 0.5}
                      reducedMotion={reducedMotion}
                    />
                    <span className="font-[Sora] text-xs font-semibold tabular-nums text-[#02998D]">
                      {item.index}
                    </span>
                  </div>
                  <h3 className="mt-5 font-[Sora] text-xl font-semibold text-[#011E25]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#607471]">{item.detail}</p>
                  <p className="mt-5 pt-4 border-t border-[#DCE8E4] text-xs font-medium text-[#011E25]">
                    {item.standard}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium text-[#02998D] mb-3">Core Engineering Stack</p>
            <h2 className="font-[Sora] text-3xl font-semibold tracking-tight">
              Open foundations built for long-term ownership.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TECH_GROUPS.map((group, idx) => {
              const StackIcon = STACK_ICONS[idx % STACK_ICONS.length];
              return (
                <div
                  key={group.category}
                  className="group rounded-2xl bg-white border border-[#DCE8E4] hover:border-[#02998D] p-6 transition-colors"
                >
                  <AnimatedIcon3D
                    icon={StackIcon}
                    theme="light"
                    size="sm"
                    floatDelay={idx * 0.45}
                    reducedMotion={reducedMotion}
                  />
                  <h3 className="mt-5 font-[Sora] text-sm font-semibold text-[#011E25]">
                    {group.category}
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#607471]">
                    {group.technologies.map((t) => (
                      <li key={t.name}>· {t.name}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
