const domain = import.meta.env.VITE_SHOPIFY_DOMAIN;
const token = import.meta.env.VITE_SHOPIFY_STOREFRONT_TOKEN;

/** Returns true when both env vars are present. UI can use this to show a "no credentials" notice. */
export function isShopifyConfigured() {
  return Boolean(domain && token);
}

/**
 * Core fetch wrapper. POSTs a GraphQL operation to the Storefront API.
 * Returns { data } on success, throws on HTTP error.
 */
async function shopifyFetch(query, variables = {}) {
  const endpoint = `https://${domain}/api/2024-10/graphql.json`;

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': token,
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!res.ok) {
    throw new Error(`Shopify fetch failed: ${res.status} ${res.statusText}`);
  }

  const json = await res.json();

  // Storefront API returns HTTP 200 with a top-level `errors` array for
  // query-level failures (invalid input, missing access scope, etc.).
  if (json.errors?.length) {
    throw new Error(`Shopify GraphQL error: ${json.errors[0].message}`);
  }

  return json;
}

// ---------------------------------------------------------------------------
// GraphQL operations
// ---------------------------------------------------------------------------

const PRODUCTS_QUERY = /* GraphQL */ `
  query getProducts($count: Int!) {
    products(first: $count) {
      edges {
        node {
          id
          title
          handle
          description
          featuredImage {
            url
            altText
          }
          variants(first: 1) {
            edges {
              node {
                id
                title
                price {
                  amount
                  currencyCode
                }
              }
            }
          }
        }
      }
    }
  }
`;

const PRODUCT_BY_HANDLE_QUERY = /* GraphQL */ `
  query getProductByHandle($handle: String!) {
    product(handle: $handle) {
      id
      title
      handle
      description
      featuredImage {
        url
        altText
      }
      images(first: 10) {
        edges {
          node {
            url
            altText
          }
        }
      }
      variants(first: 20) {
        edges {
          node {
            id
            title
            quantityAvailable
            price {
              amount
              currencyCode
            }
          }
        }
      }
    }
  }
`;

const CART_CREATE_MUTATION = /* GraphQL */ `
  mutation cartCreate {
    cartCreate(input: {}) {
      cart {
        id
        checkoutUrl
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const CART_LINES_ADD_MUTATION = /* GraphQL */ `
  mutation addCartLines($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart {
        id
        checkoutUrl
        lines(first: 50) {
          edges {
            node {
              id
              quantity
              merchandise {
                ... on ProductVariant {
                  id
                }
              }
            }
          }
        }
      }
      userErrors {
        field
        message
      }
    }
  }
`;

// ---------------------------------------------------------------------------
// Exported API
// ---------------------------------------------------------------------------

/**
 * Fetches the first `count` products from the store.
 * Returns an array of product nodes, or [] on missing config / network error.
 */
export async function getProducts(count = 12) {
  if (!isShopifyConfigured()) return [];

  try {
    const { data } = await shopifyFetch(PRODUCTS_QUERY, { count });
    return data?.products?.edges?.map((e) => e.node) ?? [];
  } catch (err) {
    console.error('[shopify] getProducts error:', err);
    return [];
  }
}

/**
 * Fetches a single product by its URL handle.
 * Returns the product node, or null on missing config / network error / not found.
 */
export async function getProductByHandle(handle) {
  if (!isShopifyConfigured()) return null;

  try {
    const { data } = await shopifyFetch(PRODUCT_BY_HANDLE_QUERY, { handle });
    return data?.product ?? null;
  } catch (err) {
    console.error('[shopify] getProductByHandle error:', err);
    return null;
  }
}

/**
 * Creates an empty Shopify cart.
 * Returns the cart object { id, checkoutUrl }, or null on error.
 */
export async function createCart() {
  if (!isShopifyConfigured()) return null;

  try {
    const { data } = await shopifyFetch(CART_CREATE_MUTATION);
    const userErrors = data?.cartCreate?.userErrors ?? [];
    if (userErrors.length) {
      throw new Error(`cartCreate userError: ${userErrors[0].message}`);
    }
    return data?.cartCreate?.cart ?? null;
  } catch (err) {
    console.error('[shopify] createCart error:', err);
    return null;
  }
}

/**
 * Adds line items to an existing cart.
 * @param {string} cartId - Shopify cart GID
 * @param {Array<{merchandiseId: string, quantity: number}>} lines
 * Returns the updated cart object { id, checkoutUrl, lines }, or null on error.
 */
export async function addToCart(cartId, lines) {
  if (!isShopifyConfigured()) return null;

  try {
    const { data } = await shopifyFetch(CART_LINES_ADD_MUTATION, { cartId, lines });
    const userErrors = data?.cartLinesAdd?.userErrors ?? [];
    if (userErrors.length) {
      throw new Error(`cartLinesAdd userError: ${userErrors[0].message}`);
    }
    return data?.cartLinesAdd?.cart ?? null;
  } catch (err) {
    console.error('[shopify] addToCart error:', err);
    return null;
  }
}
