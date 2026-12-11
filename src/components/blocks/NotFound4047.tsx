import { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Compass,
  Search,
  X,
} from 'lucide-react';
import {
  INDUSTRIES,
  INSIGHTS,
  SERVICES,
  type NavTarget,
} from '../../data/siteData';
import type { NavigateOptions } from '../../hooks/useRouter';
import { GlassButton } from '../ui/GlassButton';
import { cn } from '../../lib/utils';

interface SearchIndexEntry {
  id: string;
  label: string;
  category: 'Page' | 'Service' | 'Industry' | 'Resource';
  description: string;
  route: NavTarget;
  options?: NavigateOptions;
  keywords: string;
}

interface NotFound4047Props {
  attemptedPath?: string;
  onNavigate: (to: NavTarget, options?: NavigateOptions) => void;
  reducedMotion?: boolean;
}

const QUICK_LINKS: { label: string; route: NavTarget; options?: NavigateOptions }[] = [
  { label: 'Homepage', route: '/' },
  {
    label: 'Web Design & Dev',
    route: '/services',
    options: { service: 'Web Design & Web Development' },
  },
  {
    label: 'SEO',
    route: '/services',
    options: { service: 'SEO' },
  },
  { label: 'About BrightPeak', route: '/about' },
  { label: 'Quick WhatsApp Quote', route: '#quick-inquiry' },
];

const CORE_PAGES: SearchIndexEntry[] = [
  {
    id: 'page-home',
    label: 'Home',
    category: 'Page',
    description: 'BrightPeak overview, services, industries, and how we work with clients.',
    route: '/',
    keywords: 'home start overview brightpeak agency web design social media content analytics seo ads',
  },
  {
    id: 'page-services',
    label: 'Services — Web Design, Social Media, Content, Analytics, SEO & Ads',
    category: 'Page',
    description: 'Clear breakdown of our six services built to turn visitors into enquiries, orders, and bookings.',
    route: '/services',
    keywords:
      'services web design development social media marketing content creation analytics tracking seo ads management kannada english',
  },
  {
    id: 'page-about',
    label: 'About BrightPeak',
    category: 'Page',
    description: 'Our four-stage workflow, operating principles, and open technology stack.',
    route: '/about',
    keywords: 'about studio philosophy principles process stack team',
  },
  {
    id: 'page-work',
    label: 'Capability Previews',
    category: 'Page',
    description: 'Architectural blueprints across web platforms, 3D showcases, commerce, and RevOps.',
    route: '/work',
    keywords: 'work portfolio previews case blueprints architecture projects',
  },
  {
    id: 'page-insights',
    label: 'Resources & Insights',
    category: 'Page',
    description: 'Playbooks on websites as sales assets, SEO/AEO/GEO, and practical automation.',
    route: '/insights',
    keywords: 'resources insights blog articles guides seo aeo geo playbooks',
  },
  {
    id: 'page-inquiry',
    label: 'Quick WhatsApp Inquiry · 3 Simple Taps',
    category: 'Page',
    description: 'Answer two quick questions and share your WhatsApp number for a fast reply.',
    route: '#quick-inquiry',
    keywords: 'contact book call inquiry email whatsapp consultation quote',
  },
  {
    id: 'page-privacy',
    label: 'Privacy & Cookie Policy',
    category: 'Page',
    description: 'How BrightPeak protects inquiry data and manages cookie consent preferences.',
    route: '/privacy',
    keywords: 'privacy policy cookies gdpr consent analytics marketing',
  },
];

function buildSearchIndex(): SearchIndexEntry[] {
  const serviceEntries: SearchIndexEntry[] = SERVICES.map((service) => ({
    id: `svc-${service.id}`,
    label: service.title,
    category: 'Service',
    description: service.summary,
    route: '/services',
    options: { service: service.title },
    keywords: `${service.title} ${service.summary} ${service.deliverables.join(' ')}`.toLowerCase(),
  }));

  const industryEntries: SearchIndexEntry[] = INDUSTRIES.map((industry) => ({
    id: `ind-${industry.id}`,
    label: industry.name,
    category: 'Industry',
    description: industry.headline,
    route: '/',
    options: { industry: industry.id, hash: 'industries' },
    keywords: `${industry.name} ${industry.headline} ${industry.typicalStack}`.toLowerCase(),
  }));

  const insightEntries: SearchIndexEntry[] = INSIGHTS.map((article) => ({
    id: `ins-${article.id}`,
    label: article.title,
    category: 'Resource',
    description: article.excerpt,
    route: '/insights',
    keywords: `${article.title} ${article.category} ${article.excerpt}`.toLowerCase(),
  }));

  return [...CORE_PAGES, ...serviceEntries, ...industryEntries, ...insightEntries];
}

