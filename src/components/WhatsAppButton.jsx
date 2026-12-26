import { getWhatsAppUrl, WHATSAPP_DISPLAY_NUMBER } from '../lib/whatsapp.js';

/**
 * Recognizable official WhatsApp glyph in crisp white inside/over WhatsApp green.
 */
export function WhatsAppIcon({ size = 18 }) {
  return (
    <svg
      className="wa-icon"
      viewBox="0 0 32 32"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="16" cy="16" r="15" fill="#25D366" />
      <path
        fill="#ffffff"
        d="M22.6 18.8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-2-1.8-2.3-.2-.3 0-.5.1-.7.1-.1.3-.3.5-.5.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.7-1-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.3 5.2 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.9-.8 2.1-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"
      />
    </svg>
  );
}

/**
 * Premium WhatsApp CTA button with green glow + lightweight animated light sweep.
 */
export default function WhatsAppButton({
  href,
  message = 'Assalam-o-Alaikum, I would like to explore your jewellery collection.',
  label = 'Chat on WhatsApp',
  sub,
  compact = false,
  fullWidth = false,
  className = '',
}) {
  const url = href || getWhatsAppUrl(message);
  const classes = [
    'btn-wa',
    compact ? 'btn-wa--compact' : '',
    fullWidth ? 'btn-wa--full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
      aria-label={`${label} (${WHATSAPP_DISPLAY_NUMBER})`}
    >
      <span className="btn-wa__sweep" aria-hidden="true" />
      <WhatsAppIcon size={compact ? 18 : 20} />
      <span className="btn-wa__text">
        <span>{label}</span>
        {sub && <small className="btn-wa__sub">{sub}</small>}
      </span>
    </a>
  );
}

/**
 * Persistent floating WhatsApp button at bottom-right.
 */
export function FloatingWhatsApp() {
  const url = getWhatsAppUrl('Assalam-o-Alaikum, I am browsing your jewellery showcase and would like assistance.');
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label={`Chat on WhatsApp (${WHATSAPP_DISPLAY_NUMBER})`}
      title={`WhatsApp: ${WHATSAPP_DISPLAY_NUMBER}`}
    >
      <span className="wa-float__pulse" aria-hidden="true" />
      <span className="wa-float__sweep" aria-hidden="true" />
      <WhatsAppIcon size={26} />
      <span className="wa-float__label">WhatsApp</span>
    </a>
  );
}
