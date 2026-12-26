import { useEffect, useMemo, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import gsap from 'gsap';
import ProductCard from '../components/ProductCard.jsx';
import SectionReveal from '../components/SectionReveal.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';
import { CATEGORIES, PRODUCTS } from '../data/products.js';

/**
 * Shop
 * -------------------------------------------------------------------------
 * Category-filterable product grid with URL query param support (?category=...)
 * and PKR pricing across all tiles.
 */
export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramCat = searchParams.get('category');
  const active = CATEGORIES.includes(paramCat) ? paramCat : 'All';
  const gridRef = useRef(null);

  const setActive = (cat) => {
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filtered = useMemo(
    () => (active === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === active)),
    [active]
  );

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.children,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.05, ease: 'power3.out' }
      );
    }, el);
    return () => ctx.revert();
  }, [active]);

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="label">The Collection</p>
          <h1>Every piece, one place.</h1>
          <p>
            Filter by category to browse rings, necklaces, earrings, bracelets,
            bangles and chains — priced transparently in Pakistani Rupees (PKR).
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap">
          <SectionReveal direction="up">
            <div className="filter-tabs" role="tablist" aria-label="Filter by category">
              {['All', ...CATEGORIES].map((cat) => (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active === cat}
                  className={active === cat ? 'active' : ''}
                  onClick={() => setActive(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </SectionReveal>

          <div className="product-grid" ref={gridRef}>
            {filtered.map((p) => (
              <ProductCard product={p} key={p.id} />
            ))}
          </div>

          <div className="section-wa">
            <WhatsAppButton
              label="Need Sizing or Custom Weight? Chat on WhatsApp"
              message={`Assalam-o-Alaikum, I am browsing the ${active} collection and would like assistance.`}
            />
          </div>
        </div>
      </section>
    </>
  );
}
