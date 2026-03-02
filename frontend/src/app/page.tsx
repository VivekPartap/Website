import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import ProductCard, { ProductSummary } from '@/components/ProductCard';

const ThreeHero = dynamic(() => import('@/components/ThreeHero'), { ssr: false });

const featured: ProductSummary[] = [
  { _id: '1', name: 'Neural Sneakers', slug: 'neural-sneakers', price: 199, category: 'Footwear' },
  { _id: '2', name: 'Quantum Jacket', slug: 'quantum-jacket', price: 249, category: 'Fashion' },
  { _id: '3', name: 'Aero Headset', slug: 'aero-headset', price: 319, category: 'Audio' }
];

export default function HomePage() {
  return (
    <section className="space-y-8">
      <div className="grid md:grid-cols-2 gap-6 items-center">
        <div>
          <p className="text-brand-500 font-semibold">Personalized by AI</p>
          <h1 className="text-4xl font-black mt-2">Immersive Shopping, Optimized for Conversions</h1>
          <p className="mt-3 text-white/70">Real-time recommendations, intelligent search, and delightful 3D interactions.</p>
        </div>
        <Suspense fallback={<div className="h-[320px] glass" />}>
          <ThreeHero />
        </Suspense>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        {featured.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  );
}
