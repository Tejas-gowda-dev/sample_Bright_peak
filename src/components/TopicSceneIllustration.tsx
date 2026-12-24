import { memo } from 'react';
import { cn } from '../lib/utils';

interface TopicSceneIllustrationProps {
  topicId: string;
  caption?: string;
  className?: string;
}

/**
 * Custom architectural vector illustrations depicting the visual scenes
 * for each of BrightPeak's 4 Services and 8 Industries.
 */
export const TopicSceneIllustration = memo(function TopicSceneIllustration({
  topicId,
  caption,
  className,
}: TopicSceneIllustrationProps) {
  return (
    <figure
      className={cn(
        'relative overflow-hidden rounded-2xl bg-[#F2F8F6] p-5',
        className
      )}
    >
      <div className="w-full aspect-[16/9] flex items-center justify-center">
        {renderSceneSvg(topicId)}
      </div>
      {caption && (
        <figcaption className="mt-3 text-xs text-[#607471]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
});

function renderSceneSvg(id: string) {
  switch (id) {
    // 1. Web Design & Web Development: a laptop and phone showing a clean website
    case 'web-design-development':
      return (
        <svg viewBox="0 0 320 170" fill="none" className="w-full h-full" aria-hidden="true">
          {/* Laptop screen */}
          <rect x="38" y="22" width="186" height="112" rx="10" fill="#011E25" />
          <rect x="46" y="30" width="170" height="96" rx="6" fill="#FFFFFF" />
          {/* Website header inside laptop */}
          <rect x="56" y="38" width="32" height="6" rx="3" fill="#02998D" />
          <rect x="132" y="39" width="18" height="4" rx="2" fill="#DCE8E4" />
          <rect x="156" y="39" width="18" height="4" rx="2" fill="#DCE8E4" />
          <rect x="182" y="37" width="24" height="8" rx="4" fill="#02998D" />
          {/* Hero block inside laptop */}
          <rect x="56" y="54" width="84" height="10" rx="3" fill="#011E25" />
          <rect x="56" y="69" width="68" height="6" rx="3" fill="#607471" fillOpacity="0.45" />
          <rect x="56" y="83" width="44" height="12" rx="6" fill="#02998D" />
          <rect x="152" y="54" width="54" height="42" rx="6" fill="#F2F8F6" stroke="#C6DBD5" />
          {/* 3 feature cards inside laptop */}
          <rect x="56" y="103" width="46" height="16" rx="4" fill="#F2F8F6" />
          <rect x="108" y="103" width="46" height="16" rx="4" fill="#F2F8F6" />
          <rect x="160" y="103" width="46" height="16" rx="4" fill="#F2F8F6" />
          {/* Laptop base */}
          <path d="M24 134H238L228 144H34L24 134Z" fill="#013640" />
          {/* Phone showing mobile website */}
          <rect x="218" y="42" width="64" height="110" rx="12" fill="#011E25" stroke="#02998D" strokeWidth="2" />
          <rect x="224" y="52" width="52" height="90" rx="7" fill="#FFFFFF" />
          <rect x="231" y="60" width="24" height="5" rx="2.5" fill="#02998D" />
          <rect x="231" y="71" width="38" height="22" rx="4" fill="#F2F8F6" stroke="#C6DBD5" />
          <rect x="231" y="99" width="38" height="6" rx="3" fill="#011E25" />
          <rect x="231" y="109" width="28" height="5" rx="2.5" fill="#607471" fillOpacity="0.45" />
          <rect x="231" y="121" width="38" height="12" rx="6" fill="#02998D" />
        </svg>
      );

    // 2. Search Engine Optimization (SEO): search results & local map pin
    case 'seo':
      return (
        <svg viewBox="0 0 320 170" fill="none" className="w-full h-full" aria-hidden="true">
          {/* Search results browser card */}
          <rect x="34" y="20" width="194" height="130" rx="10" fill="#FFFFFF" stroke="#DCE8E4" strokeWidth="2" />
          {/* Search query bar */}
          <rect x="48" y="32" width="166" height="22" rx="11" fill="#F2F8F6" stroke="#02998D" strokeWidth="1.5" />
          <rect x="60" y="40" width="96" height="6" rx="3" fill="#011E25" />
          {/* #1 Highlighted Result */}
          <rect x="48" y="64" width="166" height="38" rx="7" fill="#02998D" fillOpacity="0.1" stroke="#02998D" />
          <rect x="58" y="72" width="30" height="6" rx="3" fill="#02998D" />
          <rect x="94" y="72" width="84" height="6" rx="3" fill="#011E25" />
          <rect x="58" y="84" width="124" height="5" rx="2.5" fill="#607471" fillOpacity="0.6" />
          {/* #2 Result */}
          <rect x="48" y="110" width="166" height="28" rx="6" fill="#F7FBFA" />
          <rect x="58" y="118" width="92" height="5" rx="2.5" fill="#607471" fillOpacity="0.4" />
          <rect x="58" y="127" width="116" height="4" rx="2" fill="#DCE8E4" />
          {/* Local Map Pin Card + Magnifying Glass */}
          <rect x="208" y="34" width="78" height="86" rx="10" fill="#011E25" />
          <path
            d="M247 52C236.5 52 228 60.5 228 71C228 84.5 247 102 247 102C247 102 266 84.5 266 71C266 60.5 257.5 52 247 52Z"
            fill="#02998D"
          />
          <circle cx="247" cy="71" r="7" fill="#FFFFFF" />
          {/* Magnifier lens overlapping */}
          <circle cx="192" cy="108" r="24" fill="#FFFFFF" fillOpacity="0.88" stroke="#011E25" strokeWidth="4" />
          <line x1="210" y1="125" x2="228" y2="143" stroke="#02998D" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );

    // 3. UI/UX Design: Component canvas, palette tokens & mobile prototype
    case 'ui-ux-design':
      return (
        <svg viewBox="0 0 320 170" fill="none" className="w-full h-full" aria-hidden="true">
          {/* Artboard frame */}
          <rect x="30" y="20" width="176" height="128" rx="10" fill="#FFFFFF" stroke="#8BC5B9" strokeWidth="1.8" />
          {/* Header & grids */}
          <rect x="44" y="34" width="64" height="8" rx="4" fill="#011E25" />
          <rect x="164" y="34" width="28" height="8" rx="4" fill="#02998D" />
          <rect x="44" y="52" width="148" height="36" rx="6" fill="#F2F8F6" stroke="#8BC5B9" />
          <rect x="56" y="62" width="76" height="7" rx="3.5" fill="#011E25" />
          <rect x="56" y="74" width="52" height="5" rx="2.5" fill="#02998D" />
          <rect x="44" y="98" width="68" height="36" rx="6" fill="#011E25" />
          <circle cx="62" cy="116" r="8" fill="#02998D" />
          <rect x="76" y="110" width="26" height="5" rx="2.5" fill="#F2F8F6" />
          <rect x="76" y="119" width="20" height="4" rx="2" fill="#8BC5B9" />
          <rect x="122" y="98" width="70" height="36" rx="6" fill="#F2F8F6" stroke="#8BC5B9" />
          <rect x="132" y="109" width="48" height="6" rx="3" fill="#011E25" />
          <rect x="132" y="120" width="32" height="5" rx="2.5" fill="#02998D" />
          {/* Floating Color & Token Inspector */}
          <rect x="218" y="30" width="72" height="110" rx="12" fill="#011E25" stroke="#02998D" strokeWidth="1.8" />
          <rect x="230" y="44" width="48" height="16" rx="4" fill="#F2F8F6" />
          <rect x="230" y="68" width="48" height="16" rx="4" fill="#02998D" />
          <rect x="230" y="92" width="48" height="16" rx="4" fill="#8BC5B9" />
          <rect x="230" y="116" width="32" height="8" rx="4" fill="#02998D" fillOpacity="0.45" />
        </svg>
      );

    // 4. eCommerce Solutions: Storefront grid + checkout card
    case 'ecommerce-solutions':
      return (
        <svg viewBox="0 0 320 170" fill="none" className="w-full h-full" aria-hidden="true">
          {/* Storefront window */}
          <rect x="30" y="20" width="176" height="128" rx="10" fill="#FFFFFF" stroke="#8BC5B9" strokeWidth="1.8" />
          <rect x="44" y="32" width="148" height="16" rx="5" fill="#F2F8F6" />
          <rect x="52" y="37" width="42" height="6" rx="3" fill="#011E25" />
          <rect x="152" y="36" width="32" height="8" rx="4" fill="#02998D" />
          {/* Product Cards */}
          <rect x="44" y="58" width="68" height="76" rx="7" fill="#F2F8F6" stroke="#8BC5B9" />
          <rect x="52" y="66" width="52" height="34" rx="5" fill="#FFFFFF" />
          <circle cx="78" cy="83" r="10" fill="#02998D" fillOpacity="0.85" />
          <rect x="52" y="108" width="36" height="5" rx="2.5" fill="#011E25" />
          <rect x="52" y="118" width="52" height="9" rx="4.5" fill="#02998D" />
          <rect x="124" y="58" width="68" height="76" rx="7" fill="#F2F8F6" stroke="#8BC5B9" />
          <rect x="132" y="66" width="52" height="34" rx="5" fill="#FFFFFF" />
          <rect x="148" y="74" width="20" height="18" rx="4" fill="#011E25" />
          <rect x="132" y="108" width="36" height="5" rx="2.5" fill="#011E25" />
          <rect x="132" y="118" width="52" height="9" rx="4.5" fill="#011E25" />
          {/* Express Checkout Card */}
          <rect x="218" y="32" width="72" height="106" rx="12" fill="#011E25" stroke="#02998D" strokeWidth="1.8" />
          <rect x="230" y="46" width="48" height="8" rx="4" fill="#8BC5B9" />
          <rect x="230" y="62" width="48" height="26" rx="5" fill="#02998D" fillOpacity="0.22" stroke="#02998D" />
          <rect x="238" y="72" width="32" height="6" rx="3" fill="#F2F8F6" />
          <rect x="230" y="98" width="48" height="14" rx="7" fill="#02998D" />
          <rect x="238" y="119" width="32" height="5" rx="2.5" fill="#8BC5B9" fillOpacity="0.6" />
        </svg>
      );

    // 5. Google & Meta Ads / Domain, Hosting & Ongoing Support
    case 'google-meta-ads':
    case 'domain-hosting-support':
    case 'ads-management':
    case 'digital-support':
      return (
        <svg viewBox="0 0 320 170" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="34" y="20" width="184" height="128" rx="10" fill="#FFFFFF" stroke="#8BC5B9" strokeWidth="2" />
          <rect x="48" y="32" width="156" height="22" rx="11" fill="#F2F8F6" stroke="#02998D" strokeWidth="1.5" />
          <rect x="57" y="38" width="10" height="10" rx="2.5" fill="#02998D" />
          <rect x="74" y="40" width="96" height="6" rx="3" fill="#011E25" />
          <rect x="48" y="64" width="156" height="32" rx="6" fill="#011E25" />
          <circle cx="62" cy="80" r="4" fill="#8BC5B9" />
          <circle cx="74" cy="80" r="4" fill="#02998D" />
          <rect x="90" y="77" width="84" height="6" rx="3" fill="#F2F8F6" fillOpacity="0.85" />
          <rect x="48" y="104" width="156" height="32" rx="6" fill="#F2F8F6" stroke="#8BC5B9" />
          <circle cx="62" cy="120" r="4" fill="#02998D" />
          <rect x="76" y="117" width="92" height="6" rx="3" fill="#011E25" />
          <rect x="204" y="34" width="82" height="100" rx="12" fill="#011E25" stroke="#02998D" strokeWidth="2" />
          <path
            d="M245 50L265 58V76C265 90 256 101 245 106C234 101 225 90 225 76V58L245 50Z"
            fill="#02998D"
          />
          <path
            d="M238 78L243 83L253 72"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="221" y="114" width="48" height="8" rx="4" fill="#8BC5B9" fillOpacity="0.35" />
        </svg>
      );

    // 6. Website Redesign: Before / After browser comparison
    case 'website-redesign':
      return (
        <svg viewBox="0 0 320 170" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="26" y="32" width="114" height="106" rx="10" fill="#F2F8F6" stroke="#C6DBD5" strokeWidth="1.5" />
          <rect x="40" y="46" width="54" height="7" rx="3.5" fill="#9BB5AE" />
          <rect x="40" y="61" width="86" height="22" rx="4" fill="#DCE8E4" />
          <rect x="40" y="91" width="40" height="32" rx="4" fill="#DCE8E4" />
          <rect x="86" y="91" width="40" height="32" rx="4" fill="#DCE8E4" />
          <path d="M148 85H172M166 78L173 85L166 92" stroke="#02998D" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="180" y="22" width="114" height="126" rx="12" fill="#FFFFFF" stroke="#02998D" strokeWidth="2" />
          <rect x="194" y="36" width="38" height="6" rx="3" fill="#02998D" />
          <rect x="256" y="35" width="24" height="8" rx="4" fill="#011E25" />
          <rect x="194" y="52" width="86" height="32" rx="6" fill="#011E25" />
          <rect x="204" y="62" width="50" height="5" rx="2.5" fill="#FFFFFF" />
          <rect x="204" y="72" width="34" height="5" rx="2.5" fill="#8BC5B9" />
          <rect x="194" y="92" width="40" height="40" rx="6" fill="#F2F8F6" />
          <rect x="240" y="92" width="40" height="40" rx="6" fill="#F2F8F6" />
        </svg>
      );

    // 7. Website Maintenance: Health checks & uptime shield
    case 'website-maintenance':
      return (
        <svg viewBox="0 0 320 170" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="34" y="22" width="184" height="126" rx="12" fill="#FFFFFF" stroke="#C6DBD5" strokeWidth="2" />
          <rect x="50" y="38" width="152" height="24" rx="6" fill="#F2F8F6" />
          <circle cx="66" cy="50" r="6" fill="#02998D" />
          <rect x="80" y="47" width="86" height="6" rx="3" fill="#011E25" />
          <rect x="50" y="72" width="152" height="24" rx="6" fill="#F2F8F6" />
          <circle cx="66" cy="84" r="6" fill="#02998D" />
          <rect x="80" y="81" width="102" height="6" rx="3" fill="#011E25" />
          <rect x="50" y="106" width="152" height="24" rx="6" fill="#F2F8F6" />
          <circle cx="66" cy="118" r="6" fill="#02998D" />
          <rect x="80" y="115" width="76" height="6" rx="3" fill="#011E25" />
          <rect x="206" y="40" width="80" height="90" rx="14" fill="#011E25" stroke="#02998D" strokeWidth="2" />
          <path d="M246 56L264 63V79C264 90 256 100 246 104C236 100 228 90 228 79V63L246 56Z" fill="#02998D" />
          <path d="M239 80L244 85L254 74" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    // 8. WhatsApp Business & Lead Routing: Chat flow + instant routing
    case 'whatsapp-lead-routing':
      return (
        <svg viewBox="0 0 320 170" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="36" y="20" width="118" height="130" rx="14" fill="#011E25" stroke="#02998D" strokeWidth="2" />
          <rect x="46" y="34" width="98" height="24" rx="8" fill="#02998D" />
          <rect x="56" y="43" width="62" height="6" rx="3" fill="#FFFFFF" />
          <rect x="46" y="68" width="82" height="28" rx="8" fill="#0D333C" />
          <rect x="56" y="79" width="58" height="6" rx="3" fill="#8BC5B9" />
          <rect x="62" y="106" width="82" height="28" rx="8" fill="#F2F8F6" />
          <rect x="72" y="117" width="60" height="6" rx="3" fill="#011E25" />
          <path d="M162 85H194M188 78L195 85L188 92" stroke="#02998D" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="202" y="32" width="84" height="44" rx="10" fill="#FFFFFF" stroke="#02998D" strokeWidth="1.8" />
          <circle cx="220" cy="54" r="7" fill="#02998D" />
          <rect x="234" y="51" width="40" height="6" rx="3" fill="#011E25" />
          <rect x="202" y="92" width="84" height="44" rx="10" fill="#F2F8F6" stroke="#C6DBD5" strokeWidth="1.8" />
          <circle cx="220" cy="114" r="7" fill="#011E25" />
          <rect x="234" y="111" width="40" height="6" rx="3" fill="#011E25" />
        </svg>
      );

    // INDUSTRY 1: Business — professional meeting / modern office
    case 'business':
      return (
        <svg viewBox="0 0 320 170" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="36" y="22" width="248" height="126" rx="12" fill="#FFFFFF" stroke="#DCE8E4" strokeWidth="2" />
          <rect x="54" y="38" width="110" height="64" rx="6" fill="#F2F8F6" stroke="#02998D" strokeWidth="1.5" />
          <rect x="66" y="50" width="56" height="8" rx="4" fill="#011E25" />
          <rect x="66" y="64" width="84" height="5" rx="2.5" fill="#607471" fillOpacity="0.5" />
          <rect x="66" y="76" width="44" height="14" rx="7" fill="#02998D" />
          <rect x="180" y="38" width="86" height="28" rx="6" fill="#011E25" />
          <rect x="192" y="48" width="48" height="6" rx="3" fill="#FFFFFF" />
          <rect x="180" y="74" width="86" height="28" rx="6" fill="#F2F8F6" stroke="#C6DBD5" />
          <rect x="54" y="114" width="212" height="18" rx="6" fill="#F7FBFA" />
        </svg>
      );

    // INDUSTRY 2: Real Estate — modern apartment building & house exterior
    case 'real-estate':
      return (
        <svg viewBox="0 0 320 170" fill="none" className="w-full h-full" aria-hidden="true">
          <line x1="28" y1="144" x2="292" y2="144" stroke="#011E25" strokeWidth="2.5" />
          {/* Tall modern apartment tower */}
          <rect x="58" y="24" width="76" height="120" rx="4" fill="#011E25" />
          <rect x="70" y="38" width="18" height="14" rx="2" fill="#38D3C4" />
          <rect x="100" y="38" width="18" height="14" rx="2" fill="#FFFFFF" fillOpacity="0.85" />
          <rect x="70" y="60" width="18" height="14" rx="2" fill="#FFFFFF" fillOpacity="0.85" />
          <rect x="100" y="60" width="18" height="14" rx="2" fill="#38D3C4" />
          <rect x="70" y="82" width="18" height="14" rx="2" fill="#38D3C4" />
          <rect x="100" y="82" width="18" height="14" rx="2" fill="#FFFFFF" fillOpacity="0.85" />
          <rect x="84" y="116" width="24" height="28" rx="2" fill="#02998D" />
          {/* Modern house exterior + map pin */}
          <path d="M158 84L204 52L250 84V144H158V84Z" fill="#FFFFFF" stroke="#011E25" strokeWidth="2.5" />
          <rect x="176" y="96" width="24" height="22" rx="3" fill="#F2F8F6" stroke="#02998D" strokeWidth="2" />
          <rect x="212" y="98" width="22" height="46" rx="2" fill="#02998D" />
        </svg>
      );

    // INDUSTRY 3: Sports — cricket/football ground & turf booking
    case 'sports':
      return (
        <svg viewBox="0 0 320 170" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="36" y="24" width="248" height="122" rx="14" fill="#02998D" fillOpacity="0.14" stroke="#02998D" strokeWidth="2" />
          <line x1="160" y1="24" x2="160" y2="146" stroke="#02998D" strokeWidth="2" />
          <circle cx="160" cy="85" r="26" stroke="#02998D" strokeWidth="2" fill="#FFFFFF" fillOpacity="0.6" />
          <rect x="36" y="58" width="28" height="54" stroke="#02998D" strokeWidth="2" />
          <rect x="256" y="58" width="28" height="54" stroke="#02998D" strokeWidth="2" />
          <circle cx="160" cy="85" r="9" fill="#011E25" />
        </svg>
      );

    // INDUSTRY 4: Healthcare — clinic reception & appointment card
    case 'healthcare':
      return (
        <svg viewBox="0 0 320 170" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="44" y="24" width="232" height="122" rx="12" fill="#FFFFFF" stroke="#DCE8E4" strokeWidth="2" />
          <circle cx="96" cy="85" r="30" fill="#F2F8F6" stroke="#02998D" strokeWidth="2" />
          <rect x="91" y="69" width="10" height="32" rx="3" fill="#02998D" />
          <rect x="80" y="80" width="32" height="10" rx="3" fill="#02998D" />
          <rect x="144" y="48" width="106" height="12" rx="4" fill="#011E25" />
          <rect x="144" y="68" width="84" height="8" rx="4" fill="#607471" fillOpacity="0.45" />
          <rect x="144" y="86" width="106" height="34" rx="8" fill="#F2F8F6" stroke="#02998D" />
          <rect x="156" y="98" width="54" height="10" rx="5" fill="#02998D" />
        </svg>
      );

    // INDUSTRY 5: Food — appetising plated meal & online menu card
    case 'food':
      return (
        <svg viewBox="0 0 320 170" fill="none" className="w-full h-full" aria-hidden="true">
          <circle cx="114" cy="88" r="52" fill="#FFFFFF" stroke="#011E25" strokeWidth="2.5" />
          <circle cx="114" cy="88" r="36" fill="#F2F8F6" stroke="#02998D" strokeWidth="2" />
          <circle cx="104" cy="82" r="11" fill="#02998D" />
          <circle cx="126" cy="94" r="9" fill="#011E25" />
          <rect x="184" y="34" width="96" height="104" rx="10" fill="#FFFFFF" stroke="#DCE8E4" strokeWidth="2" />
          <rect x="198" y="48" width="48" height="7" rx="3.5" fill="#011E25" />
          <rect x="198" y="64" width="68" height="16" rx="4" fill="#F2F8F6" />
          <rect x="198" y="86" width="68" height="16" rx="4" fill="#F2F8F6" />
          <rect x="198" y="110" width="68" height="16" rx="8" fill="#02998D" />
        </svg>
      );

    // INDUSTRY 6: Education — classroom & laptop course portal
    case 'education':
      return (
        <svg viewBox="0 0 320 170" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="46" y="24" width="228" height="122" rx="12" fill="#FFFFFF" stroke="#DCE8E4" strokeWidth="2" />
          <path d="M160 44L214 66L160 88L106 66L160 44Z" fill="#011E25" />
          <path d="M126 78V104C126 112 142 118 160 118C178 118 194 112 194 104V78" stroke="#02998D" strokeWidth="3" />
          <line x1="208" y1="68" x2="208" y2="104" stroke="#02998D" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    // INDUSTRY 7: E-commerce — parcel with phone showing shopping app & UPI
    case 'ecommerce':
      return (
        <svg viewBox="0 0 320 170" fill="none" className="w-full h-full" aria-hidden="true">
          {/* Parcel box */}
          <rect x="48" y="48" width="108" height="90" rx="8" fill="#F2F8F6" stroke="#011E25" strokeWidth="2.5" />
          <line x1="48" y1="76" x2="156" y2="76" stroke="#011E25" strokeWidth="2" />
          <rect x="90" y="48" width="24" height="44" fill="#02998D" fillOpacity="0.35" />
          {/* Phone with shopping bag & UPI button */}
          <rect x="176" y="22" width="90" height="126" rx="14" fill="#011E25" />
          <rect x="183" y="31" width="76" height="108" rx="8" fill="#FFFFFF" />
          <rect x="193" y="43" width="56" height="44" rx="6" fill="#F2F8F6" stroke="#02998D" strokeWidth="1.5" />
          <rect x="193" y="96" width="56" height="14" rx="7" fill="#02998D" />
          <rect x="193" y="116" width="40" height="6" rx="3" fill="#DCE8E4" />
        </svg>
      );

    // INDUSTRY 8: Beauty — salon interior arch mirror & skincare bottles
    case 'beauty':
    default:
      return (
        <svg viewBox="0 0 320 170" fill="none" className="w-full h-full" aria-hidden="true">
          {/* Arch salon mirror */}
          <path
            d="M84 142V66C84 41.7 103.7 22 128 22C152.3 22 172 41.7 172 66V142H84Z"
            fill="#FFFFFF"
            stroke="#02998D"
            strokeWidth="2.5"
          />
          {/* Skincare bottles */}
          <rect x="192" y="74" width="32" height="68" rx="8" fill="#011E25" />
          <rect x="200" y="60" width="16" height="14" rx="3" fill="#02998D" />
          <rect x="234" y="92" width="34" height="50" rx="8" fill="#F2F8F6" stroke="#011E25" strokeWidth="2" />
          <rect x="243" y="80" width="16" height="12" rx="3" fill="#02998D" />
        </svg>
      );
  }
}
