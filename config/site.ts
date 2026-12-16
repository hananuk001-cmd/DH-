/**
 * Single source of truth for brand-wide, publicly shareable metadata.
 * Replace the placeholder contact details and social handle before launch.
 */
export const siteConfig = {
  name: "DH",
  fullName: "Desire Harmony",
  positioning: "Premium men's fashion",
  tagline: "Desire, in harmony.",
  description:
    "DH — Desire Harmony is a premium men's fashion house creating quietly expressive menswear in natural fibres, made in considered, limited runs in India.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://desireharmony.com",
  locale: "en-IN",
  country: "India",
  currency: "INR",
  established: "2026",
  contactEmail: "hello@desireharmony.com",
  whatsappBusinessNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_BUSINESS_NUMBER ?? "916235810907",
  instagram: "https://www.instagram.com/desireharmony",
  instagramHandle: "@desireharmony",
} as const;

export type SiteConfig = typeof siteConfig;
