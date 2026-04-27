import type { Category, Order, Product, Protocol } from "./types"

export const PROTOCOLS: Protocol[] = [
  {
    id: "hydration",
    title: "Deep Hydration",
    description: "Restore moisture balance with botanical humectants and ceramides.",
  },
  {
    id: "radiance",
    title: "Luminous Radiance",
    description: "Brighten and even tone with vitamin C and rare flower extracts.",
  },
  {
    id: "firming",
    title: "Firming & Lifting",
    description: "Strengthen elasticity with peptides and adaptogenic ferments.",
  },
  {
    id: "soothing",
    title: "Calm & Soothe",
    description: "Comfort sensitive skin with chamomile, oat, and centella.",
  },
]

export const CATEGORIES: Category[] = [
  {
    id: "face",
    name: "Face",
    description: "Serums, creams, and treatments",
    image: "/images/cat-face.jpg",
  },
  {
    id: "body",
    name: "Body",
    description: "Oils, butters, and exfoliants",
    image: "/images/cat-body.jpg",
  },
  {
    id: "hair",
    name: "Hair",
    description: "Care for scalp and lengths",
    image: "/images/cat-hair.jpg",
  },
  {
    id: "rituals",
    name: "Rituals",
    description: "Curated sets and accessories",
    image: "/images/cat-rituals.jpg",
  },
]

