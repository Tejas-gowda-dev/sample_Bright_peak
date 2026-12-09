import { useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../animations/gsapSetup';
import { GlassButton } from '../ui/GlassButton';

interface LetsTalkRevealSectionProps {
  reducedMotion: boolean;
}

const REVEAL_LINES: { text: string; accentLastDot?: boolean }[] = [
  { text: "Let's talk" },
  { text: 'about your' },
  { text: 'project.', accentLastDot: true },
];

export function LetsTalkRevealSection({ reducedMotion }: LetsTalkRevealSectionProps) {
  const wrapperRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (reducedMotion || !wrapperRef.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: 'top 65%',
          end: 'bottom 88%',
          scrub: 0.55,
        },
      });

      // Curtain-uncover vertical emergence as the section above rises away
      tl.fromTo(
        '.lets-talk-stage',
        { y: 52, scale: 0.95 },
        { y: 0, scale: 1, duration: 0.35, ease: 'none' },
        0
      );

      // Sequential word-by-word / character-by-character scroll-scrubbed illumination
      tl.fromTo(
        '.lets-talk-char',
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.035,
          duration: 0.25,
          ease: 'none',
        },
        0.08
      );

      // Reveal the Book a Free Exploration Call jump control right as the final word illuminates
      tl.fromTo(
        '.lets-talk-cue',
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.25, ease: 'none' },
        0.78
      );
    },
    { scope: wrapperRef, dependencies: [reducedMotion] }
  );

  const handleJumpToCall = () => {
    const target = document.getElementById('contact-cta');
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      ref={wrapperRef}
      aria-labelledby="lets-talk-heading"
      className={`relative z-10 bg-white text-[#011E25] border-b border-[#DCE8E4] ${
        reducedMotion ? 'py-20 sm:py-32' : 'min-h-[120vh] sm:min-h-[165vh]'
      }`}
    >
      {/* Subtle Top Curtain Shadow Cast by Section Above */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-[#011E25]/[0.06] to-transparent"
      />

      <div
        className={
          reducedMotion
            ? 'max-w-[1280px] mx-auto px-4 sm:px-8 flex flex-col items-center justify-center text-center'
            : 'sticky top-[74px] sm:top-[88px] h-[calc(100dvh-74px)] sm:h-[calc(100dvh-88px)] max-w-[1280px] mx-auto px-4 sm:px-8 flex flex-col items-center justify-center text-center'
        }
      >
        <div className="lets-talk-stage w-full flex flex-col items-center">
          <h2
            id="lets-talk-heading"
            aria-label="Let's talk about your project."
            className="font-[Sora] font-semibold tracking-[-0.04em] leading-[1.04] text-[clamp(2.35rem,9.6vw,8.5rem)] text-[#011E25] select-none"
          >
            {REVEAL_LINES.map((line, lineIdx) => {
              const words = line.text.split(' ');
              return (
                <span key={line.text} className="block">
                  {words.map((word, wordIdx) => (
                    <span
                      key={`${lineIdx}-${wordIdx}`}
                      aria-hidden="true"
                      className={`inline-block whitespace-nowrap ${
                        wordIdx < words.length - 1 ? 'mr-[0.26em]' : ''
                      }`}
                    >
                      {Array.from(word).map((char, charIdx) => {
                        const isFinalAccentDot =
                          line.accentLastDot &&
                          wordIdx === words.length - 1 &&
                          charIdx === word.length - 1 &&
                          char === '.';

                        return (
                          <span
                            key={`${lineIdx}-${wordIdx}-${charIdx}`}
                            className={`lets-talk-char inline-block ${
                              isFinalAccentDot ? 'text-[#02998D]' : 'text-[#011E25]'
                            }`}
                          >
                            {char}
                          </span>
                        );
                      })}
                    </span>
                  ))}
                </span>
              );
            })}
          </h2>

          {/* Smooth Continuation Trigger into Book a Free Exploration Call */}
          <div className="lets-talk-cue mt-10 sm:mt-12 flex flex-col items-center gap-4">
            <GlassButton tone="teal" onClick={handleJumpToCall}>
              <span>Book a Free Exploration Call</span>
              <ChevronDown className="w-4 h-4 text-white transition-transform duration-200 group-hover/glass:translate-y-0.5" />
            </GlassButton>
          </div>
        </div>
      </div>
    </section>
  );
}
