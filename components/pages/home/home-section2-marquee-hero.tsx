"use client";

import { AnimatedMarqueeHero } from "@/components/ui/hero-3";
import type dictionary from "@/dictionaries/en.json";
import type { languages } from "@/types";

/** Men's suits on Unsplash (`/s/photos/mens-suit`) — public `images.unsplash.com`. */
const SECTION_MARQUEE_IMAGES = [
  "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=900&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1618886614638-80e3c103d31a?w=900&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=900&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=900&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=900&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1623880840102-7df0a9f3545b?w=900&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1622497170185-5d668f816a56?w=900&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1617113930975-f9c7243ae527?w=900&auto=format&fit=crop&q=80",
];

export function HomeSection2MarqueeHero({
  lang,
  dict,
}: {
  lang: languages;
  dict: typeof dictionary;
}) {
  const h = dict.HomePage;

  return (
    <AnimatedMarqueeHero
      title={
        <>
          {h["section2-title-1"]}
          <br />
          {h["section2-title-2"]}
        </>
      }
      description={h["section2-description"]}
      ctaText={h["section2-cta"]}
      ctaHref={`/${lang}/products`}
      images={SECTION_MARQUEE_IMAGES}
      className="h-auto min-h-[65dvh] justify-start pt-8 pb-1 md:min-h-[70dvh] md:pt-10 md:pb-1.5"
    />
  );
}
