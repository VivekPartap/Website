import type { Metadata } from 'next';
import { productSchema } from '@/lib/seo';

const catalog = {
  'neural-sneakers': { id: '1', name: 'Neural Sneakers', description: 'Adaptive cushioning powered by AI gait analytics.', price: 199, currency: 'USD' }
};

export async function generateStaticParams() {
  return Object.keys(catalog).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const product = catalog[params.slug as keyof typeof catalog];
  if (!product) return { title: 'Product Not Found' };
  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      type: 'product'
    }
  };
}

export default function ProductDetails({ params }: { params: { slug: string } }) {
  const product = catalog[params.slug as keyof typeof catalog];
  if (!product) return <div>Missing product.</div>;
  const schema = productSchema(product);

  return (
    <article className="space-y-4">
      <h1 className="text-3xl font-bold">{product.name}</h1>
      <p className="text-white/70">{product.description}</p>
      <div className="glass p-6">3D Product Viewer: rotate, zoom, lighting controls (R3F integration point).</div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </article>
  );
}
