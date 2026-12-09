import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { CapabilityPreview, NavTarget } from '../data/siteData';
import { EditorialImage } from './EditorialImage';
import { GlassButton } from './ui/GlassButton';

interface CapabilityDrawerProps {
  preview: CapabilityPreview | null;
  onClose: () => void;
  onNavigate: (to: NavTarget, options?: { service?: string }) => void;
}

export function CapabilityDrawer({ preview, onClose, onNavigate }: CapabilityDrawerProps) {
  useEffect(() => {
    if (!preview) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [preview, onClose]);

  if (!preview) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="capability-drawer-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close architecture preview"
        onClick={onClose}
        className="fixed inset-0 bg-[#011E25]/65 cursor-default"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-2xl bg-white text-[#011E25] h-full overflow-y-auto border-l border-[#DCE8E4] flex flex-col">
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 sm:px-8 py-5 bg-white border-b border-[#DCE8E4]">
          <div className="text-xs font-medium text-[#607471] flex items-center gap-2">
            <span className="tabular-nums">{preview.index}</span>
            <span aria-hidden="true">/</span>
            <span>{preview.scopeLabel}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#DCE8E4] bg-white text-[#011E25] hover:border-[#02998D] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8 flex-1">
          <EditorialImage
            src={preview.image}
            alt={preview.imageAlt}
            aspectClass="aspect-[16/9]"
            className="rounded-md border border-[#DCE8E4]"
            priority
            fallbackTitle={preview.title}
          />

          <div>
            <p className="text-xs font-medium text-[#02998D] mb-2">
              {preview.category} · Architectural Blueprint
            </p>
            <h3
              id="capability-drawer-title"
              className="font-[Sora] text-2xl sm:text-3xl font-semibold tracking-tight text-[#011E25]"
            >
              {preview.title}
            </h3>
            <p className="mt-4 text-[15px] leading-relaxed text-[#607471]">
              {preview.architectureOverview}
            </p>
          </div>

          <div className="pt-6 border-t border-[#DCE8E4]">
            <h4 className="font-[Sora] text-sm font-semibold text-[#011E25] mb-4">
              Core Engineering Deliverables
            </h4>
            <ul className="space-y-3">
              {preview.deliverables.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-[#011E25] leading-relaxed"
                >
                  <span className="tabular-nums text-xs font-medium text-[#02998D] pt-0.5">
                    0{idx + 1}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-6 border-t border-[#DCE8E4]">
            <h4 className="font-[Sora] text-sm font-semibold text-[#011E25] mb-3">
              Reference Technology Stack
            </h4>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-[#607471]">
              {preview.stack.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-3">
                  <span>{tech}</span>
                  {idx < preview.stack.length - 1 && (
                    <span aria-hidden="true" className="text-[#DCE8E4]">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-[#DCE8E4] text-xs leading-relaxed text-[#607471]">
            Note: This entry is an editorial capability preview illustrating BrightPeak’s
            engineering architecture and deliverables rather than a fabricated client claim.
          </div>
        </div>

        <div className="sticky bottom-0 z-20 px-6 sm:px-8 py-5 bg-white border-t border-[#DCE8E4] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <span className="text-xs text-[#607471]">
            Aligned with {preview.relatedService}
          </span>
          <GlassButton
            tone="teal"
            onClick={() => {
              onClose();
              onNavigate('#quick-inquiry', { service: preview.relatedService });
            }}
          >
            <span>Discuss This Scope</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/glass:translate-x-0.5" />
          </GlassButton>
        </div>
      </div>
    </div>
  );
}
