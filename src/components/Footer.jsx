import { Link } from 'react-router-dom';
import { WHATSAPP_BASE_URL, WHATSAPP_DISPLAY_NUMBER } from '../lib/whatsapp.js';
import WhatsAppButton from './WhatsAppButton.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="nav__logo gold-text">Fine Jewellery</span>
            <p>
              Curated 18k and 22k gold, diamond, and bridal jewellery — crafted for timeless
              elegance across every celebration.
            </p>
            <div style={{ marginTop: '1.4rem' }}>
              <WhatsAppButton
                compact
                label={`WhatsApp ${WHATSAPP_DISPLAY_NUMBER}`}
                message="Assalam-o-Alaikum, I would like to connect with your jewellery showroom."
              />
            </div>
          </div>

          <div>
            <h4>Collections</h4>
            <ul>
              <li><Link to="/shop?category=Rings">Rings</Link></li>
              <li><Link to="/shop?category=Necklaces">Necklaces</Link></li>
              <li><Link to="/shop?category=Earrings">Earrings</Link></li>
              <li><Link to="/shop?category=Bangles">Bangles</Link></li>
              <li><Link to="/shop?category=Bracelets">Bracelets</Link></li>
              <li><Link to="/shop?category=Chains">Chains</Link></li>
            </ul>
          </div>

          <div>
            <h4>Showcase</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/shop">Full Collection</Link></li>
              <li><Link to="/about">Craftsmanship</Link></li>
              <li><Link to="/contact">Contact &amp; Inquiries</Link></li>
            </ul>
          </div>

          <div>
            <h4>Client Concierge</h4>
            <ul>
              <li>
                <a href={WHATSAPP_BASE_URL} target="_blank" rel="noopener noreferrer">
                  WhatsApp: {WHATSAPP_DISPLAY_NUMBER}
                </a>
              </li>
              <li><Link to="/contact">Custom Orders &amp; Sizing</Link></li>
              <li><Link to="/about">Purity &amp; Hallmarking</Link></li>
              <li><Link to="/contact">Nationwide Insured Delivery</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} Fine Jewellery Showcase. All rights reserved.</span>
          <span>Prices displayed in Pakistani Rupees (PKR) · WhatsApp Concierge: {WHATSAPP_DISPLAY_NUMBER}</span>
        </div>
      </div>
    </footer>
  );
}
