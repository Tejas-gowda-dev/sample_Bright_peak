import { useEffect, useRef, useState } from 'react';
import { PhoneCall, X } from 'lucide-react';
import { BRAND, type RoutePath } from '../data/siteData';
import { GlassButton } from './ui/GlassButton';
import { QuickWhatsAppQuiz, WhatsAppGlyph } from './QuickWhatsAppQuiz';

interface FloatingWhatsAppProps {
  currentRoute: RoutePath;
  preselectedService?: string;
  reducedMotion?: boolean;
}

export function FloatingWhatsApp({
  currentRoute,
  preselectedService,
  reducedMotion = false,
}: FloatingWhatsAppProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="fixed right-3.5 bottom-4 sm:right-5 sm:bottom-5 z-40 flex flex-col items-end"
    >
      {/* Compact 3-Step Quiz Popover */}
      {open && (
        <div
          id="brightpeak-whatsapp-quiz-panel"
          role="dialog"
          aria-label="Quick WhatsApp inquiry"
          className="mb-3 w-[min(370px,calc(100vw-1.75rem))] max-h-[calc(100dvh-110px)] overflow-y-auto rounded-2xl bg-white shadow-[0_20px_54px_rgba(8,26,51,0.18)]"
        >
          {/* Compact Header */}
          <div className="sticky top-0 z-10 bg-[#F4F8FB] px-5 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#00B8A9] text-white shrink-0">
                <WhatsAppGlyph className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#081A33] truncate">
                  Free Audit and Project Chat
                </p>
                <p className="text-[11.5px] text-[#334155] truncate">
                  Lands straight on WhatsApp
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close quick inquiry"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white text-[#334155] hover:text-[#081A33] transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Shared Quiz Engine in Compact Mode */}
          <div className="p-5">
            <QuickWhatsAppQuiz
              variant="compact"
              preselectedService={preselectedService}
              currentRoute={currentRoute}
              reducedMotion={reducedMotion}
            />
          </div>
        </div>
      )}

      {/* Sticky Floating Call (Navy) & WhatsApp (Green) Bar */}
      <div className="inline-flex items-center gap-2 rounded-full bg-white/85 backdrop-blur-xl p-1.5 shadow-[0_14px_34px_-12px_rgba(8,26,51,0.32)]">
        <GlassButton
          as="a"
          tone="navy"
          size="sm"
          href={BRAND.phoneHref}
          aria-label={`Call ${BRAND.phoneDisplay}`}
        >
          <PhoneCall
            className={`w-3.5 h-3.5 text-white shrink-0 ${
              reducedMotion ? '' : 'icon-ring-motion'
            }`}
          />
          <span>Call</span>
        </GlassButton>

        <GlassButton
          tone="whatsapp"
          size="sm"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="brightpeak-whatsapp-quiz-panel"
          aria-label={open ? 'Close WhatsApp inquiry' : 'Open WhatsApp inquiry'}
        >
          {open ? (
            <>
              <X className="w-4 h-4 shrink-0" />
              <span>Close</span>
            </>
          ) : (
            <>
              <WhatsAppGlyph
                className={`w-4 h-4 shrink-0 ${
                  reducedMotion ? '' : 'icon-ring-motion-delayed'
                }`}
              />
              <span className="whitespace-nowrap">WhatsApp</span>
            </>
          )}
        </GlassButton>
      </div>
    </div>
  );
}
