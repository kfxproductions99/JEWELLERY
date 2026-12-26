import { formatPKR } from './currency.js';

export const WHATSAPP_DISPLAY_NUMBER = '03355707010';
export const WHATSAPP_BASE_URL = 'https://wa.me/923355707010';

/**
 * Returns the full product URL using the current browser origin when available.
 */
export function getProductUrl(productId) {
  const path = `/shop/${productId}`;
  if (typeof window !== 'undefined' && window.location?.origin) {
    return `${window.location.origin}${path}`;
  }
  return path;
}

/**
 * Builds a WhatsApp link with a prefilled message containing
 * the product name, formatted PKR price, and direct product link.
 */
export function getProductWhatsAppUrl(product) {
  if (!product) return WHATSAPP_BASE_URL;
  const priceText = formatPKR(product.price);
  const link = getProductUrl(product.id);
  const message =
    `Assalam-o-Alaikum, I would like to inquire about this piece:\n` +
    `Product: ${product.name}\n` +
    `Price: ${priceText}\n` +
    `Link: ${link}`;
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a WhatsApp link for ordering all items currently in the shopping cart.
 */
export function getCartWhatsAppUrl(items, subtotal) {
  if (!items?.length) return WHATSAPP_BASE_URL;
  const lines = items.map(
    ({ product, qty }, idx) =>
      `${idx + 1}. ${product.name} (x${qty}) — ${formatPKR(product.price * qty)}\n   ${getProductUrl(product.id)}`
  );
  const message =
    `Assalam-o-Alaikum, I would like to place an order for:\n\n` +
    `${lines.join('\n')}\n\n` +
    `Total: ${formatPKR(subtotal)}`;
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a WhatsApp link with a custom prefilled inquiry message.
 */
export function getWhatsAppUrl(message) {
  if (!message) return WHATSAPP_BASE_URL;
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}
