import Link from 'next/link';

export type ProductSummary = {
  _id: string;
  name: string;
  slug: string;
  price: number;
  category: string;
};

export default function ProductCard({ product }: { product: ProductSummary }) {
  return (
    <Link className="glass p-4 transition hover:scale-[1.01]" href={`/products/${product.slug}`}>
      <p className="text-xs text-white/70">{product.category}</p>
      <h3 className="mt-1 text-lg font-semibold">{product.name}</h3>
      <p className="mt-2 text-brand-500 font-bold">${product.price.toFixed(2)}</p>
    </Link>
  );
}
