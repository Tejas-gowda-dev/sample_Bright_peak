import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import type { RoutePath } from '../data/siteData';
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
          aria-label="Quick 3-step WhatsApp inquiry"
          className="mb-3 w-[min(370px,calc(100vw-1.75rem))] max-h-[calc(100dvh-110px)] overflow-y-auto rounded-2xl bg-white border border-[#DCE8E4] shadow-[0_20px_54px_rgba(1,30,37,0.18)]"
        >
          {/* Compact Header */}
          <div className="sticky top-0 z-10 bg-white border-b border-[#DCE8E4] px-5 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#02998D] text-white shrink-0">
                <WhatsAppGlyph className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="font-[Sora] text-sm font-semibold text-[#011E25] truncate">
                  Quick Project Chat
                </p>
                <p className="text-[11.5px] text-[#607471] truncate">
                  3 taps · Replies on WhatsApp
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close quick inquiry"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#DCE8E4] text-[#607471] hover:text-[#011E25] hover:border-[#02998D] transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Shared 3-Step Quiz Engine in Compact Mode */}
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

      {/* Compact Floating Trigger */}
      <GlassButton
        tone="teal"
        size="sm"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="brightpeak-whatsapp-quiz-panel"
        aria-label={open ? 'Close quick inquiry quiz' : 'Open quick 3-step WhatsApp inquiry'}
      >
        {open ? (
          <X className="w-4 h-4 shrink-0" />
        ) : (
          <>
            <WhatsAppGlyph className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline whitespace-nowrap">Quick Quote</span>
          </>
        )}
      </GlassButton>
    </div>
  );
}
