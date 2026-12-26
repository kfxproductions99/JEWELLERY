import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import SectionReveal from '../components/SectionReveal.jsx';
import JewelleryImage from '../components/JewelleryImage.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';
import { getProductById } from '../data/products.js';
import { getProductImages } from '../data/images.js';
import { formatPKR } from '../lib/currency.js';
import { getProductWhatsAppUrl } from '../lib/whatsapp.js';
import { useCart } from '../context/CartContext.jsx';

/**
 * ProductDetail
 * -------------------------------------------------------------------------
 * Individual product view with gallery thumbnails, PKR pricing, Add to Bag
 * button, and prefilled WhatsApp inquiry/order button.
 */
export default function ProductDetail() {
  const { id } = useParams();
  const product = getProductById(id);
  const photos = getProductImages(product);
  const [view, setView] = useState(0);
  const [added, setAdded] = useState(false);
  const { addItem, openCart } = useCart();

  useEffect(() => {
    window.scrollTo(0, 0);
    setView(0);
    setAdded(false);
  }, [id]);

  if (!product) {
    return (
      <section className="page-hero">
        <div className="wrap">
          <h1>Piece not found</h1>
          <p>
            We couldn&apos;t find that item. <Link to="/shop" className="gold-text">Return to the shop</Link>.
          </p>
        </div>
      </section>
    );
  }

  const handleAddToBag = () => {
    addItem(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <section className="section" style={{ paddingTop: 'clamp(7rem, 14vw, 9rem)' }}>
      <div className="wrap story-block">
        <SectionReveal as="div" className="product-gallery" direction="left">
          <div className="story-block__media">
            {photos[view] && (
              <JewelleryImage
                key={photos[view].src}
                image={photos[view]}
                alt={view === 0 ? `${product.name} — ${photos[0].alt}` : undefined}
                priority
              />
            )}
          </div>
          {photos.length > 0 && (
            <div className="product-gallery__thumbs" role="group" aria-label="Product images">
              {photos.map((photo, i) => (
                <button
                  key={photo.src}
                  type="button"
                  className={view === i ? 'active' : ''}
                  aria-pressed={view === i}
                  aria-label={`Show image ${i + 1}: ${photo.alt}`}
                  onClick={() => setView(i)}
                >
                  <JewelleryImage image={photo} alt="" />
                </button>
              ))}
            </div>
          )}
        </SectionReveal>

        <SectionReveal as="div" className="story-block__copy" direction="right">
          <p className="label">{product.category}</p>
          <h1 style={{ fontSize: 'var(--step3)', marginTop: '0.45rem' }}>{product.name}</h1>
          <p className="product-detail-price">{formatPKR(product.price)}</p>
          <p>{product.description}</p>

          <div className="product-detail-specs">
            <div>
              <span>Category</span>
              <strong>{product.category}</strong>
            </div>
            <div>
              <span>Currency</span>
              <strong>Pakistani Rupees (PKR)</strong>
            </div>
            <div>
              <span>Sizing &amp; Customisation</span>
              <strong>Made-to-order adjustments available</strong>
            </div>
          </div>

          <div className="product-detail-actions">
            <button type="button" className="btn btn--solid" onClick={handleAddToBag}>
              {added ? 'Added to Bag ✓' : 'Add to Bag'}
            </button>
            <button type="button" className="btn" onClick={openCart}>
              View Bag
            </button>
            <WhatsAppButton
              href={getProductWhatsAppUrl(product)}
              label="Order / Inquire on WhatsApp"
              sub={formatPKR(product.price)}
            />
          </div>

          <div style={{ marginTop: '2rem' }}>
            <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="product-card__link">
              ← Back to {product.category}
            </Link>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
