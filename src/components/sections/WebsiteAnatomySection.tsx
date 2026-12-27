import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Monitor,
  Smartphone,
} from 'lucide-react';
import type { NavTarget } from '../../data/siteData';
import { ScrollRevealText } from '../ScrollRevealText';
import { GlassButton } from '../ui/GlassButton';

interface WebsiteAnatomySectionProps {
  onNavigate: (to: NavTarget, options?: { service?: string }) => void;
  reducedMotion: boolean;
}

interface StoryBeat {
  id: string;
  label: string;
  copy: string;
  takeaway: string;
}

const STORY_BEATS: StoryBeat[] = [
  {
    id: 'empty-grid',
    label: 'The Empty Grid',
    copy: 'A website that wins starts as an empty grid and one simple question: what does a visitor need to find?',
    takeaway: 'Every project starts from your customer’s questions, not a generic template.',
  },
  {
    id: 'one-job',
    label: 'One Job Per Section',
    copy: 'Your message, your proof, your services, and one clear way to reach you. Then every section gets one job.',
    takeaway: 'Clear structure stops visitors from feeling overwhelmed or leaving early.',
  },
  {
    id: 'three-seconds',
    label: 'Three-Second Clarity',
    copy: 'Words a stranger understands in three seconds, placed exactly where the eye goes next.',
    takeaway: 'Plain language replaces jargon so first-time visitors know you can help.',
  },
  {
    id: 'obvious-move',
    label: 'The Obvious Move',
    copy: 'Each section moves people one step closer to you until getting in touch feels like the obvious move.',
    takeaway: 'Visitors are guided smoothly toward calling, messaging, or booking with you.',
  },
  {
    id: 'fast-and-live',
    label: 'Styled, Fast & Live',
    copy: "Only then does it get its look, fast on every screen and ready to go live. That's how a website turns visitors into clients.",
    takeaway: 'A polished site built to load fast on phones, tablets, laptops, and desktops.',
  },
];

const PROOF_ITEMS = ['Clear process', 'Fast load speed', 'Full ownership'];
const SERVICE_ITEMS = ['Business websites', 'Online stores', 'Web platforms'];

