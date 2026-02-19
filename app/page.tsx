'use client';

import HeroImage from '@/components/HeroImage';
import ContactForm from '@/components/ContactForm';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function HomePage() {
  return (
    <main className="flex flex-col">
      <HeroImage
        imageUrl="/images/hero-lifestyle.jpg"
        headline="Discover Timeless Elegance"
        subheadline="Premium curated products from around the world, delivered to your doorstep with uncompromising quality and style."
        primaryCta={{ label: "Shop Collection", href: "/shop" }}
        secondaryCta={{ label: "Explore Categories", href: "#categories" }}
        overlayOpacity="bg-black/60"
      />

      <section id="categories" className="py-20 md:py-28 bg-muted">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col gap-6 md:gap-8">
            <h2 className="text-3xl md:text-5xl font-heading">Shop by Category</h2>
            <p className="text-base md:text-lg text-muted-foreground">
              Explore our carefully curated collections
            </p>
            {/* Render category cards here */}
          </div>
        </div>
      </section>

      <section id="featured" className="py-20 md:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col gap-6 md:gap-8">
            <h2 className="text-3xl md:text-5xl font-heading">Featured Products</h2>
            <p className="text-base md:text-lg text-muted-foreground">
              Handpicked favorites our customers love
            </p>
            {/* Render featured products grid here */}
          </div>
        </div>
      </section>

      <section id="value-props" className="py-20 md:py-28 bg-muted">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col gap-6 md:gap-8">
            <h2 className="text-3xl md:text-5xl font-heading">The Aurevon Difference</h2>
            <p className="text-base md:text-lg text-muted-foreground">
              Why thousands choose us for their lifestyle needs
            </p>
            {/* Render value propositions here */}
          </div>
        </div>
      </section>

      <section id="newsletter" className="py-20 md:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <ContactForm
            headline="Join the Aurevon Circle"
            subheadline="Be the first to know about new arrivals, exclusive offers, and styling tips."
            contactInfo={[{
              icon: '📧',
              label: 'Email',
              value: 'hello@aurevon.com'
            }]}
          />
        </div>
      </section>
    </main>
  );
}