/**
 * Radar Sweep 404 with Inline Search ("404 7" block pattern) adapted to BrightPeak's
 * midnight-teal (#011E25), aqua (#38D3C4), and teal (#02998D) design tokens.
 */
export function NotFound4047({
  attemptedPath,
  onNavigate,
  reducedMotion = false,
}: NotFound4047Props) {
  const [query, setQuery] = useState<string>('');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const searchIndex = useMemo(() => buildSearchIndex(), []);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];
    const terms = trimmed.split(/\s+/);
    return searchIndex
      .filter((entry) => {
        const haystack = `${entry.label} ${entry.category} ${entry.description} ${entry.keywords}`.toLowerCase();
        return terms.every((term) => haystack.includes(term));
      })
      .slice(0, 6);
  }, [query, searchIndex]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setQuery('');
      setActiveIndex(0);
      return;
    }
    if (results.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const picked = results[activeIndex] ?? results[0];
      if (picked) {
        onNavigate(picked.route, picked.options);
      }
    }
  };

  const handleGoBack = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      onNavigate('/');
    }
  };

  const displayPath =
    attemptedPath && attemptedPath !== '/404'
      ? attemptedPath.slice(0, 72)
      : '/unknown-route';

  return (
    <section
      aria-labelledby="not-found-heading"
      className="relative min-h-[calc(100dvh-88px)] pt-[116px] pb-20 sm:pb-28 bg-white text-[#011E25] overflow-hidden flex items-center justify-center"
    >
      {/* Radar Sweep Geometric Field on Clean Light Ground */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <div className="relative w-[min(860px,130vw)] aspect-square">
          {/* Concentric Range Rings */}
          <div className="absolute inset-[4%] rounded-full border border-[#02998D]/18" />
          <div className="absolute inset-[18%] rounded-full border border-[#02998D]/22" />
          <div className="absolute inset-[32%] rounded-full border border-[#02998D]/28" />
          <div className="absolute inset-[44%] rounded-full border border-[#02998D]/35" />

          {/* Crosshair Axes */}
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-[#02998D]/20 to-transparent" />
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-[#02998D]/20 to-transparent" />
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-[#02998D]/14 to-transparent rotate-45" />
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-[#02998D]/14 to-transparent -rotate-45" />

          {/* Rotating Conic Radar Sweep Beam */}
          <div
            className={cn(
              'absolute inset-[4%] rounded-full bg-[conic-gradient(from_0deg,rgba(2,153,141,0.22)_0deg,rgba(56,211,196,0.08)_46deg,rgba(2,153,141,0)_86deg,transparent_360deg)]',
              !reducedMotion && 'radar-sweep-arm'
            )}
          >
            {/* Leading Sweep Edge Line */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1.5px] h-1/2 bg-gradient-to-b from-[#02998D]/75 to-transparent" />
          </div>

          {/* Ambient Signal Blips on Range Rings */}
          <span
            className={cn(
              'absolute top-[22%] left-[68%] w-2.5 h-2.5 rounded-full bg-[#02998D] shadow-[0_0_14px_rgba(2,153,141,0.55)]',
              !reducedMotion && 'radar-blip'
            )}
          />
          <span
            className={cn(
              'absolute top-[64%] left-[24%] w-2 h-2 rounded-full bg-[#017D75] shadow-[0_0_12px_rgba(2,153,141,0.45)] [animation-delay:1.1s]',
              !reducedMotion && 'radar-blip'
            )}
          />
          <span
            className={cn(
              'absolute top-[74%] left-[72%] w-2 h-2 rounded-full bg-[#02998D]/85 shadow-[0_0_12px_rgba(2,153,141,0.4)] [animation-delay:2.2s]',
              !reducedMotion && 'radar-blip'
            )}
          />

          {/* Center Core Glow */}
          <div className="absolute inset-[36%] rounded-full bg-[radial-gradient(circle,rgba(2,153,141,0.1)_0%,rgba(255,255,255,0)_70%)]" />
        </div>
      </div>

      {/* Centered Foreground 404 Content & Inline Search */}
      <div className="relative z-10 w-full max-w-[660px] mx-auto px-5 sm:px-8 text-center">
        {/* Status Eyebrow */}
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-[#DCE8E4] text-[11px] font-semibold tracking-[0.18em] uppercase text-[#02998D] mb-6">
          <Compass className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Error 404 · Off Radar</span>
        </div>

        {/* Monumental 404 Display */}
        <p
          aria-hidden="true"
          className="font-[Sora] text-[4.75rem] sm:text-[6.5rem] font-bold tracking-[-0.05em] leading-none text-transparent bg-clip-text bg-gradient-to-b from-[#011E25] via-[#013640] to-[#02998D] select-none"
        >
          404
        </p>

        <h1
          id="not-found-heading"
          className="mt-4 font-[Sora] text-2xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.14] text-[#011E25]"
        >
          This page drifted off our radar.
        </h1>

        <p className="mt-3.5 text-[15px] sm:text-base leading-relaxed text-[#607471] max-w-lg mx-auto">
          We couldn&apos;t locate{' '}
          <code className="px-2 py-0.5 rounded bg-white border border-[#DCE8E4] text-[13px] text-[#02998D] break-all">
            {displayPath}
          </code>
          . Search BrightPeak below to jump straight to any service, industry, or page.
        </p>

        {/* Inline Live Site Search */}
        <div className="mt-8 text-left">
          <label htmlFor="radar-404-search" className="sr-only">
            Search BrightPeak pages, services, industries, and resources
          </label>
          <div className="relative flex items-center rounded-2xl bg-white/90 backdrop-blur-md border border-[#DCE8E4] focus-within:border-[#02998D] focus-within:ring-2 focus-within:ring-[#02998D]/20 shadow-[0_14px_36px_rgba(1,30,37,0.08)] transition-all">
            <Search
              className="w-5 h-5 text-[#02998D] ml-4 shrink-0"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              id="radar-404-search"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Search services, websites, SEO, industries, or contact..."
              autoComplete="off"
              className="w-full min-h-[54px] bg-transparent px-3.5 py-3 text-[15px] text-[#011E25] placeholder:text-[#607471] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveIndex(0);
                  inputRef.current?.focus();
                }}
                aria-label="Clear search query"
                className="mr-3 inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#607471] hover:text-[#011E25] hover:bg-[#F2F8F6] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Live Search Results Panel */}
          {query.trim().length > 0 && (
            <div
              role="listbox"
              aria-label="Search results"
              className="mt-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-[#DCE8E4] shadow-[0_20px_50px_rgba(1,30,37,0.1)] overflow-hidden"
            >
              {results.length > 0 ? (
                <ul className="divide-y divide-[#DCE8E4]">
                  {results.map((item, idx) => {
                    const selected = idx === activeIndex;
                    return (
                      <li key={item.id} role="option" aria-selected={selected}>
                        <button
                          type="button"
                          onClick={() => onNavigate(item.route, item.options)}
                          onMouseEnter={() => setActiveIndex(idx)}
                          className={cn(
                            'w-full px-4 py-3.5 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer',
                            selected ? 'bg-[#F2F8F6]' : 'hover:bg-[#F2F8F6]/70'
                          )}
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-[Sora] text-sm font-semibold text-[#011E25] truncate">
                                {item.label}
                              </span>
                              <span className="inline-flex items-center px-2 py-0.5 rounded bg-[#F2F8F6] border border-[#DCE8E4] text-[10.5px] font-medium text-[#02998D] shrink-0">
                                {item.category}
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-[#607471] line-clamp-1">
                              {item.description}
                            </p>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#02998D] shrink-0" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="px-5 py-6 text-center">
                  <p className="font-[Sora] text-sm font-medium text-[#011E25]">
                    No matching signal for &ldquo;{query.trim()}&rdquo;
                  </p>
                  <p className="mt-1 text-xs text-[#607471]">
                    Try searching for &ldquo;Web Design&rdquo;, &ldquo;SEO&rdquo;, &ldquo;Social
                    Media&rdquo;, &ldquo;Lead Generation&rdquo;, or &ldquo;Ads&rdquo;.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Quick Destination Chips */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {QUICK_LINKS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onNavigate(item.route, item.options)}
              className="min-h-[36px] px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-[#DCE8E4] hover:border-[#02998D] text-xs font-medium text-[#011E25] hover:text-[#02998D] transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Primary Recovery Actions */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <GlassButton tone="teal" onClick={() => onNavigate('/')}>
            <span>Return to Homepage</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/glass:translate-x-0.5" />
          </GlassButton>

          <GlassButton tone="light" onClick={handleGoBack}>
            <ArrowLeft className="w-4 h-4 text-[#02998D]" />
            <span>Go Back</span>
          </GlassButton>
        </div>
      </div>
    </section>
  );
}