export function WebsiteAnatomySection({
  onNavigate,
  reducedMotion,
}: WebsiteAnatomySectionProps) {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');

  const currentBeat = STORY_BEATS[activeStep];
  const isStructured = activeStep >= 1;
  const hasClarityCopy = activeStep >= 2;
  const hasConversionFlow = activeStep >= 3;
  const isStyledLive = activeStep >= 4;
  const progressPercent = ((activeStep + 1) / STORY_BEATS.length) * 100;
  const isMobilePreview = previewDevice === 'mobile';

  const handlePrev = () => {
    setActiveStep((prev) => (prev + STORY_BEATS.length - 1) % STORY_BEATS.length);
  };

  const handleNext = () => {
    setActiveStep((prev) => (prev + 1) % STORY_BEATS.length);
  };

  const transitionClass = reducedMotion ? '' : 'transition-all duration-300';

  return (
    <section
      aria-labelledby="website-anatomy-heading"
      className="py-20 sm:py-28 bg-[#F4F8FB] text-[#081A33]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Centered Plain-Language Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <ScrollRevealText
            as="h2"
            id="website-anatomy-heading"
            mode="reveal"
            reducedMotion={reducedMotion}
            text="From an empty grid to a website that turns visitors into clients"
            className="font-[Sora] text-[1.85rem] sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.12] text-[#081A33]"
          />
          <p className="mt-4 text-[16px] sm:text-[18px] leading-[1.6] text-[#334155] max-w-2xl mx-auto">
            Select any stage below to see how a blank page becomes a clear, mobile-ready website built to bring in inquiries.
          </p>
        </div>

        {/* Clean Responsive Stage Switcher */}
        <div
          role="tablist"
          aria-label="Website transformation stages"
          className="mb-8 flex items-center justify-start lg:justify-center gap-2 overflow-x-auto no-scrollbar pb-1"
        >
          {STORY_BEATS.map((beat, idx) => {
            const isActive = activeStep === idx;
            return (
              <button
                key={beat.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls="website-anatomy-stage"
                onClick={() => setActiveStep(idx)}
                className={`shrink-0 px-4 py-2.5 rounded-xl text-[13px] sm:text-sm font-medium whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00B8A9] ${transitionClass} ${
                  isActive
                    ? 'bg-[#081A33] text-[#FFFFFF]'
                    : 'bg-[#F4F8FB] text-[#334155] hover:text-[#081A33] hover:bg-[#E5EEF5]'
                }`}
              >
                {beat.label}
              </button>
            );
          })}
        </div>

        {/* Unified Showcase Card */}
        <div
          id="website-anatomy-stage"
          role="tabpanel"
          className="rounded-[28px] bg-white border border-[#D5E2ED] p-5 sm:p-8 lg:p-12 shadow-[0_12px_32px_-16px_rgba(8,26,51,0.08)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Explanation Column (First on Desktop, Clear Summary on Mobile) */}
            <div className="lg:col-span-5 flex flex-col gap-6 order-1">
              <div>
                <h3 className="font-[Sora] text-2xl sm:text-[1.85rem] font-bold leading-[1.18] text-[#081A33]">
                  {currentBeat.label}
                </h3>
                <p className="mt-3.5 text-[16px] sm:text-[17px] leading-[1.6] text-[#334155]">
                  {currentBeat.copy}
                </p>
              </div>

              {/* Plain-English Client Takeaway */}
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#00B8A9] text-white"
                >
                  <Check className="w-3.5 h-3.5" strokeWidth={2.4} />
                </span>
                <p className="text-[14.5px] sm:text-[15px] leading-relaxed font-medium text-[#081A33]">
                  {currentBeat.takeaway}
                </p>
              </div>

              {/* Quiet Progress Track */}
              <div
                aria-hidden="true"
                className="h-1.5 w-full rounded-full bg-[#D5E2ED] overflow-hidden"
              >
                <div
                  className={`h-full bg-[#00B8A9] ${transitionClass}`}
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {/* Previous / Next Controls */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <GlassButton tone="light" size="sm" onClick={handlePrev}>
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Previous</span>
                </GlassButton>
                <GlassButton tone="teal" size="sm" onClick={handleNext}>
                  <span>Next stage</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </GlassButton>
              </div>
            </div>

            {/* Clean Visual Website Preview Column */}
            <div className="lg:col-span-7 order-2">
              {/* Desktop / Mobile Switcher */}
              <div className="mb-4 flex items-center justify-between gap-4">
                <p className="text-[13.5px] sm:text-sm font-medium text-[#334155]">
                  Live preview: {currentBeat.label}
                </p>

                <div
                  role="group"
                  aria-label="Preview screen size"
                  className="inline-flex items-center gap-1 rounded-xl bg-[#E5EEF5] p-1 shrink-0"
                >
                  <button
                    type="button"
                    onClick={() => setPreviewDevice('desktop')}
                    aria-pressed={!isMobilePreview}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12.5px] font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00B8A9] ${transitionClass} ${
                      !isMobilePreview
                        ? 'bg-[#FFFFFF] text-[#081A33] shadow-[0_2px_8px_rgba(8,26,51,0.08)]'
                        : 'text-[#334155] hover:text-[#081A33]'
                    }`}
                  >
                    <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Desktop</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewDevice('mobile')}
                    aria-pressed={isMobilePreview}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12.5px] font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00B8A9] ${transitionClass} ${
                      isMobilePreview
                        ? 'bg-[#FFFFFF] text-[#081A33] shadow-[0_2px_8px_rgba(8,26,51,0.08)]'
                        : 'text-[#334155] hover:text-[#081A33]'
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Mobile</span>
                  </button>
                </div>
              </div>

              {/* Preview Frame */}
              <div className="flex justify-center">
                <div
                  className={`w-full rounded-2xl overflow-hidden shadow-[0_18px_48px_rgba(8,26,51,0.08)] ${transitionClass} ${
                    isMobilePreview ? 'max-w-[330px]' : 'max-w-full'
                  } ${isStyledLive ? 'bg-[#F4F8FB]' : 'bg-[#FFFFFF]'}`}
                >
                  {/* Minimal Preview Header Bar */}
                  <div
                    className={`px-4 sm:px-5 py-3 flex items-center justify-between gap-3 ${transitionClass} ${
                      isStyledLive
                        ? 'bg-[#081A33] text-[#FFFFFF]'
                        : 'bg-[#E8F0F6] text-[#334155]'
                    }`}
                  >
                    <span className="text-[12.5px] font-semibold truncate">
                      {isStyledLive ? 'Your Business' : 'Website layout'}
                    </span>
                    <span
                      className={`text-[12px] font-medium shrink-0 ${
                        isStyledLive ? 'text-[#7FE0D6]' : 'text-[#334155]'
                      }`}
                    >
                      {isMobilePreview ? 'Phone view' : 'Desktop view'}
                    </span>
                  </div>

                  {/* Preview Canvas Body */}
                  <div className="p-4 sm:p-6 min-h-[370px] sm:min-h-[390px] flex flex-col justify-center gap-3.5">
                    {!isStructured ? (
                      /* Empty Grid State */
                      <div className="flex flex-col items-center justify-center text-center py-8 sm:py-10 gap-5">
                        <div className="grid grid-cols-3 gap-2.5 w-full max-w-[260px]" aria-hidden="true">
                          <div className="h-10 rounded-lg bg-[#F4F8FB] col-span-3" />
                          <div className="h-14 rounded-lg bg-[#F4F8FB]" />
                          <div className="h-14 rounded-lg bg-[#F4F8FB]" />
                          <div className="h-14 rounded-lg bg-[#F4F8FB]" />
                          <div className="h-9 rounded-lg bg-[#E5EEF5] col-span-3" />
                        </div>
                        <div className="max-w-sm">
                          <p className="font-[Sora] text-base sm:text-lg font-bold text-[#081A33]">
                            What does a visitor need to find?
                          </p>
                          <p className="mt-1.5 text-[14px] leading-relaxed text-[#334155]">
                            Before choosing colors or fonts, we plan the four blocks every visitor looks for.
                          </p>
                        </div>
                      </div>
                    ) : (
                      /* Structured -> Clarity -> Conversion -> Styled & Live */
                      <>
                        {/* Your Message */}
                        <div
                          className={`rounded-xl p-4 sm:p-5 ${transitionClass} ${
                            isStyledLive
                              ? 'bg-[#081A33] text-[#FFFFFF]'
                              : 'bg-[#F4F8FB] text-[#081A33]'
                          }`}
                        >
                          <p
                            className={`text-[12.5px] font-semibold ${
                              isStyledLive ? 'text-[#7FE0D6]' : 'text-[#00B8A9]'
                            }`}
                          >
                            Your message
                          </p>
                          {hasClarityCopy ? (
                            <p
                              className={`mt-1.5 text-[16px] sm:text-[17px] font-semibold leading-snug ${
                                isStyledLive ? 'text-[#FFFFFF]' : 'text-[#081A33]'
                              }`}
                            >
                              What you do, who you help, and why visitors should trust you
                            </p>
                          ) : (
                            <div className="mt-2.5 space-y-2" aria-hidden="true">
                              <div className="h-3 w-4/5 rounded bg-[#D5E2ED]" />
                              <div className="h-2.5 w-3/5 rounded bg-[#E5EEF5]" />
                            </div>
                          )}
                        </div>

                        {/* Your Proof */}
                        <div className="rounded-xl p-4 bg-[#FFFFFF] shadow-[0_2px_10px_rgba(8,26,51,0.04)]">
                          <p className="text-[12.5px] font-semibold text-[#00B8A9]">
                            Your proof
                          </p>
                          <div
                            className={`mt-2.5 grid gap-2 ${
                              isMobilePreview ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-3'
                            }`}
                          >
                            {PROOF_ITEMS.map((item) => (
                              <div
                                key={item}
                                className="rounded-lg bg-[#F4F8FB] px-3 py-2 text-[13px] font-medium text-[#081A33] flex items-center gap-2"
                              >
                                {hasClarityCopy ? (
                                  <>
                                    <Check
                                      className="w-3.5 h-3.5 text-[#00B8A9] shrink-0"
                                      strokeWidth={2.4}
                                      aria-hidden="true"
                                    />
                                    <span>{item}</span>
                                  </>
                                ) : (
                                  <span className="h-2.5 w-20 rounded bg-[#D5E2ED]" aria-hidden="true" />
                                )}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Your Services */}
                        <div className="rounded-xl p-4 bg-[#FFFFFF] shadow-[0_2px_10px_rgba(8,26,51,0.04)]">
                          <p className="text-[12.5px] font-semibold text-[#00B8A9]">
                            Your services
                          </p>
                          <div
                            className={`mt-2.5 grid gap-2 ${
                              isMobilePreview ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-3'
                            }`}
                          >
                            {SERVICE_ITEMS.map((service) => (
                              <div
                                key={service}
                                className={`rounded-lg px-3 py-2.5 text-[13px] font-medium ${transitionClass} ${
                                  isStyledLive
                                    ? 'bg-[#E5EEF5] text-[#081A33]'
                                    : 'bg-[#F4F8FB] text-[#081A33]'
                                }`}
                              >
                                {hasClarityCopy ? (
                                  <span>{service}</span>
                                ) : (
                                  <span className="block h-2.5 w-20 rounded bg-[#D5E2ED]" aria-hidden="true" />
                                )}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* One Clear Way to Reach You */}
                        <div
                          className={`rounded-xl p-4 sm:p-5 flex ${
                            isMobilePreview
                              ? 'flex-col items-start'
                              : 'flex-col sm:flex-row sm:items-center'
                          } justify-between gap-3 ${transitionClass} ${
                            hasConversionFlow
                              ? 'bg-[#00B8A9] text-[#FFFFFF]'
                              : 'bg-[#F4F8FB] text-[#081A33]'
                          }`}
                        >
                          <div>
                            <p
                              className={`text-[14px] sm:text-[15px] font-semibold ${
                                hasConversionFlow ? 'text-[#FFFFFF]' : 'text-[#081A33]'
                              }`}
                            >
                              {hasClarityCopy
                                ? 'One clear way to reach you'
                                : 'Easy contact'}
                            </p>
                            {hasClarityCopy && (
                              <p
                                className={`mt-0.5 text-[13px] ${
                                  hasConversionFlow ? 'text-[#F4F8FB]' : 'text-[#334155]'
                                }`}
                              >
                                Call, message on WhatsApp, or book a free chat
                              </p>
                            )}
                          </div>

                          <span
                            aria-hidden="true"
                            className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-[13px] font-semibold whitespace-nowrap ${transitionClass} ${
                              hasConversionFlow
                                ? 'bg-[#081A33] text-[#FFFFFF]'
                                : 'bg-[#FFFFFF] text-[#081A33]'
                            }`}
                          >
                            <span>Get in touch</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Bottom Call to Action */}
        <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <p className="text-[15px] sm:text-base text-[#334155]">
            Ready to build a website your customers understand right away?
          </p>
          <GlassButton
            tone="teal"
            onClick={() =>
              onNavigate('#quick-inquiry', { service: 'Website Design & Development' })
            }
          >
            <span>Build yours with BrightPeak</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover/glass:translate-x-0.5"
              aria-hidden="true"
            />
          </GlassButton>
        </div>
      </div>
    </section>
  );
}
