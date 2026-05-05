"use client";

import type dictionary from "@/dictionaries/en.json";
import { languages } from "@/types";
import { Gallery4, type Gallery4Item } from "@/components/ui/gallery4";

const IMAGE_CEREMONY =
  "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=1200&auto=format&fit=crop&q=80";
const IMAGE_SEASONAL =
  "https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?w=1200&auto=format&fit=crop&q=80";
const IMAGE_FABRICS =
  "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1200&auto=format&fit=crop&q=80";
const IMAGE_WEDDING_PROGRAMS =
  "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=1200&auto=format&fit=crop&q=80";
const IMAGE_PRIVATE_LABEL =
  "https://images.unsplash.com/photo-1618886614638-80e3c103d31a?w=1200&auto=format&fit=crop&q=80";

export function HomeBalancedSuitLines({
  lang,
  dict,
}: {
  lang: languages;
  dict: typeof dictionary;
}) {
  const h = dict.HomePage;
  const sectionTitle = h["balanced-section-title"] ?? "Balanced Suit Lines";
  const decoratedTitle =
    lang === "en" ? (
      <>
        Balanced{" "}
        <span className="font-Montserrat-Regular text-danger text-[1.15em] leading-none">
          &quot;Suit&quot;
        </span>{" "}
        Lines
      </>
    ) : (
      sectionTitle
    );

  const items: Gallery4Item[] = [
    {
      id: "ceremony-formal",
      title: h["balanced-card-1-title"] ?? "Ceremony & Formal",
      description:
        h["balanced-card-1-description"] ??
        "Luxury silhouettes for weddings, receptions, and formal nights with premium finishing and confident structure.",
      href: `/${lang}/products`,
      image: IMAGE_CEREMONY,
    },
    {
      id: "business-daily",
      title: h["balanced-card-2-title"] ?? "Business & Daily Elegance",
      description:
        h["balanced-card-2-description"] ??
        "Refined tailoring for meetings and daily wear, balancing comfort, durability, and sharp presentation.",
      href: `/${lang}/products`,
      image: IMAGE_FABRICS,
    },
    {
      id: "seasonal",
      title: h["balanced-card-3-title"] ?? "Seasonal Capsule Lines",
      description:
        h["balanced-card-3-description"] ??
        "Spring and winter capsules built for retailer calendars with coordinated cuts, colors, and dependable replenishment.",
      href: `/${lang}/products`,
      image: IMAGE_SEASONAL,
    },
    {
      id: "fabrics",
      title: h["balanced-card-4-title"] ?? "Fabric & Texture Selection",
      description:
        h["balanced-card-4-description"] ??
        "Curated wool blends and performance fabrics for premium feel, clean drape, and long-wear reliability.",
      href: `/${lang}/products`,
      image: IMAGE_FABRICS,
    },
    {
      id: "wedding-programs",
      title: h["balanced-card-5-title"] ?? "Wedding Party Programs",
      description:
        h["balanced-card-5-description"] ??
        "Coordinated groom and party programs with size ranges and consistent color matching for events at scale.",
      href: `/${lang}/products`,
      image: IMAGE_WEDDING_PROGRAMS,
    },
    {
      id: "private-label",
      title: h["balanced-card-6-title"] ?? "Private Label & Wholesale",
      description:
        h["balanced-card-6-description"] ??
        "Bulk-ready manufacturing with private label options, stable lead times, and export-focused support.",
      href: `/${lang}/contact`,
      image: IMAGE_PRIVATE_LABEL,
    },
  ];

  return (
    <Gallery4
      className="mt-10 md:mt-12"
      title={decoratedTitle}
      description={
        h["balanced-section-description"] ??
        "A luxury-ready mix of ceremony and business tailoring, developed for premium retailers and high-volume buyers."
      }
      readMoreLabel={h["balanced-section-cta"] ?? "Explore line"}
      items={items}
    />
  );
}
