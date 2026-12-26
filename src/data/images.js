/**
 * Jewellery photography map
 * -------------------------------------------------------------------------
 * Single source of truth for the photographs in src/images. Vite resolves
 * each file to a hashed asset URL at build time (import.meta.glob).
 */
const files = import.meta.glob(
  [
    '../images/01_Necklaces/*.png',
    '../images/02_Earrings/*.png',
    '../images/03_Bangles/*.png',
    '../images/04_Rings/*.jpg',
    '../images/05_Chains/*.png',
    '../images/06_Bracelets/*.png',
    '../images/07_BestSellers/*.jpeg',
  ],
  { eager: true, import: 'default' }
);

function img(path, alt, crop = [0, 0, 1, 1], position, fit) {
  const src = files[`../images/${path}`];
  if (!src && import.meta.env.DEV) console.warn(`[images] Missing file: src/images/${path}`);
  return { src, alt, crop, position, fit };
}

export const IMAGES = {
  Necklaces: [
    img('01_Necklaces/necklace-1.png', 'Handcrafted gold heritage necklace with ruby accents'),
    img('01_Necklaces/necklace-2.png', 'Gold coin necklace with a round floral pendant and bead drops'),
    img('01_Necklaces/necklace-3.png', 'Gold necklace with a teardrop heritage pendant'),
    img('01_Necklaces/necklace-4.png', 'Traditional gold necklace with a round floral pendant'),
  ],
  Earrings: [
    img('02_Earrings/earring-1.png', 'Gold jhumkas with flower-shaped white stone studs'),
    img('02_Earrings/earring-3.png', 'Long gold drop earrings with emerald and white stones'),
    img('02_Earrings/earring-4.png', 'Gold jhumkas with ruby teardrop studs and pearl drops'),
  ],
  Bangles: [
    img('03_Bangles/bangle-1.png', 'Pair of gold bangles set with white stone flowers'),
    img('03_Bangles/bangle-2.png', 'Pair of gold bangles with ruby and white stones'),
    img('03_Bangles/bangle-3.png', 'Pair of slim gold bangles with small stone flowers'),
    img('03_Bangles/bangle-4.png', 'Slim gold bangles with stone flower work'),
  ],
  Rings: [
    img('04_Rings/ring_design_1_4k.jpg', 'Gold ring with a five-petal flower and a centre stone'),
    img('04_Rings/ring_design_2_4k.jpg', 'Gold twist ring with a solitaire stone'),
    img('04_Rings/ring_design_3_4k.jpg', 'Gold band set with a row of heart-shaped stones', [0, 0, 1, 1], '50% 40%'),
    img('04_Rings/ring_design_4_4k.jpg', 'Double gold band ring with a three-stone bar', [0, 0, 1, 1], '50% 40%'),
  ],
  Chains: [
    img('05_Chains/chain-1.png', 'Bold gold rope chain with stone-set links'),
    img('05_Chains/chain-2.png', 'Gold bead chain with a small stone flower'),
    img('05_Chains/chain-3.png', 'Fine gold chain with a leaf motif and a solitaire stone'),
    img('05_Chains/chain-4.png', 'Fine gold chain with a stone-set heart pendant'),
  ],
  Bracelets: [
    img('06_Bracelets/braclet-1.png', 'Gold chain bracelet with a stone flower and leaf links'),
    img('06_Bracelets/braclet-2.png', 'Gold chain bracelet with a sparkling stone flower'),
  ],
  BestSellers: [
    img('07_BestSellers/image-1.jpeg', 'Antique gold jhumkas with ruby studs and pearl drops'),
    img('07_BestSellers/image-2.jpeg', 'Pair of antique gold kadas with ruby accents'),
    img('07_BestSellers/image-3.jpeg', 'Gold bead necklace with a ruby centre and matching earrings'),
    img('07_BestSellers/image-4.jpeg', 'Gold bracelet with round white stones and leaf links'),
    img('07_BestSellers/image-5.jpeg', 'Gold choker necklace with matching jhumkas'),
    img('07_BestSellers/image-6.jpeg', 'Gold ring with a lotus-shaped stone setting'),
  ],
  // Unbranded editorial photography for craftsmanship/story blocks (replaces old branded banner)
  OurStory: [
    img('07_BestSellers/image-5.jpeg', 'Handcrafted bridal gold choker necklace and matching jhumkas'),
    img('07_BestSellers/image-3.jpeg', 'Gold bead necklace set with ruby centre and matching earrings'),
  ],
};

/**
 * Primary + gallery images for a product.
 */
export function getProductImages(product) {
  const set = IMAGES[product?.imageSet ?? product?.category];
  if (!set || product.imageIndex == null) return [];
  const primary = set[product.imageIndex];
  if (!primary) return [];
  const gallery = (IMAGES[product.category] ?? []).filter((image) => image !== primary);
  return [primary, ...gallery].slice(0, 4);
}
