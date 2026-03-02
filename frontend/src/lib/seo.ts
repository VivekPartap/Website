import type { Metadata } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ai-commerce.example.com';

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'AI Commerce Platform',
    template: '%s | AI Commerce Platform'
  },
  description: 'AI-powered e-commerce with immersive 3D shopping experiences.',
  openGraph: {
    title: 'AI Commerce Platform',
    description: 'AI-powered e-commerce with immersive 3D shopping experiences.',
    url: siteUrl,
    siteName: 'AI Commerce Platform',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Commerce Platform',
    description: 'AI-powered e-commerce with immersive 3D shopping experiences.'
  },
  alternates: {
    canonical: siteUrl
  }
};

export function productSchema(product: { id: string; name: string; description: string; price: number; currency: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    sku: product.id,
    offers: {
      '@type': 'Offer',
      priceCurrency: product.currency,
      price: product.price,
      availability: 'https://schema.org/InStock'
    }
  };
}
