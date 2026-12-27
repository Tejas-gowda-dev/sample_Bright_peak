import { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  RotateCcw,
} from 'lucide-react';
import { isServiceRoute, SERVICES, type RoutePath } from '../data/siteData';
import {
  buildQuizWhatsAppHref,
  formatFullPhone,
  normalizePhoneDigits,
  openExternalLinkSafely,
  validateWhatsAppPhone,
} from '../utils/contact';
import { GlassButton } from './ui/GlassButton';
import { cn } from '../lib/utils';

type QuizStep = 1 | 2 | 3 | 'done';

export interface QuickWhatsAppQuizProps {
  variant?: 'inline' | 'compact';
  surface?: 'default' | 'glass';
  preselectedService?: string;
  preselectNonce?: number;
  currentRoute?: RoutePath;
  reducedMotion?: boolean;
  onComplete?: () => void;
}

interface NeedOption {
  id: string;
  label: string;
  hint: string;
}

interface TimelineOption {
  id: string;
  label: string;
  hint: string;
}

const TIMELINE_OPTIONS: TimelineOption[] = [
  {
    id: 'start-immediately',
    label: 'Start Immediately',
    hint: 'Ready to get moving right away',
  },
  {
    id: 'this-month',
    label: 'This Month',
    hint: 'Planning to kick off within a few weeks',
  },
  {
    id: 'just-exploring',
    label: 'Just Exploring',
    hint: 'Checking options, scope, and timelines',
  },
];

const COUNTRY_CODES = [
  { value: '+91', label: '+91 (IN)' },
  { value: '+1', label: '+1 (US/CA)' },
  { value: '+44', label: '+44 (UK)' },
  { value: '+971', label: '+971 (UAE)' },
  { value: '+61', label: '+61 (AU)' },
  { value: '+65', label: '+65 (SG)' },
  { value: '+49', label: '+49 (DE)' },
  { value: 'other', label: 'Other' },
];

const SERVICE_SHORT_HINTS: Record<string, string> = {
  'web-design-development': 'Fast, custom websites engineered to convert',
  'website-redesign': 'Modernize a slow or outdated website safely',
  'ecommerce-solutions': 'Online stores with seamless UPI & card checkout',
  'website-maintenance': 'Updates, backups, security & ongoing edits',
  seo: 'Google rankings & Local Map Pack visibility',
  'google-meta-ads': 'ROI-tracked Google Search & Meta ad campaigns',
  'domain-hosting-support': 'Domains, SSL hosting, email & tech support',
  'whatsapp-lead-routing': 'Instant WhatsApp & smart form lead routing',
};

function getPageLabel(route?: RoutePath): string {
  if (route && isServiceRoute(route)) return 'Services';
  switch (route) {
    case '/industries':
      return 'Industries';
    case '/about':
      return 'About';
    case '/work':
      return 'Capability Previews';
    case '/privacy':
      return 'Privacy';
    case '/terms':
      return 'Terms';
    default:
      return 'Home';
  }
}

export function WhatsAppGlyph({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.05c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.14-.97-.32-1.67-.62-2.94-1.27-4.86-4.23-5.01-4.43-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.45.27-.29.59-.37.79-.37.2 0 .39.01.56.01.18.01.42-.07.66.5.24.59.83 2.04.9 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.14 1.01 2.09 1.33 2.39 1.48.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.02.97.3.15.49.22.56.34.08.13.08.73-.16 1.41z" />
    </svg>
  );
}

