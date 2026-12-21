import type { NextConfig } from 'next';

const isDev = process.env.NODE_ENV === 'development';

// Pages are prerendered, so Next's inline bootstrap scripts cannot carry a per-request nonce.
// The Facebook and Google hosts are only contacted after the visitor accepts cookies.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} https://connect.facebook.net https://www.googletagmanager.com`,
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self' data: https://www.facebook.com https://www.googletagmanager.com https://*.google-analytics.com",
  "connect-src 'self' https://www.facebook.com https://connect.facebook.net https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://www.facebook.com",
  "frame-ancestors 'none'",
].join('; ');

const config: NextConfig = {
  // A folder that runs on its own on the Lightsail server, see scripts/package.mjs. Vercel, used for review copies, builds its own way.
  output: process.env.VERCEL ? undefined : 'standalone',
  poweredByHeader: false,
  compress: false, // Caddy compresses, see infra/Caddyfile
  reactStrictMode: true,
  devIndicators: false,
  // scripts/photos.mjs has already made every size that visitors need.
  images: { unoptimized: true },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'Content-Security-Policy', value: csp },
        { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
        // A copy without its final address stays out of search results.
        ...(process.env.SITE_URL ? [] : [{ key: 'X-Robots-Tag', value: 'noindex' }]),
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    }];
  },
  // Addresses used by the previous vanaprastha.life website and the first static version.
  async redirects() {
    return [
      { source: '/vanaprastha', destination: '/concept', permanent: true },
      { source: '/vanaprastha/prakriti-resort', destination: '/resort', permanent: true },
      { source: '/vanaprastha/namma-clinic', destination: '/clinic', permanent: true },
      { source: '/blog', destination: '/journal', permanent: true },
      { source: '/blog/:slug', destination: '/journal/:slug', permanent: true },
      { source: '/journal/why-we-chose-this-land', destination: '/journal', permanent: false }, // offline until its claims are checked
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/:page(members|developers|thanks).html', destination: '/:page', permanent: true },
    ];
  },
};

export default config;
