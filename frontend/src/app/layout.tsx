import type { Metadata } from 'next';
import './globals.css';
import { defaultMetadata } from '@/lib/seo';
import Link from 'next/link';

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="sticky top-0 z-20 border-b border-white/10 bg-brand-900/80 backdrop-blur">
          <nav className="mx-auto max-w-7xl px-4 py-4 flex gap-4 items-center justify-between">
            <Link href="/" className="font-bold">AI Commerce</Link>
            <div className="flex gap-3 text-sm text-white/80">
              <Link href="/products">Products</Link>
              <Link href="/cart">Cart</Link>
              <Link href="/dashboard">Dashboard</Link>
              <Link href="/admin">Admin</Link>
            </div>
          </nav>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