export const PRODUCTS: Product[] = [
  {
    id: "p-001",
    slug: "elixir-botanique-serum",
    name: "Élixir Botanique",
    subtitle: "Concentrated radiance serum",
    description:
      "A weightless concentrate that restores luminosity through a synergy of cold-pressed rosehip, niacinamide, and botanical ferments. Skin is left visibly even, dewy, and refined.",
    ingredients:
      "Aqua, Rosa Canina Fruit Oil, Niacinamide, Lactobacillus Ferment, Glycerin, Bisabolol, Tocopherol.",
    usage:
      "Apply 3–4 drops to cleansed skin morning and night before moisturizer. Press gently into face, neck, and décolleté.",
    price: 128,
    images: ["/images/product-serum.jpg", "/images/product-oil.jpg", "/images/product-toner.jpg"],
    category: "face",
    rating: 4.8,
    reviewsCount: 312,
    inStock: true,
    isBestseller: true,
    variants: [
      { id: "v-30", volume: "30 ml", price: 128 },
      { id: "v-50", volume: "50 ml", price: 198 },
    ],
  },
  {
    id: "p-002",
    slug: "creme-velours-rich",
    name: "Crème Velours",
    subtitle: "Replenishing day & night cream",
    description:
      "A velvety cream that envelops the skin in a veil of comfort. Squalane, shea, and ceramides reinforce the barrier while rare iris extract restores suppleness.",
    ingredients: "Aqua, Squalane, Butyrospermum Parkii, Ceramide NP, Iris Florentina Root Extract.",
    usage: "Massage a small amount into face and neck morning and evening.",
    price: 156,
    images: ["/images/product-cream.jpg", "/images/product-mask.jpg"],
    category: "face",
    rating: 4.9,
    reviewsCount: 218,
    inStock: true,
    isBestseller: true,
    variants: [
      { id: "v-30", volume: "30 ml", price: 156 },
      { id: "v-50", volume: "50 ml", price: 232 },
    ],
  },
  {
    id: "p-003",
    slug: "tonique-floral",
    name: "Tonique Floral",
    subtitle: "Hydrating essence toner",
    description:
      "An infusion of Bulgarian rose and white tea that rebalances and hydrates in a single gesture. A weightless first step that primes the skin for serums.",
    ingredients: "Rosa Damascena Flower Water, Camellia Sinensis Leaf Extract, Glycerin, Allantoin.",
    usage: "Sweep across cleansed skin with a cotton pad or press in with palms.",
    price: 78,
    images: ["/images/product-toner.jpg", "/images/product-cleanser.jpg"],
    category: "face",
    rating: 4.7,
    reviewsCount: 184,
    inStock: true,
    isNew: true,
    variants: [
      { id: "v-100", volume: "100 ml", price: 78 },
      { id: "v-200", volume: "200 ml", price: 128 },
    ],
  },
  {
    id: "p-004",
    slug: "huile-precieuse",
    name: "Huile Précieuse",
    subtitle: "Botanical face oil",
    description:
      "A sumptuous blend of nine cold-pressed oils — argan, marula, jojoba — to nourish and replenish overnight. Awakens dull skin to soft, luminous comfort.",
    ingredients: "Argania Spinosa Kernel Oil, Sclerocarya Birrea Seed Oil, Simmondsia Chinensis Seed Oil.",
    usage: "Warm 2–3 drops between palms and press onto skin as the final step in your evening routine.",
    price: 142,
    images: ["/images/product-oil.jpg", "/images/product-serum.jpg"],
    category: "face",
    rating: 4.9,
    reviewsCount: 276,
    inStock: true,
    isBestseller: true,
    variants: [
      { id: "v-30", volume: "30 ml", price: 142 },
      { id: "v-50", volume: "50 ml", price: 218 },
    ],
  },
  {
    id: "p-005",
    slug: "masque-argile-rose",
    name: "Masque Argile Rose",
    subtitle: "Purifying clay mask",
    description:
      "Pink kaolin clay and rose petals draw out impurities while soothing the skin. Leaves the complexion clarified, calm, and quietly luminous.",
    ingredients: "Kaolin, Rosa Damascena Flower Powder, Bentonite, Aqua, Glycerin.",
    usage: "Apply a thin layer once or twice weekly. Leave on for 8–10 minutes, then rinse with warm water.",
    price: 64,
    images: ["/images/product-mask.jpg", "/images/product-cream.jpg"],
    category: "face",
    rating: 4.6,
    reviewsCount: 142,
    inStock: true,
    variants: [{ id: "v-75", volume: "75 ml", price: 64 }],
  },
  {
    id: "p-006",
    slug: "lait-douceur-cleanser",
    name: "Lait Douceur",
    subtitle: "Gentle cleansing milk",
    description:
      "A silken cleanser that dissolves makeup and impurities without disturbing the skin barrier. Almond milk, oat, and chamomile leave skin soft and respected.",
    ingredients: "Aqua, Prunus Amygdalus Dulcis, Avena Sativa Kernel Extract, Chamomilla Recutita.",
    usage: "Massage onto dry or damp skin, then rinse with lukewarm water or remove with a soft cloth.",
    price: 58,
    images: ["/images/product-cleanser.jpg", "/images/product-toner.jpg"],
    category: "face",
    rating: 4.5,
    reviewsCount: 96,
    inStock: true,
    isNew: true,
    variants: [
      { id: "v-150", volume: "150 ml", price: 58 },
      { id: "v-300", volume: "300 ml", price: 96 },
    ],
  },
  {
    id: "p-007",
    slug: "huile-corps-amande",
    name: "Huile Corps Amande",
    subtitle: "Nourishing body oil",
    description:
      "A weightless body oil with sweet almond and apricot kernel that softens and scents the skin with notes of bitter orange and vanilla.",
    ingredients: "Prunus Amygdalus Dulcis, Prunus Armeniaca Kernel Oil, Vanilla Planifolia.",
    usage: "Massage generously onto damp skin after bathing.",
    price: 88,
    images: ["/images/product-oil.jpg", "/images/product-mask.jpg"],
    category: "body",
    rating: 4.7,
    reviewsCount: 154,
    inStock: true,
    variants: [
      { id: "v-100", volume: "100 ml", price: 88 },
      { id: "v-200", volume: "200 ml", price: 148 },
    ],
  },
  {
    id: "p-008",
    slug: "creme-corps-velours",
    name: "Crème Corps Velours",
    subtitle: "Whipped body crème",
    description:
      "A whipped crème that melts into the skin with shea butter and macadamia oil, leaving an ultra-soft, satin finish.",
    ingredients: "Butyrospermum Parkii, Macadamia Ternifolia Seed Oil, Tocopherol.",
    usage: "Apply onto clean, dry skin morning or night.",
    price: 72,
    images: ["/images/product-cream.jpg", "/images/product-mask.jpg"],
    category: "body",
    rating: 4.6,
    reviewsCount: 88,
    inStock: true,
    variants: [{ id: "v-200", volume: "200 ml", price: 72 }],
  },
  {
    id: "p-009",
    slug: "soin-cheveux-soie",
    name: "Soin Cheveux Soie",
    subtitle: "Nourishing hair elixir",
    description:
      "A silken hair oil with camellia and argan that smooths, shines, and protects from heat without weighing strands down.",
    ingredients: "Camellia Oleifera Seed Oil, Argania Spinosa Kernel Oil, Tocopherol.",
    usage: "Warm a few drops between palms and apply through mid-lengths and ends, dry or damp.",
    price: 98,
    images: ["/images/product-oil.jpg", "/images/product-serum.jpg"],
    category: "hair",
    rating: 4.8,
    reviewsCount: 124,
    inStock: true,
    isNew: true,
    variants: [{ id: "v-50", volume: "50 ml", price: 98 }],
  },
  {
    id: "p-010",
    slug: "rituel-decouverte",
    name: "Rituel Découverte",
    subtitle: "Discovery ritual set",
    description:
      "A curated ritual of four miniatures — toner, serum, cream, and oil — to introduce the maison's essential gestures.",
    ingredients: "Set of four travel-sized formulas. See individual products for full ingredient lists.",
    usage: "Follow the printed ritual card for a complete morning and evening sequence.",
    price: 168,
    images: ["/images/product-toner.jpg", "/images/product-serum.jpg", "/images/product-cream.jpg", "/images/product-oil.jpg"],
    category: "rituals",
    rating: 4.9,
    reviewsCount: 207,
    inStock: true,
    isBestseller: true,
    variants: [{ id: "v-set", volume: "Set of 4", price: 168 }],
  },
  {
    id: "p-011",
    slug: "rituel-soir",
    name: "Rituel du Soir",
    subtitle: "Evening ritual duo",
    description:
      "A pairing of cleansing milk and night oil to close the day. The ceremonial gesture of an unhurried evening.",
    ingredients: "Set of two full-sized products.",
    usage: "Cleanse, then press the night oil into skin in slow upward motions.",
    price: 198,
    images: ["/images/product-cleanser.jpg", "/images/product-oil.jpg"],
    category: "rituals",
    rating: 4.8,
    reviewsCount: 73,
    inStock: false,
    variants: [{ id: "v-duo", volume: "Duo", price: 198 }],
  },
  {
    id: "p-012",
    slug: "gommage-douceur",
    name: "Gommage Douceur",
    subtitle: "Sugar body polish",
    description:
      "A sugar polish enriched with apricot kernel oil that gently exfoliates and leaves skin glowing and softly scented.",
    ingredients: "Sucrose, Prunus Armeniaca Kernel Oil, Citrus Aurantium Dulcis Peel Oil.",
    usage: "Massage onto damp skin in circular motions, rinse thoroughly.",
    price: 68,
    images: ["/images/product-mask.jpg", "/images/product-cream.jpg"],
    category: "body",
    rating: 4.5,
    reviewsCount: 61,
    inStock: true,
    variants: [{ id: "v-200", volume: "200 ml", price: 68 }],
  },
]

export const MOCK_ORDERS: Order[] = [
  { id: "o-1029", number: "MB-1029", date: "2026-03-12", status: "delivered", total: 284, itemsCount: 2 },
  { id: "o-1015", number: "MB-1015", date: "2026-02-04", status: "delivered", total: 168, itemsCount: 1 },
  { id: "o-1042", number: "MB-1042", date: "2026-04-18", status: "shipped", total: 412, itemsCount: 3 },
  { id: "o-1051", number: "MB-1051", date: "2026-04-22", status: "processing", total: 142, itemsCount: 1 },
]

export const MOCK_PROMO_CODES: Record<string, { discountPct: number; label: string }> = {
  WELCOME10: { discountPct: 10, label: "Welcome 10% off" },
  RITUAL15: { discountPct: 15, label: "Ritual member 15% off" },
}

// Data-access helpers — replace with axios calls when backend is ready.
export function getProducts(): Product[] {
  return PRODUCTS
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug)
}

export function getRelatedProducts(productId: string, category: Product["category"]): Product[] {
  return PRODUCTS.filter((p) => p.id !== productId && p.category === category).slice(0, 4)
}

export function getBestsellers(): Product[] {
  return PRODUCTS.filter((p) => p.isBestseller)
}
