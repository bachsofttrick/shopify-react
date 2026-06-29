// Mock products matching the Shopify Storefront API node shape.
// Used when isShopifyConfigured() returns false so the app is demoable without credentials.

const MOCK_PRODUCTS = [
  {
    id: 'gid://shopify/Product/1',
    handle: 'classic-white-tee',
    title: 'Classic White Tee',
    description: 'A timeless white t-shirt made from 100% organic cotton. Soft, breathable, and built to last through many washes.',
    featuredImage: {
      url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
      altText: 'Classic White Tee',
    },
    images: {
      edges: [
        {
          node: {
            url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
            altText: 'Classic White Tee front',
          },
        },
      ],
    },
    variants: {
      edges: [
        {
          node: {
            id: 'gid://shopify/ProductVariant/101',
            title: 'S',
            quantityAvailable: 10,
            price: { amount: '29.99', currencyCode: 'USD' },
          },
        },
        {
          node: {
            id: 'gid://shopify/ProductVariant/102',
            title: 'M',
            quantityAvailable: 8,
            price: { amount: '29.99', currencyCode: 'USD' },
          },
        },
        {
          node: {
            id: 'gid://shopify/ProductVariant/103',
            title: 'L',
            quantityAvailable: 5,
            price: { amount: '29.99', currencyCode: 'USD' },
          },
        },
      ],
    },
  },
  {
    id: 'gid://shopify/Product/2',
    handle: 'slim-fit-chinos',
    title: 'Slim Fit Chinos',
    description: 'Versatile slim-fit chinos that move from office to weekend effortlessly. Available in multiple colors.',
    featuredImage: {
      url: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80',
      altText: 'Slim Fit Chinos',
    },
    images: {
      edges: [
        {
          node: {
            url: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80',
            altText: 'Slim Fit Chinos front',
          },
        },
      ],
    },
    variants: {
      edges: [
        {
          node: {
            id: 'gid://shopify/ProductVariant/201',
            title: '30x30',
            quantityAvailable: 6,
            price: { amount: '59.99', currencyCode: 'USD' },
          },
        },
        {
          node: {
            id: 'gid://shopify/ProductVariant/202',
            title: '32x30',
            quantityAvailable: 4,
            price: { amount: '59.99', currencyCode: 'USD' },
          },
        },
        {
          node: {
            id: 'gid://shopify/ProductVariant/203',
            title: '34x32',
            quantityAvailable: 3,
            price: { amount: '59.99', currencyCode: 'USD' },
          },
        },
      ],
    },
  },
  {
    id: 'gid://shopify/Product/3',
    handle: 'canvas-sneakers',
    title: 'Canvas Sneakers',
    description: 'Lightweight canvas sneakers with a rubber sole. A clean, minimal silhouette that pairs with anything.',
    featuredImage: {
      url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
      altText: 'Canvas Sneakers',
    },
    images: {
      edges: [
        {
          node: {
            url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
            altText: 'Canvas Sneakers side view',
          },
        },
      ],
    },
    variants: {
      edges: [
        {
          node: {
            id: 'gid://shopify/ProductVariant/301',
            title: 'US 8',
            quantityAvailable: 7,
            price: { amount: '79.00', currencyCode: 'USD' },
          },
        },
        {
          node: {
            id: 'gid://shopify/ProductVariant/302',
            title: 'US 9',
            quantityAvailable: 9,
            price: { amount: '79.00', currencyCode: 'USD' },
          },
        },
        {
          node: {
            id: 'gid://shopify/ProductVariant/303',
            title: 'US 10',
            quantityAvailable: 2,
            price: { amount: '79.00', currencyCode: 'USD' },
          },
        },
        {
          node: {
            id: 'gid://shopify/ProductVariant/304',
            title: 'US 11',
            quantityAvailable: 0,
            price: { amount: '79.00', currencyCode: 'USD' },
          },
        },
      ],
    },
  },
  {
    id: 'gid://shopify/Product/4',
    handle: 'wool-beanie',
    title: 'Wool Beanie',
    description: 'A snug merino wool beanie that keeps you warm without the bulk. One size fits most.',
    featuredImage: {
      url: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=600&q=80',
      altText: 'Wool Beanie',
    },
    images: {
      edges: [
        {
          node: {
            url: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=600&q=80',
            altText: 'Wool Beanie worn',
          },
        },
      ],
    },
    variants: {
      edges: [
        {
          node: {
            id: 'gid://shopify/ProductVariant/401',
            title: 'One Size',
            quantityAvailable: 15,
            price: { amount: '34.99', currencyCode: 'USD' },
          },
        },
      ],
    },
  },
];

/**
 * Returns the mock product list (mimics getProducts output -- array of product nodes).
 */
export function getMockProducts() {
  return MOCK_PRODUCTS;
}

/**
 * Returns a single mock product by handle, or null if not found.
 * Mimics getProductByHandle output.
 */
export function getMockProductByHandle(handle) {
  return MOCK_PRODUCTS.find((p) => p.handle === handle) ?? null;
}
