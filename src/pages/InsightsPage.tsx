import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap, EASE_PEAK } from '../animations/gsapSetup';
import { INSIGHTS, type InsightArticle, type NavTarget } from '../data/siteData';
import { GlassButton } from '../components/ui/GlassButton';
import { GlassSegmentedControl } from '../components/ui/GlassSegmentedControl';

interface InsightsPageProps {
  onNavigate: (to: NavTarget, options?: { service?: string }) => void;
  reducedMotion: boolean;
}

const CATEGORIES: Array<'All' | InsightArticle['category']> = [
  'All',
  'Strategy',
  'Web & UX',
  'Growth & GTM',
  'Automation',
];

export function InsightsPage({ onNavigate, reducedMotion }: InsightsPageProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | InsightArticle['category']>('All');
  const [activeArticle, setActiveArticle] = useState<InsightArticle | null>(null);
  const pageRef = useRef<HTMLDivElement | null>(null);

  const filtered =
    activeCategory === 'All'
      ? INSIGHTS
      : INSIGHTS.filter((article) => article.category === activeCategory);

  useGSAP(
    () => {
      if (reducedMotion || !pageRef.current) return;
      gsap.from('.insights-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: EASE_PEAK,
        clearProps: 'transform,opacity',
      });
    },
    { scope: pageRef, dependencies: [reducedMotion] }
  );

  useEffect(() => {
    if (!activeArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveArticle(null);
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeArticle]);

  return (
    <div ref={pageRef} className="pt-[88px] bg-white text-[#011E25]">
      <section className="py-20 sm:py-28 border-b border-[#DCE8E4]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <p className="insights-reveal text-xs font-medium text-[#02998D] mb-4">
            Insights &amp; Resources · BrightPeak Playbooks
          </p>
          <h1 className="insights-reveal font-[Sora] text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] max-w-3xl">
            Practical guides on web architecture, positioning, GTM systems, and automation.
          </h1>
          <p className="insights-reveal mt-6 text-base sm:text-lg leading-relaxed text-[#607471] max-w-2xl">
            Field notes written for founders and operators building websites that convert,
            connected RevOps pipelines, and durable digital products.
          </p>

          <div className="insights-reveal mt-9">
            <GlassSegmentedControl
              items={CATEGORIES}
              value={activeCategory}
              onChange={setActiveCategory}
              ariaLabel="Filter insights by topic"
            />
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24 bg-white border-b border-[#DCE8E4]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((article) => (
              <article
                key={article.id}
                className="group rounded-2xl border border-[#DCE8E4] bg-white p-7 sm:p-8 flex flex-col justify-between transition-transform duration-200 ease-peak hover:-translate-y-1 hover:border-[#02998D]"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#607471] mb-4">
                    <span className="tabular-nums font-medium text-[#02998D]">
                      {article.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h2 className="font-[Sora] text-xl sm:text-2xl font-semibold tracking-tight text-[#011E25] group-hover:text-[#02998D] transition-colors">
                    {article.title}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-[#607471]">{article.excerpt}</p>
                </div>

                <div className="mt-7 pt-5 border-t border-[#DCE8E4] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#011E25] group-hover:text-[#02998D] transition-colors cursor-pointer"
                  >
                    <span>Read Playbook</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="rounded-2xl bg-white border border-[#DCE8E4] p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-xs font-medium text-[#02998D] mb-2">Need a tailored diagnosis?</p>
              <h2 className="font-[Sora] text-2xl sm:text-3xl font-semibold tracking-tight text-[#011E25]">
                Book a free exploration call to review your website and growth systems.
              </h2>
            </div>
            <GlassButton tone="teal" onClick={() => onNavigate('#quick-inquiry')}>
              <span>Book Exploration Call</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/glass:translate-x-0.5" />
            </GlassButton>
          </div>
        </div>
      </section>

      {/* Readable Playbook Slide-Over Drawer */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="insight-reader-title"
        >
          <button
            type="button"
            aria-label="Close playbook"
            onClick={() => setActiveArticle(null)}
            className="fixed inset-0 bg-[#011E25]/65 cursor-default"
          />
          <div className="relative z-10 w-full max-w-2xl bg-white text-[#011E25] h-full overflow-y-auto border-l border-[#DCE8E4] flex flex-col">
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 sm:px-8 py-5 bg-white border-b border-[#DCE8E4]">
              <div className="text-xs font-medium text-[#607471] flex items-center gap-2">
                <span className="tabular-nums text-[#02998D]">{activeArticle.index}</span>
                <span aria-hidden="true">/</span>
                <span>{activeArticle.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.readTime}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#DCE8E4] bg-white text-[#011E25] hover:border-[#02998D] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-7 flex-1">
              <h2
                id="insight-reader-title"
                className="font-[Sora] text-2xl sm:text-3xl font-semibold tracking-tight leading-snug"
              >
                {activeArticle.title}
              </h2>

              <div className="rounded-md bg-white border border-[#DCE8E4] p-5">
                <p className="font-[Sora] text-xs font-semibold text-[#02998D] mb-3">
                  Key Takeaways
                </p>
                <ul className="space-y-2 text-sm text-[#011E25]">
                  {activeArticle.keyTakeaways.map((point, idx) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="text-xs font-medium tabular-nums text-[#02998D] pt-0.5">
                        0{idx + 1}.
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-5 text-[15px] leading-[1.75] text-[#607471]">
                {activeArticle.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="sticky bottom-0 z-20 px-6 sm:px-8 py-5 bg-white border-t border-[#DCE8E4] flex items-center justify-between gap-4">
              <span className="text-xs text-[#607471]">BrightPeak · Strategy. Systems. Growth.</span>
              <GlassButton
                tone="teal"
                size="sm"
                onClick={() => {
                  setActiveArticle(null);
                  onNavigate('#quick-inquiry');
                }}
              >
                <span>Book Exploration Call</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/glass:translate-x-0.5" />
              </GlassButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
