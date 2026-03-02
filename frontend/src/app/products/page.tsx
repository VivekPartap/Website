import type { Metadata } from 'next';
import ProductCard from '@/components/ProductCard';

export const metadata: Metadata = {
  title: 'AI Product Listing',
  description: 'Search and filter products using natural language intent.'
};

const products = [
  { _id: '1', name: 'Neural Sneakers', slug: 'neural-sneakers', price: 199, category: 'Footwear' },
  { _id: '2', name: 'Quantum Jacket', slug: 'quantum-jacket', price: 249, category: 'Fashion' },
  { _id: '3', name: 'Aero Headset', slug: 'aero-headset', price: 319, category: 'Audio' }
];

export default function ProductsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">AI Smart Search Results</h1>
      <div className="glass p-4">Natural language query: "Show lightweight premium audio under $400"</div>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
}
