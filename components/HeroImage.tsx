'use client';

import { Button } from '@/components/ui/button';

interface HeroImageProps {
  imageUrl: string;
  headline: string;
  subheadline: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  overlayOpacity?: string;
}

export function HeroImage({
  imageUrl,
  headline,
  subheadline,
  primaryCta,
  secondaryCta,
  overlayOpacity = 'bg-black/60',
}: HeroImageProps) {
  return (
    <section className="relative min-h-[600px] md:min-h-[700px] flex items-center justify-center">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(' + imageUrl + ')' }} />
      <div className={'absolute inset-0 ' + overlayOpacity} />
      <div className="relative z-10 container mx-auto max-w-7xl px-4 text-center text-white">
        <p className="inline-flex items-center rounded-full border border-white/30 px-4 py-1 text-xs uppercase tracking-[0.3em] text-white/80">Luxury Real Estate Collection</p>
        <h1 className="mt-6 font-heading text-5xl md:text-7xl font-semibold tracking-tight">
          {headline}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl font-body text-base md:text-lg text-white/90">
          {subheadline}
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" className="rounded-md px-10 py-6 text-sm md:text-base font-semibold uppercase tracking-wide bg-secondary text-secondary-foreground hover:bg-secondary/90" asChild>
            <a href={primaryCta.href}>{primaryCta.label}</a>
          </Button>
          {secondaryCta && (
            <Button variant="outline" size="lg" className="rounded-md px-10 py-6 text-sm md:text-base font-semibold uppercase tracking-wide border-white text-white hover:bg-white/10" asChild>
              <a href={secondaryCta.href}>{secondaryCta.label}</a>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
