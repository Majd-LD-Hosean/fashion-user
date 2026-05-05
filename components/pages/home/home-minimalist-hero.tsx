"use client";

import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";
import { MinimalistHero } from "@/components/ui/minimalist-hero";
import { languages } from "@/types";

/** Copy of `1122.png` from the project: `public/images/1122.png` */
const HERO_FIGURE_SRC = "/images/1122.png";

type HomeDict = {
  HomePage: Record<string, string>;
  NavBar: Record<string, string>;
  Shared: Record<string, string>;
};

function decodeEntities(s: string) {
  return s
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&");
}

function label(s: string | undefined, fallback: string) {
  return (s ?? fallback).toUpperCase();
}

export function HomeMinimalistHero({ lang, dict }: { lang: languages; dict: HomeDict }) {
  const nav = dict.NavBar ?? {};
  const navLinks = [
    { label: label(nav.home, "home"), href: `/${lang}` },
    { label: label(nav.products, "products"), href: `/${lang}/products` },
    { label: label(nav["about us"], "about"), href: `/${lang}/about-us` },
    { label: label(nav.contact, "contact"), href: `/${lang}/contact` },
  ];

  const socialLinks = [
    { icon: Facebook, href: "https://facebook.com" },
    { icon: Instagram, href: "https://instagram.com" },
    { icon: Twitter, href: "https://twitter.com" },
    { icon: Linkedin, href: "https://linkedin.com" },
  ];

  const logoText = `${dict.Shared.Hamza} ${dict.Shared.Oliver}.`;

  return (
    <MinimalistHero
      className="min-h-[100dvh] bg-neutral-50 text-neutral-950 dark:bg-neutral-950 dark:text-neutral-50"
      logoText={logoText}
      navLinks={navLinks}
      mainText={decodeEntities(dict.HomePage?.prominent ?? "")}
      readMoreLink={`/${lang}/about-us`}
      readMoreLabel={dict.HomePage?.read ?? "Read more"}
      imageSrc={HERO_FIGURE_SRC}
      imageAlt="Hero portrait"
      overlayText={{
        part1: dict.Shared.Hamza,
        part2: dict.Shared.Oliver,
      }}
      socialLinks={socialLinks}
      locationText="Adana, Turkey"
    />
  );
}