export function QuickWhatsAppQuiz({
  variant = 'inline',
  surface = 'default',
  preselectedService,
  preselectNonce = 0,
  currentRoute,
  reducedMotion = false,
  onComplete,
}: QuickWhatsAppQuizProps) {
  const inputId = useId();
  const isCompact = variant === 'compact';
  const isGlass = surface === 'glass';

  const needOptions: NeedOption[] = useMemo(
    () => [
      ...SERVICES.map((svc) => ({
        id: svc.id,
        label: svc.title,
        hint: SERVICE_SHORT_HINTS[svc.id] ?? svc.engagementFormat,
      })),
      {
        id: 'not-sure',
        label: 'Multiple / Not Sure Yet',
        hint: 'Help me choose the right mix for my business',
      },
    ],
    []
  );

  const [step, setStep] = useState<QuizStep>(1);
  const [need, setNeed] = useState<string>('');
  const [timeline, setTimeline] = useState<string>('');
  const [countryCode, setCountryCode] = useState<string>('+91');
  const [whatsappNumber, setWhatsappNumber] = useState<string>('');
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submittedHref, setSubmittedHref] = useState<string>('');
  const [referenceId, setReferenceId] = useState<string>('');
  const phoneInputRef = useRef<HTMLInputElement | null>(null);
  const advanceTimerRef = useRef<number | null>(null);

  // Sync when a user clicks a service-specific CTA (e.g. "Book a call" on SEO)
  useEffect(() => {
    if (!preselectedService || preselectNonce === 0) return;
    const matched = needOptions.find(
      (opt) =>
        opt.id === preselectedService ||
        opt.label.toLowerCase() === preselectedService.toLowerCase()
    );
    if (matched) {
      setNeed(matched.label);
      setStep(2);
      setPhoneError(null);
    }
  }, [preselectedService, preselectNonce, needOptions]);

  // Focus WhatsApp input cleanly when reaching Step 3
  useEffect(() => {
    if (step !== 3) return;
    const focusTimer = window.setTimeout(() => {
      phoneInputRef.current?.focus({ preventScroll: true });
    }, reducedMotion ? 0 : 120);
    return () => window.clearTimeout(focusTimer);
  }, [step, reducedMotion]);

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current) {
        window.clearTimeout(advanceTimerRef.current);
      }
    };
  }, []);

  const progressRatio =
    step === 1 ? 0.34 : step === 2 ? 0.68 : step === 3 ? 0.92 : 1;

  const progressLabel =
    step === 1
      ? 'Step 1 of 3'
      : step === 2
        ? 'Step 2 of 3'
        : step === 3
          ? 'Step 3 of 3'
          : 'Completed';

  const progressCue =
    step === 1
      ? 'Takes 20 seconds'
      : step === 2
        ? 'One step left'
        : step === 3
          ? 'Almost done!'
          : 'Sent to WhatsApp';

  const handleSelectNeed = (label: string) => {
    setNeed(label);
    setPhoneError(null);
    if (advanceTimerRef.current) window.clearTimeout(advanceTimerRef.current);
    advanceTimerRef.current = window.setTimeout(
      () => setStep(2),
      reducedMotion ? 0 : 110
    );
  };

  const handleSelectTimeline = (label: string) => {
    setTimeline(label);
    setPhoneError(null);
    if (advanceTimerRef.current) window.clearTimeout(advanceTimerRef.current);
    advanceTimerRef.current = window.setTimeout(
      () => setStep(3),
      reducedMotion ? 0 : 110
    );
  };

  const handleSubmitWhatsApp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const err = validateWhatsAppPhone(whatsappNumber);
    if (err) {
      setPhoneError(err);
      phoneInputRef.current?.focus();
      return;
    }

    const chosenNeed = need || SERVICES[0].title;
    const chosenTimeline = timeline || TIMELINE_OPTIONS[0].label;
    const pageLabel = getPageLabel(currentRoute);
    const waHref = buildQuizWhatsAppHref({
      need: chosenNeed,
      timeline: chosenTimeline,
      countryCode,
      whatsappNumber,
      pageLabel,
    });

    setPhoneError(null);
    setSubmitError(null);
    setSubmittedHref(waHref);
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'quick-whatsapp',
          service: chosenNeed,
          timeline: chosenTimeline,
          whatsappNumber: formatFullPhone(countryCode, whatsappNumber),
          pagePath: currentRoute ?? '/',
        }),
      });
      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        referenceId?: string;
      } | null;

      if (!response.ok || !data?.ok) {
        setSubmitError(
          data?.error || 'Could not save your inquiry right now. You can still message us directly on WhatsApp.'
        );
        return;
      }

      setReferenceId(data.referenceId || '');
      setStep('done');
      openExternalLinkSafely(waHref);
      onComplete?.();
    } catch {
      setSubmitError(
        'Network error while saving your inquiry. Please try again or continue directly on WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setNeed('');
    setTimeline('');
    setWhatsappNumber('');
    setPhoneError(null);
    setSubmitError(null);
    setReferenceId('');
    setSubmittedHref('');
  };

  return (
    <div className={cn('w-full', isCompact ? 'space-y-4' : 'space-y-6')}>
      {/* Progress Header & Smooth Bar */}
      <div>
        <div className="flex items-center justify-between gap-3 text-xs">
          <span className="font-semibold text-[#081A33] tabular-nums">
            {progressLabel}
          </span>
          <span className="text-[#00B8A9] font-medium">{progressCue}</span>
        </div>

        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progressRatio * 100)}
          aria-label="Inquiry quiz progress"
          className={cn(
            'mt-2.5 h-2 w-full rounded-lg overflow-hidden',
            isGlass
              ? 'bg-white/40 border border-white/75 shadow-[inset_0_1px_2px_rgba(8,26,51,0.08)]'
              : 'h-1.5 bg-[#E5EEF5]'
          )}
        >
          <div
            className={cn(
              'h-full w-full origin-left rounded-lg bg-[#00B8A9] will-change-transform',
              isGlass && 'shadow-[0_0_14px_rgba(0,184,169,0.45)]',
              !reducedMotion && 'transition-transform duration-300 ease-peak'
            )}
            style={{ transform: `scaleX(${progressRatio})` }}
          />
        </div>
      </div>

      {/* STEP 1: WHAT DO YOU NEED? */}
      {step === 1 && (
        <div
          key="step-1"
          className={cn(
            !reducedMotion && 'animate-[fadeIn_180ms_cubic-bezier(0.16,1,0.3,1)]'
          )}
        >
          <h3
            className={cn(
              'font-[Sora] font-bold text-[#081A33]',
              isCompact ? 'text-lg leading-snug' : 'text-2xl sm:text-[1.65rem] leading-tight'
            )}
          >
            What do you need?
          </h3>
          <p className="mt-1.5 text-sm text-[#334155]">
            Tap one option to get started.
          </p>

          <div
            className={cn(
              'mt-5 grid gap-2.5',
              isCompact ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
            )}
          >
            {needOptions.map((option) => {
              const selected = need === option.label;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleSelectNeed(option.label)}
                  className={cn(
                    'group w-full min-h-[52px] rounded-2xl border text-left transition-all duration-200 cursor-pointer flex items-center justify-between gap-3',
                    isCompact ? 'px-3.5 py-2.5' : 'px-4 py-3.5',
                    isGlass
                      ? selected
                        ? 'border-[#00B8A9] bg-white/78 backdrop-blur-xl text-[#081A33] shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.98),0_10px_24px_-8px_rgba(0,184,169,0.28)]'
                        : 'border-white/75 bg-white/42 hover:bg-white/68 hover:border-white backdrop-blur-xl text-[#081A33] shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.92),0_6px_18px_-8px_rgba(8,26,51,0.14)] hover:-translate-y-0.5'
                      : selected
                        ? 'border-[#00B8A9] bg-[#F4F8FB] text-[#081A33]'
                        : 'border-[#D5E2ED] bg-white hover:border-[#00B8A9] hover:bg-[#F4F8FB]/50 text-[#081A33]'
                  )}
                >
                  <span className="min-w-0">
                    <span
                      className={cn(
                        'block font-semibold leading-snug',
                        isCompact ? 'text-[13.5px]' : 'text-sm'
                      )}
                    >
                      {option.label}
                    </span>
                    {!isCompact && (
                      <span
                        className={cn(
                          'mt-0.5 block text-xs leading-snug',
                          isGlass ? 'text-[#334155]' : 'text-[#334155]'
                        )}
                      >
                        {option.hint}
                      </span>
                    )}
                  </span>
                  <ArrowRight
                    className={cn(
                      'w-4 h-4 shrink-0 transition-transform duration-150',
                      selected
                        ? 'text-[#00B8A9] translate-x-0.5'
                        : isGlass
                          ? 'text-[#334155] group-hover:text-[#00B8A9] group-hover:translate-x-0.5'
                          : 'text-[#334155] group-hover:text-[#00B8A9] group-hover:translate-x-0.5'
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* STEP 2: HOW BIG IS THE PROJECT? (TIMELINE) */}
      {step === 2 && (
        <div
          key="step-2"
          className={cn(
            !reducedMotion && 'animate-[fadeIn_180ms_cubic-bezier(0.16,1,0.3,1)]'
          )}
        >
          <div className="flex items-center justify-between gap-3 mb-3">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#334155] hover:text-[#081A33] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back</span>
            </button>
            <span className="text-xs text-[#334155] truncate max-w-[70%]">
              Need: <strong className="font-medium text-[#081A33]">{need}</strong>
            </span>
          </div>

          <h3
            className={cn(
              'font-[Sora] font-bold text-[#081A33]',
              isCompact ? 'text-lg leading-snug' : 'text-2xl sm:text-[1.65rem] leading-tight'
            )}
          >
            How big is the project?
          </h3>
          <p className="mt-1.5 text-sm text-[#334155]">
            Pick the timeline that fits you best.
          </p>

          <div className="mt-5 space-y-2.5">
            {TIMELINE_OPTIONS.map((option) => {
              const selected = timeline === option.label;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleSelectTimeline(option.label)}
                  className={cn(
                    'group w-full min-h-[56px] rounded-2xl border text-left transition-all duration-200 cursor-pointer flex items-center justify-between gap-4',
                    isCompact ? 'px-4 py-3' : 'px-5 py-4',
                    isGlass
                      ? selected
                        ? 'border-[#00B8A9] bg-white/78 backdrop-blur-xl text-[#081A33] shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.98),0_10px_24px_-8px_rgba(0,184,169,0.28)]'
                        : 'border-white/75 bg-white/42 hover:bg-white/68 hover:border-white backdrop-blur-xl text-[#081A33] shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.92),0_6px_18px_-8px_rgba(8,26,51,0.14)] hover:-translate-y-0.5'
                      : selected
                        ? 'border-[#00B8A9] bg-[#F4F8FB] text-[#081A33]'
                        : 'border-[#D5E2ED] bg-white hover:border-[#00B8A9] hover:bg-[#F4F8FB]/50 text-[#081A33]'
                  )}
                >
                  <span className="min-w-0">
                    <span className="block text-sm sm:text-[15px] font-semibold leading-snug">
                      {option.label}
                    </span>
                    <span
                      className={cn(
                        'mt-0.5 block text-xs leading-snug',
                        isGlass ? 'text-[#334155]' : 'text-[#334155]'
                      )}
                    >
                      {option.hint}
                    </span>
                  </span>
                  <ArrowRight
                    className={cn(
                      'w-4 h-4 shrink-0 transition-transform duration-150',
                      selected
                        ? 'text-[#00B8A9] translate-x-0.5'
                        : isGlass
                          ? 'text-[#334155] group-hover:text-[#00B8A9] group-hover:translate-x-0.5'
                          : 'text-[#334155] group-hover:text-[#00B8A9] group-hover:translate-x-0.5'
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* STEP 3: WHAT'S YOUR WHATSAPP NUMBER? */}
      {step === 3 && (
        <form
          key="step-3"
          onSubmit={handleSubmitWhatsApp}
          noValidate
          className={cn(
            !reducedMotion && 'animate-[fadeIn_180ms_cubic-bezier(0.16,1,0.3,1)]'
          )}
        >
          <div className="flex items-center justify-between gap-3 mb-3">
            <button
              type="button"
              onClick={() => {
                setPhoneError(null);
                setStep(2);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#334155] hover:text-[#081A33] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back</span>
            </button>
            <span className="text-xs text-[#334155] truncate max-w-[75%]">
              {need} · {timeline}
            </span>
          </div>

          <h3
            className={cn(
              'font-[Sora] font-bold text-[#081A33]',
              isCompact ? 'text-lg leading-snug' : 'text-2xl sm:text-[1.65rem] leading-tight'
            )}
          >
            What&apos;s your WhatsApp number?
          </h3>
          <p className="mt-1.5 text-sm text-[#334155]">
            Your answers open straight in WhatsApp so we can reply in seconds.
          </p>

          <div className="mt-5">
            <label htmlFor={inputId} className="sr-only">
              Your WhatsApp number
            </label>

            <div
              className={cn(
                'flex items-stretch rounded-2xl border transition-all overflow-hidden',
                isGlass
                  ? phoneError
                    ? 'border-[#C0392B] bg-white/65 backdrop-blur-xl ring-2 ring-[#C0392B]/20'
                    : 'border-white/80 bg-white/52 backdrop-blur-xl shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.95),0_6px_18px_-8px_rgba(8,26,51,0.12)] focus-within:bg-white/78 focus-within:border-[#00B8A9] focus-within:ring-2 focus-within:ring-[#00B8A9]/20'
                  : phoneError
                    ? 'border-[#C0392B] bg-white ring-2 ring-[#C0392B]/15'
                    : 'border-[#D5E2ED] bg-white focus-within:border-[#00B8A9] focus-within:ring-2 focus-within:ring-[#00B8A9]/15'
              )}
            >
              <select
                aria-label="Country code"
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                className={cn(
                  'min-h-[48px] px-3 text-xs sm:text-sm font-medium text-[#081A33] focus:outline-none cursor-pointer shrink-0 border-r',
                  isGlass
                    ? 'bg-white/35 border-white/65'
                    : 'bg-[#EEF4F8] border-[#D5E2ED]'
                )}
              >
                {COUNTRY_CODES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>

              <input
                ref={phoneInputRef}
                id={inputId}
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                value={whatsappNumber}
                onChange={(e) => {
                  const cleaned = e.target.value.replace(/[^\d\s()-]/g, '');
                  setWhatsappNumber(cleaned);
                  if (phoneError && normalizePhoneDigits(cleaned).length >= 7) {
                    setPhoneError(null);
                  }
                }}
                placeholder="98765 43210"
                aria-invalid={Boolean(phoneError)}
                aria-describedby={phoneError ? `${inputId}-error` : undefined}
                className="w-full min-h-[48px] bg-transparent px-3.5 py-2.5 text-[15px] text-[#081A33] placeholder:text-[#64748B] focus:outline-none tabular-nums"
              />
            </div>

            {phoneError && (
              <p
                id={`${inputId}-error`}
                role="alert"
                className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#B42318]"
              >
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{phoneError}</span>
              </p>
            )}
          </div>

          <div className="mt-5 space-y-3">
            {submitError && (
              <div
                role="alert"
                className="rounded-xl border border-[#F0B4AE] bg-[#FEF2F2] px-3.5 py-3 text-xs text-[#991B1B] space-y-2"
              >
                <p className="flex items-start gap-2 font-medium">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{submitError}</span>
                </p>
                {submittedHref && (
                  <a
                    href={submittedHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#18864B] underline underline-offset-2"
                  >
                    <span>Continue on WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}

            <GlassButton
              type="submit"
              tone="whatsapp"
              size={isCompact ? 'md' : 'lg'}
              disabled={isSubmitting}
              className="w-full"
            >
              <WhatsAppGlyph className="w-4 h-4 shrink-0" />
              <span>{isSubmitting ? 'Saving...' : 'Send on WhatsApp'}</span>
              <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/glass:translate-x-0.5" />
            </GlassButton>
          </div>
        </form>
      )}

      {/* STEP DONE: INSTANT CONFIRMATION & DIRECT FALLBACK LINK */}
      {step === 'done' && (
        <div
          key="step-done"
          role="status"
          aria-live="polite"
          className={cn(
            !reducedMotion && 'animate-[fadeIn_180ms_cubic-bezier(0.16,1,0.3,1)]'
          )}
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#00B8A9] text-white shrink-0">
              <Check className="w-4 h-4" strokeWidth={2.5} />
            </span>
            <div>
              <h3 className="font-[Sora] text-lg font-bold text-[#081A33]">
                Opening WhatsApp now
              </h3>
              <p className="text-xs text-[#334155]">
                Your answers are pre-filled so we can reply right away.
              </p>
            </div>
          </div>

          <dl className="mt-4 pt-4 border-t border-[#D5E2ED] space-y-2 text-xs sm:text-sm">
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-[#334155]">Need</dt>
              <dd className="font-medium text-[#081A33] text-right">{need}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-[#334155]">Timeline</dt>
              <dd className="font-medium text-[#081A33] text-right">{timeline}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-[#334155]">WhatsApp</dt>
              <dd className="font-medium text-[#081A33] text-right tabular-nums">
                {formatFullPhone(countryCode, whatsappNumber)}
              </dd>
            </div>
            {referenceId && (
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#334155]">Reference</dt>
                <dd className="font-medium text-[#081A33] text-right tabular-nums">
                  {referenceId}
                </dd>
              </div>
            )}
          </dl>

          <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <GlassButton
              as="a"
              tone="whatsapp"
              size={isCompact ? 'sm' : 'md'}
              href={submittedHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:flex-1"
            >
              <WhatsAppGlyph className="w-4 h-4 shrink-0" />
              <span>Open WhatsApp Chat</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </GlassButton>

            <GlassButton
              tone="water"
              size="sm"
              onClick={handleReset}
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Start over</span>
            </GlassButton>
          </div>
        </div>
      )}
    </div>
  );
}
