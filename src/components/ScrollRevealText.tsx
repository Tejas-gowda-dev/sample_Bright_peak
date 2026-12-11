import { Fragment, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, EASE_REVEAL } from '../animations/gsapSetup';

interface ScrollRevealTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  id?: string;
  className?: string;
  /** 'reveal' lifts words out of a 3D mask on enter; 'scrub' illuminates words progressively with scroll */
  mode?: 'reveal' | 'scrub';
  reducedMotion?: boolean;
}

/**
 * Editorial word-level scroll typography animation.
 * Preserves real whitespace characters between words so browsers wrap lines naturally on all screen sizes
 * and copy-paste always includes spaces.
 */
export function ScrollRevealText({
  text,
  as: Tag = 'h2',
  id,
  className = '',
  mode = 'reveal',
  reducedMotion = false,
}: ScrollRevealTextProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const words = text.trim().split(/\s+/);

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;

      if (mode === 'scrub') {
        gsap.fromTo(
          '.srt-word',
          { opacity: 0.24, y: 6 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.06,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 84%',
              end: 'bottom 52%',
              scrub: 0.65,
            },
          }
        );
      } else {
        gsap.from('.srt-word', {
          yPercent: 105,
          rotateX: -18,
          opacity: 0,
          duration: 0.72,
          stagger: 0.032,
          ease: EASE_REVEAL,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 86%',
            once: true,
          },
        });
      }
    },
    { scope: containerRef, dependencies: [reducedMotion, mode, text] }
  );

  return (
    <div ref={containerRef} className="scroll-3d-wrap max-w-full">
      <Tag id={id} className={`break-words ${className}`} aria-label={text}>
        {words.map((word, idx) => (
          <Fragment key={`${word}-${idx}`}>
            <span
              aria-hidden="true"
              className={`inline-block align-bottom ${
                mode === 'reveal' ? 'overflow-hidden pb-[0.08em] -mb-[0.08em]' : ''
              }`}
            >
              <span className="srt-word inline-block origin-bottom">{word}</span>
            </span>
            {idx < words.length - 1 ? ' ' : ''}
          </Fragment>
        ))}
      </Tag>
    </div>
  );
}
