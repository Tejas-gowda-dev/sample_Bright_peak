import { Layers, MessageCircle, ShieldCheck, Zap } from 'lucide-react';

const TRUST_PILLARS = [
  {
    icon: Layers,
    title: 'End-to-End Execution',
    description:
      'Design, development, SEO, ads, and hosting managed by one dedicated team.',
  },
  {
    icon: Zap,
    title: 'Built for Speed & Mobile',
    description:
      'Engineered to load quickly and convert visitors on phones, tablets, and desktops.',
  },
  {
    icon: ShieldCheck,
    title: 'Full Client Ownership',
    description:
      'Your domain, website files, and ad accounts remain completely in your name.',
  },
  {
    icon: MessageCircle,
    title: 'Direct Lead Focus',
    description:
      'Integrated WhatsApp, click-to-call, and smart inquiry forms built to capture real leads.',
  },
];

export function TrustStripSection() {
  return (
    <section
      id="trust-pillars"
      aria-label="Why businesses choose Brightpeak"
      className="bg-[#F4F8FB] text-[#081A33] py-10 sm:py-14"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="rounded-[28px] bg-white border border-[#D5E2ED] px-6 py-8 sm:px-10 sm:py-10 shadow-[0_8px_28px_-14px_rgba(8,26,51,0.08)]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {TRUST_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="flex flex-col items-start gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F0F6] text-[#00B8A9] shrink-0">
                    <Icon className="w-5 h-5" strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <h2 className="font-[Sora] text-base sm:text-[17px] font-bold leading-snug text-[#081A33]">
                    {pillar.title}
                  </h2>
                  <p className="text-[16px] leading-[1.6] text-[#334155]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
