import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import PlaceholderImage from './PlaceholderImage.jsx';
import JewelleryImage from './JewelleryImage.jsx';
import WhatsAppButton from './WhatsAppButton.jsx';
import { getProductImages } from '../data/images.js';
import { formatPKR } from '../lib/currency.js';
import { getProductWhatsAppUrl } from '../lib/whatsapp.js';
import { useCart } from '../context/CartContext.jsx';

/**
 * ProductCard
 * -------------------------------------------------------------------------
 * Luxury dark product card with subtle 3D pointer tilt, specular sheen,
 * formatted PKR price (`Rs. 5,000`), Add to Bag action, and direct
 * WhatsApp inquiry button with prefilled product details.
 */
export default function ProductCard({ product }) {
  const frameRef = useRef(null);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();
  const [photo] = getProductImages(product);

  const handleMove = (e) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(el, {
      rotateY: px * 9,
      rotateX: -py * 9,
      duration: 0.5,
      ease: 'power2.out',
    });
  };

  const handleLeave = () => {
    gsap.to(frameRef.current, { rotateX: 0, rotateY: 0, duration: 0.7, ease: 'power3.out' });
  };

  const handleAdd = () => {
    addItem(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article className="product-card" onMouseMove={handleMove} onMouseLeave={handleLeave}>
      <Link to={`/shop/${product.id}`}>
        <div className="product-card__frame" ref={frameRef}>
          <div className="product-card__media">
            {photo ? (
              <JewelleryImage image={photo} alt={`${product.name} — ${photo.alt}`} />
            ) : (
              <PlaceholderImage label={product.name} tone={product.tone} />
            )}
          </div>
        </div>
        <div className="product-card__body">
          <div>
            <div className="product-card__name">{product.name}</div>
            <div className="product-card__cat">{product.category}</div>
          </div>
          <div className="product-card__price">{formatPKR(product.price)}</div>
        </div>
      </Link>

      <div className="product-card__actions">
        <button
          type="button"
          className={`product-card__bag-btn ${added ? 'is-added' : ''}`}
          onClick={handleAdd}
        >
          {added ? 'Added ✓' : 'Add to Bag'}
        </button>
        <WhatsAppButton
          compact
          href={getProductWhatsAppUrl(product)}
          label="WhatsApp"
        />
      </div>
    </article>
  );
}
