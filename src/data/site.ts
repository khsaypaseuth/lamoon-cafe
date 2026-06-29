/**
 * Central brand / site configuration.
 * Update social links, brand name, and the public site URL here.
 */
export const site = {
  name: 'Lamoon 1950',
  nameLao: 'ລະມຸນ 1950',
  tagline: 'Cafe & Bistro',
  // Used for SEO canonical / Open Graph / sitemap.
  // Set NEXT_PUBLIC_SITE_URL in your host env (e.g. Replit Secrets) to the live
  // domain. Falls back to the placeholder below if unset.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://lamoon1950.com',
  logo: '/images/logo.png',
  logoWhite: '/images/whitelogo.png',
  ogImage: '/images/Sythan/decor/night.jpg',
  // WhatsApp number in international format, digits only (no +, spaces, or dashes).
  // Currently Branch 1 (Sythan). Update if you add a dedicated WhatsApp line.
  whatsapp: '8562057601115',
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61572632515093',
    tiktok: 'https://www.tiktok.com/@lamoon1950',
    tiktokHandle: '@lamoon1950',
  },
} as const;
