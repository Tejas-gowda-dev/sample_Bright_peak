import { ArrowRight, FileText, ShieldCheck } from 'lucide-react';
import { BRAND, type NavTarget } from '../data/siteData';
import { GlassButton } from '../components/ui/GlassButton';

interface TermsPageProps {
  onNavigate: (to: NavTarget) => void;
  reducedMotion: boolean;
}

export function TermsPage({ onNavigate }: TermsPageProps) {
  return (
    <div className="pt-[88px] sage-mint-gradient text-[#081A33]">
      <section className="py-16 sm:py-24">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8">
          <h1 className="font-[Sora] text-3xl sm:text-5xl font-extrabold leading-[1.1] text-[#081A33]">
            Terms of Service
          </h1>
          <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.6] text-[#334155] max-w-2xl">
            Placeholder for your finalized BrightPeak Terms of Service. Please review and replace
            the draft sections below with your legal terms before publishing commercially.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <GlassButton tone="teal" onClick={() => onNavigate('/privacy')}>
              <ShieldCheck className="w-4 h-4" />
              <span>View Privacy Policy</span>
            </GlassButton>
            <GlassButton
              as="a"
              tone="light"
              href={`mailto:${BRAND.email}`}
              className="max-w-full"
            >
              <span className="truncate">Questions: {BRAND.email}</span>
            </GlassButton>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8 space-y-6">
          <article className="rounded-2xl bg-white border border-[#D5E2ED] p-6 sm:p-8">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#F4F8FB] text-[#00B8A9]">
              <FileText className="w-5 h-5" />
            </span>
            <h2 className="mt-4 font-[Sora] text-lg font-bold text-[#081A33]">
              Scope of services
            </h2>
            <p className="mt-3 text-[16px] leading-[1.6] text-[#334155]">
              TODO: Add your exact engagement terms covering website development, redesign,
              e-commerce, maintenance, SEO, Google and Meta Ads management, domain and hosting
              setup, and WhatsApp lead routing deliverables.
            </p>
          </article>

          <article className="rounded-2xl bg-white border border-[#D5E2ED] p-6 sm:p-8">
            <h2 className="font-[Sora] text-lg font-bold text-[#081A33]">
              Client ownership and billing
            </h2>
            <p className="mt-3 text-[16px] leading-[1.6] text-[#334155]">
              TODO: Specify payment milestones, third-party ad spend billing directly through client
              accounts, domain renewal responsibility, and transfer of source code and assets upon
              completion.
            </p>
          </article>

          <article className="rounded-2xl bg-white border border-[#D5E2ED] p-6 sm:p-8">
            <h2 className="font-[Sora] text-lg font-bold text-[#081A33]">
              Revisions, timelines, and governing law
            </h2>
            <p className="mt-3 text-[16px] leading-[1.6] text-[#334155]">
              TODO: Define revision rounds, client approval timelines, warranty/support windows,
              limitation of liability, cancellation policy, and jurisdiction (Bengaluru, Karnataka).
            </p>
          </article>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-white border border-[#D5E2ED] text-[#081A33] p-6 sm:p-8 shadow-[0_8px_28px_rgba(8,26,51,0.04)]">
            <div>
              <h2 className="font-[Sora] text-lg font-bold text-[#081A33]">
                Need clarification before starting a project?
              </h2>
              <p className="mt-1 text-sm text-[#334155]">
                Talk directly with BrightPeak to review scope and deliverables in plain language.
              </p>
            </div>
            <GlassButton tone="orange" onClick={() => onNavigate('/book-a-call')}>
              <span>Book a Call</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/glass:translate-x-0.5" />
            </GlassButton>
          </div>
        </div>
      </section>
    </div>
  );
}
