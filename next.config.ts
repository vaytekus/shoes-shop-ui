import type { NextConfig } from "next";

const catalogUrl  = process.env.CATALOG_API_URL  ?? 'https://localhost:7015';
const basketUrl   = process.env.BASKET_API_URL   ?? 'https://localhost:7015';
const orderUrl    = process.env.ORDER_API_URL    ?? 'https://localhost:7015';
const wishlistUrl = process.env.WISHLIST_API_URL ?? 'https://localhost:7015';

const nextConfig: NextConfig = {
  output: 'standalone',
  async rewrites() {
    return [
      { source: '/api/products/:path*',   destination: `${catalogUrl}/api/products/:path*` },
      { source: '/api/categories/:path*', destination: `${catalogUrl}/api/categories/:path*` },
      { source: '/api/brands/:path*',     destination: `${catalogUrl}/api/brands/:path*` },
      { source: '/api/sales/:path*',      destination: `${catalogUrl}/api/sales/:path*` },
      { source: '/api/reviews/:path*',    destination: `${catalogUrl}/api/reviews/:path*` },
      { source: '/api/basket/:path*',     destination: `${basketUrl}/api/basket/:path*` },
      { source: '/api/orders/:path*',     destination: `${orderUrl}/api/orders/:path*` },
      { source: '/api/wishlist/:path*',   destination: `${wishlistUrl}/api/wishlist/:path*` },
    ];
  },
  experimental: {
    // @ts-ignore
    proxyTimeout: 30000,
  }
};

export default nextConfig;
