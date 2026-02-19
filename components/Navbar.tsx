'use client';

import Link from 'next/link';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const navItems = [
  { label: 'Shop All', href: '/shop' },
  { label: 'Home & Living', href: '/category/home-living' },
  { label: 'Fashion', href: '/category/fashion-accessories' },
  { label: 'Tech', href: '/category/tech-gadgets' },
  { label: 'Beauty', href: '/category/beauty-wellness' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-primary text-primary-foreground shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-heading">
          Aurevon
        </Link>
        <button className="text-lg sm:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>
        <div className={cn("sm:flex", { hidden: !menuOpen })}>
          <ul className="flex flex-col sm:flex-row sm:items-center gap-4">
            {navItems.map(item => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-secondary">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
