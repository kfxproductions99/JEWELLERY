import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * StoryTimeline
 * -------------------------------------------------------------------------
 * Neutral, unbranded craftsmanship standards & boutique journey timeline.
 */
export const STORY = [
  {
    label: 'Stage 01',
    title: 'Design & Hand Sketching',
    copy: 'Every piece begins with balanced proportions — sketched to sit naturally on the hand, collarbone, or ear while catching light from every angle.',
  },
  {
    label: 'Stage 02',
    title: 'Hallmarked Purity & Stone Selection',
    copy: 'Each ornament is crafted in certified 18k and 22k gold, paired with hand-selected stones inspected individually for clarity, cut, and lustre.',
  },
  {
    label: 'Stage 03',
    title: 'Hand-Setting & Finishing',
    copy: 'Master artisans set every stone by hand and polish each filigree edge slowly, giving every ring, bangle, and bridal choker an heirloom finish.',
  },
  {
    label: 'Bespoke',
    title: 'Personalised Orders & Concierge',
    copy: 'From custom bridal sets to personalised sizing and gift engraving, our dedicated WhatsApp concierge guides every client from inquiry to insured delivery.',
  },
];

export default function StoryTimeline() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        '.timeline__progress',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: root, start: 'top 70%', end: 'bottom 70%', scrub: 0.6 },
        }
      );

      gsap.utils.toArray('.timeline-row', root).forEach((row) => {
        const q = gsap.utils.selector(row);
        gsap
          .timeline({
            scrollTrigger: { trigger: row, start: 'top 78%', toggleActions: 'play none none reverse' },
          })
          .fromTo(q('.timeline-row__dot'), { scale: 0.4, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.5, ease: 'back.out(2.2)' }, 0)
          .fromTo(q('.timeline-row__dot'), { '--dot-glow': 0 }, { '--dot-glow': 1, duration: 0.9, ease: 'power2.out' }, 0.1)
          .fromTo(q('.timeline-row__year'), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out' }, 0.05)
          .fromTo(
            q('.timeline-row__copy > *'),
            { autoAlpha: 0, y: 22 },
            { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12 },
            0.18
          );
      });
    }, root);

    return () => mm.revert();
  }, []);

  return (
    <div className="timeline" ref={rootRef}>
      <span className="timeline__progress" aria-hidden="true" />
      <ol className="timeline__list">
        {STORY.map((row) => (
          <li className="timeline-row" key={row.title}>
            <span className="timeline-row__dot" aria-hidden="true" />
            <div className={`timeline-row__year${/^\d{4}$/.test(row.label) ? '' : ' timeline-row__year--text'}`}>
              {row.label}
            </div>
            <div className="timeline-row__copy">
              <h3>{row.title}</h3>
              <p>{row.copy}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
