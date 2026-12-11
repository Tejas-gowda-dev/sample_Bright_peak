import { useState, type FormEvent } from 'react';
import { ArrowRight, Calendar, CheckCircle2, Clock, Mail, PhoneCall } from 'lucide-react';
import { BRAND, SERVICES, type NavTarget } from '../data/siteData';
import type { NavigateOptions } from '../hooks/useRouter';
import { buildDirectWhatsAppHref, openExternalLinkSafely } from '../utils/contact';
import { QuickWhatsAppQuiz, WhatsAppGlyph } from '../components/QuickWhatsAppQuiz';
import { GlassButton } from '../components/ui/GlassButton';

interface BookCallPageProps {
  initialService?: string;
  onNavigate: (to: NavTarget, options?: NavigateOptions) => void;
  reducedMotion: boolean;
}

const CALL_DAYS = ['Today', 'Tomorrow', 'This Week', 'Next Week'] as const;
const CALL_SLOTS = ['10:00 AM – 12:00 PM', '12:00 PM – 3:00 PM', '3:00 PM – 6:00 PM', '6:00 PM – 8:00 PM'] as const;

export function BookCallPage({
  initialService,
  onNavigate,
  reducedMotion,
}: BookCallPageProps) {
  const [mode, setMode] = useState<'schedule' | 'whatsapp'>('schedule');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [business, setBusiness] = useState('');
  const [service, setService] = useState(
    initialService && SERVICES.some((s) => s.title === initialService)
      ? initialService
      : SERVICES[0].title
  );
  const [preferredDay, setPreferredDay] = useState<string>(CALL_DAYS[1]);
  const [preferredSlot, setPreferredSlot] = useState<string>(CALL_SLOTS[0]);
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [referenceId, setReferenceId] = useState('');

  const handleDirectWhatsApp = () => {
    const href = buildDirectWhatsAppHref(
      BRAND.whatsappNumber,
      `Hi BrightPeak! I'd like to book a strategy call regarding ${service}.`
    );
    openExternalLinkSafely(href);
  };

  const handleScheduleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanContact = contact.trim();
    const cleanBusiness = business.trim();

    if (cleanName.length < 2) {
      setStatus('error');
      setErrorMsg('Please enter your name so we know who to ask for.');
      return;
    }

    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanContact);
    const digits = cleanContact.replace(/[^\d]/g, '');
    const isPhone = digits.length >= 7 && digits.length <= 15;

    if (!isEmail && !isPhone) {
      setStatus('error');
      setErrorMsg('Please enter a valid phone/WhatsApp number or email address.');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    try {
      const payload = isPhone
        ? {
            mode: 'quick-whatsapp',
            service,
            timeline: `Call Request: ${preferredDay} (${preferredSlot})`,
            whatsappNumber: cleanContact,
            pagePath: '/book-a-call',
          }
        : {
            name: cleanName,
            email: cleanContact,
            company: cleanBusiness,
            service,
            timeline: `${preferredDay} · ${preferredSlot}`,
            message:
              notes.trim().length >= 12
                ? `${notes.trim()} (Preferred slot: ${preferredDay}, ${preferredSlot})`
                : `Strategy call requested for ${cleanBusiness || cleanName} on ${preferredDay} (${preferredSlot}) regarding ${service}.`,
          };

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { ok?: boolean; referenceId?: string; error?: string };
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Could not confirm your booking right now. Please try again.');
      }

      setReferenceId(data.referenceId || 'BP-CALL');
      setStatus('success');
      setName('');
      setContact('');
      setBusiness('');
      setNotes('');
    } catch (err) {
      setStatus('error');
      setErrorMsg(
        err instanceof Error ? err.message : 'Something went wrong. Please try again or call us directly.'
      );
    }
  };

  return (
    <div className="bg-white text-[#011E25]">
      {/* Page Intro Header */}
      <section className="bg-[#F2F8F6] pt-32 sm:pt-36 pb-12 sm:pb-16">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <h1 className="font-[Sora] text-3xl sm:text-5xl font-semibold leading-[1.12] text-[#011E25]">
              Book a Strategy Call with BrightPeak
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#3D5754] max-w-2xl">
              Spend 20 focused minutes walking through your website, local search visibility, or
              ad funnel. Clear recommendations, transparent scope, and zero sales pressure.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <GlassButton as="a" tone="teal" size="md" href={BRAND.phoneHref}>
                <PhoneCall className="w-4 h-4 shrink-0" />
                <span>Call {BRAND.phoneDisplay}</span>
              </GlassButton>
              <GlassButton tone="water" size="md" onClick={handleDirectWhatsApp}>
                <WhatsAppGlyph className="w-4 h-4 text-[#02998D] shrink-0" />
                <span>Chat on WhatsApp</span>
              </GlassButton>
              <GlassButton as="a" tone="water" size="md" href={`mailto:${BRAND.email}`}>
                <Mail className="w-4 h-4 text-[#02998D] shrink-0" />
                <span>{BRAND.email}</span>
              </GlassButton>
            </div>
          </div>
        </div>
      </section>

      {/* Main Liquid-Glass Call Scheduler & Quick WhatsApp Section */}
      <section className="relative overflow-hidden bg-[#DCECE8] py-14 sm:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -left-16 w-[380px] h-[380px] rounded-full bg-[#38D3C4]/35 blur-[90px]" />
          <div className="absolute bottom-[-18%] right-[-8%] w-[420px] h-[420px] rounded-full bg-[#02998D]/28 blur-[100px]" />
        </div>

        <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="rounded-[32px] bg-white/36 backdrop-blur-2xl backdrop-saturate-[185%] border border-white/80 p-6 sm:p-10 lg:p-12 shadow-[inset_0_1.5px_2px_rgba(255,255,255,0.95),0_26px_64px_-22px_rgba(1,30,37,0.22)]">
            {/* Clean Mode Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-8">
              <div>
                <h2 className="font-[Sora] text-2xl sm:text-3xl font-semibold text-[#011E25]">
                  Choose how you want to connect
                </h2>
                <p className="mt-1.5 text-sm text-[#3D5754]">
                  Reserve a preferred callback slot or launch our 20-second WhatsApp conversation.
                </p>
              </div>

              <div className="inline-flex items-center gap-2">
                <GlassButton
                  tone={mode === 'schedule' ? 'teal' : 'water'}
                  size="sm"
                  onClick={() => setMode('schedule')}
                >
                  <Calendar className="w-4 h-4 shrink-0" />
                  <span>Schedule a Callback</span>
                </GlassButton>
                <GlassButton
                  tone={mode === 'whatsapp' ? 'teal' : 'water'}
                  size="sm"
                  onClick={() => setMode('whatsapp')}
                >
                  <WhatsAppGlyph className="w-4 h-4 shrink-0" />
                  <span>20-Second WhatsApp</span>
                </GlassButton>
              </div>
            </div>

            {mode === 'whatsapp' ? (
              <QuickWhatsAppQuiz
                variant="inline"
                surface="glass"
                preselectedService={initialService}
                currentRoute="/book-a-call"
                reducedMotion={reducedMotion}
              />
            ) : status === 'success' ? (
              <div className="rounded-2xl bg-white/80 backdrop-blur-xl border border-white p-7 sm:p-9 max-w-2xl">
                <div className="flex items-center gap-3 text-[#02998D]">
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                  <h3 className="font-[Sora] text-xl font-semibold text-[#011E25]">
                    Your strategy call is reserved
                  </h3>
                </div>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#3D5754]">
                  We have logged your request for <strong className="text-[#011E25]">{preferredDay}</strong>{' '}
                  ({preferredSlot}). Our team will reach out shortly with your confirmation and
                  call link. Reference: <span className="font-mono font-semibold text-[#02998D]">{referenceId}</span>.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <GlassButton tone="teal" size="sm" onClick={() => setStatus('idle')}>
                    <span>Book another slot</span>
                  </GlassButton>
                  <GlassButton tone="water" size="sm" onClick={() => onNavigate('/')}>
                    <span>Return to Home</span>
                  </GlassButton>
                </div>
              </div>
            ) : (
              <form onSubmit={handleScheduleSubmit} noValidate className="space-y-7">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Left: Day & Time Slot Picker */}
                  <div className="lg:col-span-5 space-y-6">
                    <div>
                      <p className="inline-flex items-center gap-2 font-[Sora] text-sm font-semibold text-[#011E25] mb-3">
                        <Calendar className="w-4 h-4 text-[#02998D]" />
                        <span>Preferred Day</span>
                      </p>
                      <div className="grid grid-cols-2 gap-2.5">
                        {CALL_DAYS.map((day) => {
                          const selected = preferredDay === day;
                          return (
                            <button
                              key={day}
                              type="button"
                              onClick={() => setPreferredDay(day)}
                              className={`px-4 py-3 rounded-2xl text-sm font-medium text-left transition-all cursor-pointer ${
                                selected
                                  ? 'bg-[#02998D] text-white shadow-[0_10px_24px_-10px_rgba(2,153,141,0.55)]'
                                  : 'bg-white/65 hover:bg-white/90 text-[#011E25] border border-white/80'
                              }`}
                            >
                              {day}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <p className="inline-flex items-center gap-2 font-[Sora] text-sm font-semibold text-[#011E25] mb-3">
                        <Clock className="w-4 h-4 text-[#02998D]" />
                        <span>Preferred Time Window (IST)</span>
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {CALL_SLOTS.map((slot) => {
                          const selected = preferredSlot === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setPreferredSlot(slot)}
                              className={`px-3.5 py-2.5 rounded-2xl text-xs sm:text-[13px] font-medium text-left transition-all cursor-pointer ${
                                selected
                                  ? 'bg-[#011E25] text-white shadow-[0_10px_24px_-10px_rgba(1,30,37,0.45)]'
                                  : 'bg-white/65 hover:bg-white/90 text-[#011E25] border border-white/80'
                              }`}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Right: Contact & Topic Fields */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="book-name" className="block text-xs font-semibold text-[#011E25] mb-1.5">
                          Your Name
                        </label>
                        <input
                          id="book-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full name"
                          className="w-full rounded-2xl bg-white/75 border border-white/85 focus:border-[#02998D] px-4 py-3 text-sm text-[#011E25] placeholder:text-[#526865]/70 outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="book-contact" className="block text-xs font-semibold text-[#011E25] mb-1.5">
                          WhatsApp Number or Email
                        </label>
                        <input
                          id="book-contact"
                          type="text"
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                          placeholder="+91 98450... or you@company.com"
                          className="w-full rounded-2xl bg-white/75 border border-white/85 focus:border-[#02998D] px-4 py-3 text-sm text-[#011E25] placeholder:text-[#526865]/70 outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="book-business" className="block text-xs font-semibold text-[#011E25] mb-1.5">
                          Business Name or Website (Optional)
                        </label>
                        <input
                          id="book-business"
                          type="text"
                          value={business}
                          onChange={(e) => setBusiness(e.target.value)}
                          placeholder="e.g. yourbusiness.in"
                          className="w-full rounded-2xl bg-white/75 border border-white/85 focus:border-[#02998D] px-4 py-3 text-sm text-[#011E25] placeholder:text-[#526865]/70 outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="book-service" className="block text-xs font-semibold text-[#011E25] mb-1.5">
                          Primary Topic
                        </label>
                        <select
                          id="book-service"
                          value={service}
                          onChange={(e) => setService(e.target.value)}
                          className="w-full rounded-2xl bg-white/75 border border-white/85 focus:border-[#02998D] px-4 py-3 text-sm text-[#011E25] outline-none"
                        >
                          {SERVICES.map((svc) => (
                            <option key={svc.id} value={svc.title}>
                              {svc.title}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="book-notes" className="block text-xs font-semibold text-[#011E25] mb-1.5">
                        What would you like to solve on this call? (Optional)
                      </label>
                      <textarea
                        id="book-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Tell us briefly about your website, traffic goals, or timeline..."
                        className="w-full rounded-2xl bg-white/75 border border-white/85 focus:border-[#02998D] px-4 py-3 text-sm text-[#011E25] placeholder:text-[#526865]/70 outline-none resize-none"
                      />
                    </div>

                    {status === 'error' && errorMsg && (
                      <p role="alert" className="text-xs font-medium text-red-700">
                        {errorMsg}
                      </p>
                    )}

                    <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                      <p className="text-xs text-[#28454B]">
                        Free 20-minute call · Direct response from our core team
                      </p>
                      <GlassButton
                        type="submit"
                        tone="teal"
                        size="md"
                        disabled={status === 'submitting'}
                      >
                        <span>
                          {status === 'submitting' ? 'Confirming Slot...' : 'Confirm Strategy Call'}
                        </span>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </GlassButton>
                    </div>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Open Typographic Expectations Breakdown */}
      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <h2 className="font-[Sora] text-2xl sm:text-3xl font-semibold text-[#011E25] max-w-2xl">
            What happens on your 20-minute strategy call
          </h2>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-10">
            <div>
              <h3 className="font-[Sora] text-lg font-semibold text-[#011E25]">
                Live review of where you stand
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#526865]">
                We look at your current website speed, mobile layout, Google visibility, and lead
                capture flow together in real time.
              </p>
            </div>
            <div>
              <h3 className="font-[Sora] text-lg font-semibold text-[#011E25]">
                Clear priorities without fluff
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#526865]">
                You get honest advice on what will actually bring customers fastest—whether that
                is a faster site, local SEO, or targeted Google and Meta ads.
              </p>
            </div>
            <div>
              <h3 className="font-[Sora] text-lg font-semibold text-[#011E25]">
                Transparent scope and ownership
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#526865]">
                If we are a good fit, we follow up with a clear timeline and fixed scope where you
                keep full ownership of your domain, website, and ad accounts.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
