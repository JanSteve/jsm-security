import type { NextConfig } from "next";

const cspHeader = `
  default-src 'self';
  script-src 'self' 'unsafe-eval' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://vitals.vercel-insights.com;
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
  font-src 'self' https://fonts.gstatic.com;
  img-src 'self' blob: data: https:;
  connect-src 'self' https://www.google-analytics.com https://vitals.vercel-insights.com;
  frame-ancestors 'none';
  object-src 'none';
  base-uri 'self';
  upgrade-insecure-requests;
`;

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Content-Security-Policy',
            value: cspHeader.replace(/\n/g, ' ').trim(),
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: '/about', destination: '/#people', permanent: true },
      { source: '/contact', destination: '/#enquiry', permanent: true },
      { source: '/get-quote', destination: '/#enquiry', permanent: true },
      { source: '/services/:path*', destination: '/', permanent: true },
      { source: '/services', destination: '/', permanent: true },
      { source: '/locations/:path*', destination: '/#who-we-help', permanent: true },
      { source: '/locations', destination: '/#who-we-help', permanent: true },
      { source: '/case-studies/:path*', destination: '/', permanent: true },
      { source: '/case-studies', destination: '/', permanent: true },
      { source: '/legal/cookies', destination: '/legal/privacy', permanent: true },
      { source: '/industries/:path*', destination: '/#who-we-help', permanent: true },
      { source: '/industries', destination: '/#who-we-help', permanent: true },
      { source: '/knowledge/:path*', destination: '/blog', permanent: true },
      { source: '/knowledge', destination: '/blog', permanent: true },
      { source: '/compare/:path*', destination: '/#why-jsm', permanent: true },
      { source: '/compare', destination: '/#why-jsm', permanent: true },
      { source: '/security-agencies', destination: '/', permanent: true },
      { source: '/careers', destination: '/#enquiry', permanent: true },
      { source: '/work-opportunities', destination: '/#enquiry', permanent: true },
      { source: '/whats-new', destination: '/blog', permanent: true },
      { source: '/newsletter', destination: '/#enquiry', permanent: true },
    ];
  },
};

export default nextConfig;
