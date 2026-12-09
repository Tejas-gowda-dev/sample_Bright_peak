import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import type { RoutePath } from '../data/siteData';
import type { CookiePreferences } from '../utils/cookieConsent';
import { GlassButton } from './ui/GlassButton';

interface CookieSettingsModalProps {
  open: boolean;
  hasSavedPreference: boolean;
  savedPreferences: CookiePreferences | null;
  onSave: (choices: { analytics: boolean; marketing: boolean }) => void;
  onClose: () => void;
  onNavigate: (to: RoutePath) => void;
}

export function CookieSettingsModal({
  open,
  hasSavedPreference,
  savedPreferences,
  onSave,
  onClose,
  onNavigate,
}: CookieSettingsModalProps) {
  const [analyticsEnabled, setAnalyticsEnabled] = useState<boolean>(
    savedPreferences?.analytics ?? true
  );
  const [marketingEnabled, setMarketingEnabled] = useState<boolean>(
    savedPreferences?.marketing ?? true
  );
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) {
      setAnalyticsEnabled(savedPreferences ? savedPreferences.analytics : true);
      setMarketingEnabled(savedPreferences ? savedPreferences.marketing : true);
    }
  }, [open, savedPreferences]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && hasSavedPreference) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, hasSavedPreference, onClose]);

  if (!open) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-settings-heading"
      aria-describedby="cookie-settings-description"
      className="fixed left-3.5 sm:left-6 bottom-3.5 sm:bottom-6 z-50 w-[min(436px,calc(100vw-1.75rem))] max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-[20px] bg-[#011E25] text-[#F2F8F6] border border-[#123640] shadow-[0_24px_64px_rgba(1,30,37,0.34)] p-5 sm:p-7"
    >
      {/* Header Row */}
      <div className="flex items-start justify-between gap-4">
        <h2
          id="cookie-settings-heading"
          className="font-[Sora] text-[1.45rem] sm:text-[1.6rem] font-semibold tracking-[-0.025em] leading-tight text-white"
        >
          Your privacy, your choice
        </h2>
        {hasSavedPreference && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cookie settings"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#17404B] text-[#9BB4B1] hover:text-white hover:border-[#02998D] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Introductory Explanation */}
      <p
        id="cookie-settings-description"
        className="mt-3.5 text-[14px] leading-[1.62] text-[#C8DBD8]"
      >
        We use essential storage to run this site. With your permission, we&apos;d also like to use
        analytics cookies to see how BrightPeak is used, and marketing cookies to measure our ads on
        Google and Meta.{' '}
        <a
          href="/privacy"
          onClick={(e) => {
            e.preventDefault();
            onClose();
            onNavigate('/privacy');
          }}
          className="text-[#38D3C4] underline underline-offset-4 hover:text-white transition-colors"
        >
          How we use cookies
        </a>
      </p>

      {/* Category Controls */}
      <div className="mt-5">
        <p className="font-[Sora] text-[13.5px] font-semibold text-white mb-3">
          Choose which cookies to allow
        </p>

        <div className="space-y-3">
          {/* Essential */}
          <div className="rounded-xl border border-[#17404B] bg-[#062831]/80 px-4 py-3.5 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="font-[Sora] text-[14.5px] font-semibold text-white">Essential</p>
              <p className="mt-1 text-[13px] leading-[1.5] text-[#B4CAC7]">
                Keep the site, exploration forms, WhatsApp routing, and this privacy choice working.
              </p>
            </div>
            <span className="text-[13px] font-semibold text-[#38D3C4] whitespace-nowrap shrink-0">
              Always on
            </span>
          </div>

          {/* Analytics */}
          <div className="rounded-xl border border-[#17404B] bg-[#062831]/80 px-4 py-3.5 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p id="cookie-analytics-label" className="font-[Sora] text-[14.5px] font-semibold text-white">
                Analytics
              </p>
              <p className="mt-1 text-[13px] leading-[1.5] text-[#B4CAC7]">
                Count visits and see which pages and services are most useful with Google Analytics.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={analyticsEnabled}
              aria-labelledby="cookie-analytics-label"
              onClick={() => setAnalyticsEnabled((prev) => !prev)}
              className={`relative inline-flex items-center w-12 h-7 rounded-full transition-colors duration-200 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38D3C4] ${
                analyticsEnabled ? 'bg-[#02998D]' : 'bg-[#173D47]'
              }`}
            >
              <span
                className={`inline-block w-5 h-5 rounded-full transition-transform duration-200 shadow-sm ${
                  analyticsEnabled
                    ? 'translate-x-6 bg-[#011E25]'
                    : 'translate-x-1 bg-[#8CA8A5]'
                }`}
              />
            </button>
          </div>

          {/* Marketing */}
          <div className="rounded-xl border border-[#17404B] bg-[#062831]/80 px-4 py-3.5 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p id="cookie-marketing-label" className="font-[Sora] text-[14.5px] font-semibold text-white">
                Marketing
              </p>
              <p className="mt-1 text-[13px] leading-[1.5] text-[#B4CAC7]">
                Measure our ads on Google and Meta and show them to businesses likely to be interested.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={marketingEnabled}
              aria-labelledby="cookie-marketing-label"
              onClick={() => setMarketingEnabled((prev) => !prev)}
              className={`relative inline-flex items-center w-12 h-7 rounded-full transition-colors duration-200 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38D3C4] ${
                marketingEnabled ? 'bg-[#02998D]' : 'bg-[#173D47]'
              }`}
            >
              <span
                className={`inline-block w-5 h-5 rounded-full transition-transform duration-200 shadow-sm ${
                  marketingEnabled
                    ? 'translate-x-6 bg-[#011E25]'
                    : 'translate-x-1 bg-[#8CA8A5]'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Action Buttons Row with Frosted Glass Pills */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-2">
        <GlassButton
          tone="dark"
          size="sm"
          onClick={() => onSave({ analytics: false, marketing: false })}
          className="w-full"
        >
          Reject all
        </GlassButton>
        <GlassButton
          tone="dark"
          size="sm"
          onClick={() =>
            onSave({ analytics: analyticsEnabled, marketing: marketingEnabled })
          }
          className="w-full"
        >
          Save choices
        </GlassButton>
        <GlassButton
          tone="teal"
          size="sm"
          onClick={() => onSave({ analytics: true, marketing: true })}
          className="w-full"
        >
          Accept all
        </GlassButton>
      </div>
    </div>
  );
}
