import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import HeroScene from '../components/HeroScene.jsx';
import SectionReveal from '../components/SectionReveal.jsx';
import ProductCard from '../components/ProductCard.jsx';
import JewelleryImage from '../components/JewelleryImage.jsx';
import Testimonials from '../components/Testimonials.jsx';
import Newsletter from '../components/Newsletter.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';
import { BESTSELLER_IDS, getProductById } from '../data/products.js';
import { IMAGES } from '../data/images.js';
import { useStaggerReveal } from '../hooks/useScrollReveal.js';
import { useIntroDone } from '../lib/introState.js';
import { WHATSAPP_DISPLAY_NUMBER } from '../lib/whatsapp.js';

const BESTSELLERS = BESTSELLER_IDS.map(getProductById).filter(Boolean);

const EXPLORE_COLLECTIONS = [
  {
    name: 'Rings',
    eyebrow: 'Signature Edit',
    copy: 'Solitaires, floral gold rings & stacking bands.',
    image: IMAGES.Rings[0],
    layout: 'explore-card--featured',
  },
  {
    name: 'Necklaces',
    eyebrow: 'Bridal & Festive',
    copy: 'Chokers, coin sets & heirloom pendants.',
    image: IMAGES.Necklaces[0],
    layout: 'explore-card--tall',
  },
  {
    name: 'Earrings',
    eyebrow: 'Articulated Drops',
    copy: 'Ruby pearl jhumkas & emerald drops.',
    image: IMAGES.Earrings[2],
    layout: 'explore-card--tall',
  },
  {
    name: 'Bangles',
    eyebrow: 'Handcrafted',
    copy: 'Stone-set floral bangles & antique kadas.',
    image: IMAGES.Bangles[0],
    layout: '',
  },
  {
    name: 'Bracelets',
    eyebrow: 'Everyday Luxe',
    copy: 'Delicate link & diamond-cut bracelets.',
    image: IMAGES.Bracelets[0],
    layout: '',
  },
  {
    name: 'Chains',
    eyebrow: 'Fine Gold',
    copy: 'Rope links, beadwork & solitaire pendants.',
    image: IMAGES.Chains[0],
    layout: '',
  },
];

