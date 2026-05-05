"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { languages } from "@/types";
import { Logo } from "@/public/images/SVG";
import { MobileMenuPanel } from "@/components/ui/mobile-menu-panel";

type NavLabels = {
  home?: string;
  products?: string;
  "about us"?: string;
  contact?: string;
};

const staticMotion = {
  initial: false as const,
  animate: { opacity: 1, x: 0 } as const,
  transition: { duration: 0 },
};

const NAV_ANIM_TIME_SCALE = 1.3;

function label(s: string | undefined, fallback: string) {
  return (s ?? fallback).toUpperCase();
}

export function MainSiteNavbar({
  locale,
  labels,
}: {
  locale: languages;
  labels: NavLabels;
}) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [playEntrance, setPlayEntrance] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    setPlayEntrance(true);
  }, [prefersReducedMotion]);

  if (pathname === `/${locale}`) {
    return null;
  }

  const useStaticMotion = prefersReducedMotion || !playEntrance;

  const logo = useStaticMotion
    ? staticMotion
    : {
        initial: { opacity: 0, x: -20 } as const,
        animate: { opacity: 1, x: 0 } as const,
        transition: { duration: 0.5 * NAV_ANIM_TIME_SCALE },
      };

  const menuBtn = useStaticMotion
    ? staticMotion
    : {
        initial: { opacity: 0, x: 20 } as const,
        animate: { opacity: 1, x: 0 } as const,
        transition: { duration: 0.5 * NAV_ANIM_TIME_SCALE },
      };

  const links = [
    { href: `/${locale}`, label: label(labels.home, "home") },
    { href: `/${locale}/products`, label: label(labels.products, "products") },
    { href: `/${locale}/about-us`, label: label(labels["about us"], "about") },
    { href: `/${locale}/contact`, label: label(labels.contact, "contact") },
  ];

  return (
    <header className="relative z-30 w-full bg-neutral-50 text-neutral-950 dark:bg-neutral-950 dark:text-neutral-50">
      <div className="mx-auto w-full max-w-7xl px-8 pt-2 font-sans md:px-12 md:pt-3">
        <nav className="flex w-full items-center justify-between">
          <motion.div
            {...logo}
            className="relative h-9 w-[7.25rem] shrink-0 md:h-10 md:w-[8rem]"
          >
            <Link href={`/${locale}`} className="absolute inset-0 block" aria-label="Brand">
              <span className="absolute inset-0 hidden dark:block">
                <Logo darkmode="true" className="h-full w-full max-w-full" />
              </span>
              <span className="absolute inset-0 block dark:hidden">
                <Logo darkmode="false" className="h-full w-full max-w-full" />
              </span>
            </Link>
          </motion.div>

          <div className="hidden items-center space-x-8 md:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium tracking-widest text-foreground/60 transition-colors hover:text-danger"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <motion.button
            {...menuBtn}
            type="button"
            className="flex flex-col space-y-1.5 md:hidden"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            <span className="block h-0.5 w-6 bg-foreground"></span>
            <span className="block h-0.5 w-6 bg-foreground"></span>
            <span className="block h-0.5 w-5 bg-foreground"></span>
          </motion.button>
        </nav>
      </div>
      <MobileMenuPanel
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        className="bg-neutral-50 dark:bg-neutral-950"
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setMobileMenuOpen(false)}
            className="rounded-md px-1 py-3 text-sm font-medium tracking-widest text-foreground/60 transition-colors hover:bg-muted hover:text-danger"
          >
            {link.label}
          </Link>
        ))}
      </MobileMenuPanel>
    </header>
  );
}
