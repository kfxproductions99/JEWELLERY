import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { getProductImages } from '../data/images.js';
import { formatPKR } from '../lib/currency.js';
import { getCartWhatsAppUrl, WHATSAPP_DISPLAY_NUMBER } from '../lib/whatsapp.js';
import JewelleryImage from './JewelleryImage.jsx';
import WhatsAppButton from './WhatsAppButton.jsx';

/**
 * Slide-over Shopping Bag drawer styled in the dark luxury theme.
 * Displays PKR prices consistently and allows ordering the full bag via WhatsApp.
 */
export default function CartDrawer() {
  const { items, isOpen, closeCart, updateQty, removeItem, clearCart, totalCount, subtotal } = useCart();

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  return (
    <div className="cart-backdrop" role="presentation" onClick={closeCart}>
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Bag"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cart-drawer__head">
          <div>
            <p className="label">Your Selection</p>
            <h2>Shopping Bag ({totalCount})</h2>
          </div>
          <button
            type="button"
            className="cart-drawer__close"
            aria-label="Close shopping bag"
            onClick={closeCart}
          >
            ✕
          </button>
        </div>

        <div className="cart-drawer__body">
          {items.length === 0 ? (
            <div className="cart-drawer__empty">
              <p>Your jewellery bag is currently empty.</p>
              <Link to="/shop" className="btn btn--solid" onClick={closeCart}>
                Browse Collection
              </Link>
            </div>
          ) : (
            <ul className="cart-list">
              {items.map(({ product, qty }) => {
                const [photo] = getProductImages(product);
                return (
                  <li className="cart-item" key={product.id}>
                    <Link to={`/shop/${product.id}`} className="cart-item__thumb" onClick={closeCart}>
                      {photo && <JewelleryImage image={photo} alt={product.name} />}
                    </Link>

                    <div className="cart-item__info">
                      <div className="cart-item__top">
                        <Link to={`/shop/${product.id}`} className="cart-item__name" onClick={closeCart}>
                          {product.name}
                        </Link>
                        <button
                          type="button"
                          className="cart-item__remove"
                          aria-label={`Remove ${product.name}`}
                          onClick={() => removeItem(product.id)}
                        >
                          Remove
                        </button>
                      </div>
                      <p className="cart-item__meta">{product.category} · {formatPKR(product.price)}</p>

                      <div className="cart-item__bottom">
                        <div className="cart-qty" role="group" aria-label={`Quantity for ${product.name}`}>
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => updateQty(product.id, -1)}
                          >
                            −
                          </button>
                          <span>{qty}</span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => updateQty(product.id, 1)}
                          >
                            +
                          </button>
                        </div>
                        <span className="cart-item__total">{formatPKR(product.price * qty)}</span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-drawer__foot">
            <div className="cart-summary-row">
              <span>Estimated Total</span>
              <strong>{formatPKR(subtotal)}</strong>
            </div>
            <p className="cart-summary-note">
              Order confirmation &amp; custom sizing handled directly via WhatsApp ({WHATSAPP_DISPLAY_NUMBER}).
            </p>
            <div className="cart-drawer__actions">
              <WhatsAppButton
                href={getCartWhatsAppUrl(items, subtotal)}
                label="Order on WhatsApp"
                sub={formatPKR(subtotal)}
                fullWidth
              />
              <button type="button" className="cart-clear-btn" onClick={clearCart}>
                Clear Bag
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