export default function Home() {
  const railRef = useStaggerReveal({ stagger: 0.1 });
  const exploreRef = useStaggerReveal({ stagger: 0.1, distance: 36 });
  const heroRef = useRef(null);
  const introDone = useIntroDone();

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = gsap.context(() => {
      const items = '.hero__eyebrow, .hero__title, .hero__sub, .hero__cta, .hero__scroll-cue';
      if (!introDone) {
        gsap.set(items, { autoAlpha: 0, y: 28 });
        return;
      }
      gsap.fromTo(
        items,
        { autoAlpha: 0, y: 28 },
        { autoAlpha: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: 0.12, delay: 0.45 }
      );
    }, heroRef);
    return () => ctx.revert();
  }, [introDone]);

  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="hero" ref={heroRef}>
        <HeroScene />
        <div className="hero__content wrap">
          <p className="label hero__eyebrow">Handcrafted Fine Jewellery</p>
          <h1 className="hero__title">
            Jewellery made to be <span className="gold-text">carried forward.</span>
          </h1>
          <p className="hero__sub">
            Timeless 18k and 22k gold ornaments, bridal chokers, and diamond solitaires —
            crafted for refined elegance and heirloom permanence.
          </p>
          <div className="hero__cta">
            <Link to="/shop" className="btn btn--solid">Explore the Collection</Link>
            <Link to="/about" className="btn">Our Craftsmanship</Link>
            <WhatsAppButton
              label="Inquire on WhatsApp"
              message="Assalam-o-Alaikum, I would like to explore your jewellery collection."
            />
          </div>
        </div>
        <div className="hero__scroll-cue">
          <div className="hero__scroll-line"><span /></div>
          Scroll
        </div>
      </section>

      {/* ---------------- EXPLORE COLLECTIONS ---------------- */}
      <section className="section section--deep section--glow explore-section" id="explore">
        <div className="wrap">
          <SectionReveal as="div" className="section-head" direction="up">
            <div className="section-head__title-wrap">
              <p className="label">Explore Collections</p>
              <h2>Curated by Silhouette &amp; Craft</h2>
            </div>
            <p>
              Six signature categories designed around proportion, luminosity, and enduring
              wearability — from statement bridal sets to everyday gold essentials.
            </p>
          </SectionReveal>

          <div className="explore-grid" ref={exploreRef}>
            {EXPLORE_COLLECTIONS.map((c) => (
              <Link
                to={`/shop?category=${encodeURIComponent(c.name)}`}
                className={`explore-card ${c.layout}`.trim()}
                key={c.name}
              >
                <div className="explore-card__media">
                  <JewelleryImage image={c.image} alt={`${c.name} — ${c.image.alt}`} />
                </div>
                <div className="explore-card__content">
                  <div className="explore-card__meta">
                    <span className="explore-card__eyebrow">{c.eyebrow}</span>
                    <h3 className="explore-card__title">{c.name}</h3>
                    <p className="explore-card__sub">{c.copy}</p>
                  </div>
                  <span className="explore-card__arrow">Explore →</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="section-wa">
            <WhatsAppButton
              label="Explore Custom Designs on WhatsApp"
              sub={WHATSAPP_DISPLAY_NUMBER}
              message="Assalam-o-Alaikum, I would like guidance choosing a piece from your collections."
            />
          </div>
        </div>
      </section>

      {/* ---------------- BESTSELLERS ---------------- */}
      <section className="section section--tight">
        <div className="wrap">
          <SectionReveal as="div" className="section-head" direction="up">
            <div className="section-head__title-wrap">
              <p className="label">Most Requested</p>
              <h2>Signature Bestsellers</h2>
            </div>
            <p>Our most sought-after rings, jhumkas, kadas, and bridal necklace sets in PKR.</p>
          </SectionReveal>
          <div className="rail" ref={railRef}>
            {BESTSELLERS.map((p) => (
              <ProductCard product={p} key={p.id} />
            ))}
          </div>

          <div className="section-wa">
            <WhatsAppButton
              label="Order a Bestseller via WhatsApp"
              message="Assalam-o-Alaikum, I would like to inquire about your bestselling jewellery pieces."
            />
          </div>
        </div>
      </section>

      {/* ---------------- CRAFTSMANSHIP TEASER (UNBRANDED) ---------------- */}
      <section className="section section--deep section--glow">
        <div className="wrap story-teaser">
          <SectionReveal as="div" className="story-teaser__media" direction="left">
            <JewelleryImage image={IMAGES.OurStory[0]} />
          </SectionReveal>
          <SectionReveal as="div" className="story-teaser__copy" direction="right">
            <p className="label">Craftsmanship</p>
            <h2>Precision at the goldsmith’s bench</h2>
            <p>
              Every ornament is shaped, engraved, and stone-set by hand — prioritising balanced
              weight, authentic hallmark purity, and enduring lustre over mass production.
            </p>
            <div className="story-teaser__actions">
              <Link to="/about" className="btn">Discover the Process</Link>
              <WhatsAppButton
                label="Discuss a Custom Piece"
                message="Assalam-o-Alaikum, I would like to inquire about custom-made jewellery."
              />
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ---------------- TESTIMONIALS ---------------- */}
      <section className="section">
        <div className="wrap">
          <SectionReveal direction="up" scaleFrom={0.97}>
            <Testimonials />
          </SectionReveal>

          <div className="section-wa">
            <WhatsAppButton
              label="Book a Private Consultation"
              message="Assalam-o-Alaikum, I would like to book a jewellery viewing or consultation."
            />
          </div>
        </div>
      </section>

      {/* ---------------- NEWSLETTER ---------------- */}
      <section className="section section--tight section--deep">
        <div className="wrap">
          <SectionReveal direction="up">
            <Newsletter />
          </SectionReveal>

          <div className="section-wa">
            <WhatsAppButton
              label={`Message Us Directly · ${WHATSAPP_DISPLAY_NUMBER}`}
              message="Assalam-o-Alaikum, please keep me updated on new gold & bridal arrivals."
            />
          </div>
        </div>
      </section>
    </>
  );
}
