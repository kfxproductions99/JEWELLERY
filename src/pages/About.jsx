import SectionReveal from '../components/SectionReveal.jsx';
import JewelleryImage from '../components/JewelleryImage.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';
import { IMAGES } from '../data/images.js';
import StoryTimeline from '../components/StoryTimeline.jsx';

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="label">Craftsmanship</p>
          <h1>Slow jewellery, made to last generations.</h1>
          <p>
            Every ornament in this collection is guided by a simple principle: fine
            jewellery should be crafted as thoughtfully as it is worn — built for real
            goldsmithing precision, lasting comfort, and timeless beauty.
          </p>
        </div>
      </section>

      {/* ---------------- MISSION / CRAFTSMANSHIP BLOCKS ---------------- */}
      <section className="section section--tight">
        <div className="wrap" style={{ display: 'grid', gap: 'clamp(4rem, 8vw, 7rem)' }}>
          <div className="story-block">
            <SectionReveal as="div" className="story-block__media" direction="left">
              <JewelleryImage image={IMAGES.OurStory[0]} priority />
            </SectionReveal>
            <SectionReveal as="div" className="story-block__copy" direction="right">
              <p className="label">Philosophy</p>
              <h2>Heirlooms, not fleeting trends</h2>
              <p>
                Each collection is curated around enduring silhouettes — bridal chokers,
                kadas, jhumkas, and solitaire rings crafted to be cherished for decades,
                resized when needed, and passed down with pride.
              </p>
            </SectionReveal>
          </div>

          <div className="story-block story-block--reverse">
            <SectionReveal as="div" className="story-block__media" direction="right">
              <JewelleryImage image={IMAGES.Earrings[1]} />
            </SectionReveal>
            <SectionReveal as="div" className="story-block__copy" direction="left">
              <p className="label">Hand-Setting</p>
              <h2>Every stone, set with care</h2>
              <p>
                From delicate pavé bands to traditional pearl-drop jhumkas, skilled
                setters align each stone by hand so every piece catches studio and
                evening light effortlessly.
              </p>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* ---------------- TIMELINE ---------------- */}
      <section className="section section--deep section--glow">
        <div className="wrap">
          <SectionReveal as="div" className="section-head" direction="up">
            <div className="section-head__title-wrap">
              <p className="label">Atelier Standard</p>
              <h2>From Sketch to Finish</h2>
            </div>
            <p>Four stages behind every gold and stone ornament presented in this showcase.</p>
          </SectionReveal>

          <StoryTimeline />

          <div className="section-wa">
            <WhatsAppButton
              label="Speak with a Jewellery Specialist"
              message="Assalam-o-Alaikum, I would like to learn more about custom orders and gold purity."
            />
          </div>
        </div>
      </section>
    </>
  );
}
