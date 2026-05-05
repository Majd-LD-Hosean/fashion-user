"use client";

import React, { Fragment, useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/public/images/SVG";
import { MobileMenuPanel } from "@/components/ui/mobile-menu-panel";

interface MinimalistHeroProps {
  logoText?: string;
  navLinks: { label: string; href: string }[];
  mainText: string;
  readMoreLink: string;
  readMoreLabel?: string;
  imageSrc: string;
  imageAlt: string;
  overlayText: {
    part1: string;
    part2: string;
  };
  socialLinks: { icon: LucideIcon; href: string }[];
  locationText: string;
  className?: string;
}

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a
    href={href}
    className="text-sm font-medium tracking-widest text-foreground/60 transition-colors hover:text-danger"
  >
    {children}
  </a>
);

const SocialIcon = ({ href, icon: Icon }: { href: string; icon: LucideIcon }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-foreground/60 transition-colors hover:text-danger"
  >
    <Icon className="h-5 w-5" />
  </a>
);

/** Hydration-safe preset: no entrance offset on server/first paint */
const staticMotion = {
  initial: false as const,
  animate: { opacity: 1, x: 0, y: 0, scale: 1 } as const,
  transition: { duration: 0 },
};

/** 1.3× durations and delays ≈ 30% slower hero entrance motion */
const HERO_ANIM_TIME_SCALE = 1.3;

export const MinimalistHero = ({
  logoText,
  navLinks,
  mainText,
  readMoreLink,
  readMoreLabel = "Read More",
  imageSrc,
  imageAlt,
  overlayText,
  socialLinks,
  locationText,
  className,
}: MinimalistHeroProps) => {
  const prefersReducedMotion = useReducedMotion();
  const [playEntrance, setPlayEntrance] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    setPlayEntrance(true);
  }, [prefersReducedMotion]);

  const useStaticMotion = prefersReducedMotion || !playEntrance;
  const contentKey = prefersReducedMotion ? "reduced" : playEntrance ? "enter" : "boot";

  const logo = useStaticMotion
    ? staticMotion
    : {
        initial: { opacity: 0, x: -20 } as const,
        animate: { opacity: 1, x: 0 } as const,
        transition: { duration: 0.5 * HERO_ANIM_TIME_SCALE },
      };

  const menuBtn = useStaticMotion
    ? staticMotion
    : {
        initial: { opacity: 0, x: 20 } as const,
        animate: { opacity: 1, x: 0 } as const,
        transition: { duration: 0.5 * HERO_ANIM_TIME_SCALE },
      };

  const left = useStaticMotion
    ? staticMotion
    : {
        initial: { opacity: 0, y: 20 } as const,
        animate: { opacity: 1, y: 0 } as const,
        transition: {
          duration: 0.6 * HERO_ANIM_TIME_SCALE,
          delay: 1 * HERO_ANIM_TIME_SCALE,
        },
      };

  const backdropLogo = useStaticMotion
    ? staticMotion
    : {
        initial: { scale: 0.8, opacity: 0 } as const,
        animate: { scale: 1, opacity: 1 } as const,
        transition: {
          duration: 0.8 * HERO_ANIM_TIME_SCALE,
          ease: [0.22, 1, 0.36, 1] as const,
          delay: 0.2 * HERO_ANIM_TIME_SCALE,
        },
      };

  const img = useStaticMotion
    ? staticMotion
    : {
        initial: { opacity: 0, y: 50 } as const,
        animate: { opacity: 1, y: 0 } as const,
        transition: {
          duration: 1 * HERO_ANIM_TIME_SCALE,
          ease: [0.22, 1, 0.36, 1] as const,
          delay: 0.4 * HERO_ANIM_TIME_SCALE,
        },
      };

  const headline = useStaticMotion
    ? staticMotion
    : {
        initial: { opacity: 0, y: 20 } as const,
        animate: { opacity: 1, y: 0 } as const,
        transition: {
          duration: 0.6 * HERO_ANIM_TIME_SCALE,
          delay: 1.2 * HERO_ANIM_TIME_SCALE,
        },
      };

  const social = useStaticMotion
    ? staticMotion
    : {
        initial: { opacity: 0, y: 20 } as const,
        animate: { opacity: 1, y: 0 } as const,
        transition: {
          duration: 0.5 * HERO_ANIM_TIME_SCALE,
          delay: 1.2 * HERO_ANIM_TIME_SCALE,
        },
      };

  const location = useStaticMotion
    ? staticMotion
    : {
        initial: { opacity: 0, y: 20 } as const,
        animate: { opacity: 1, y: 0 } as const,
        transition: {
          duration: 0.5 * HERO_ANIM_TIME_SCALE,
          delay: 1.3 * HERO_ANIM_TIME_SCALE,
        },
      };

  return (
    <>
    <div
      className={cn(
        "relative flex h-screen min-h-0 w-full flex-col items-center justify-between overflow-hidden bg-background px-8 pb-8 pt-2 font-sans md:px-12 md:pb-12 md:pt-3",
        className,
      )}
    >
      <Fragment key={contentKey}>
        <header className="z-30 flex w-full max-w-7xl items-center justify-between">
          <motion.div
            {...logo}
            className="relative h-9 w-[7.25rem] shrink-0 md:h-10 md:w-[8rem]"
            aria-label={logoText ?? "Brand"}
          >
            <span className="absolute inset-0 hidden dark:block">
              <Logo darkmode="true" className="h-full w-full max-w-full" />
            </span>
            <span className="absolute inset-0 block dark:hidden">
              <Logo darkmode="false" className="h-full w-full max-w-full" />
            </span>
          </motion.div>
          <div className="hidden items-center space-x-8 md:flex">
            {navLinks.map((link) => (
              <NavLink key={link.label} href={link.href}>
                {link.label}
              </NavLink>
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
        </header>

        <div className="relative flex min-h-0 w-full max-w-7xl flex-1 flex-col gap-10 md:grid md:grid-cols-3 md:items-stretch md:gap-6 md:py-0">
          <motion.div
            {...left}
            className="z-20 order-1 flex w-full shrink-0 flex-col items-start justify-center text-left md:order-1 md:h-full md:min-h-0 md:w-auto md:items-start md:justify-center md:text-left"
          >
            <p className="max-w-md text-sm leading-relaxed text-foreground/80 md:mx-0 md:max-w-xs">{mainText}</p>
            <a
              href={readMoreLink}
              className="mt-4 inline-block text-sm font-medium text-foreground underline decoration-from-font"
            >
              {readMoreLabel}
            </a>
          </motion.div>

          <div className="relative order-3 flex min-h-0 w-full flex-1 basis-0 flex-col justify-end overflow-visible max-[389px]:hidden md:order-2 md:h-full md:min-h-0">
            <motion.div
              {...backdropLogo}
              className="pointer-events-none absolute inset-0 z-0 flex items-end justify-center pb-0 md:items-end md:pb-0"
              aria-hidden
            >
              <div className="flex h-full max-h-[min(100%,92%)] w-full max-w-full items-end justify-center md:items-center">
                <svg
                  className="h-full max-h-full w-auto max-w-full origin-center scale-[1.3225] shrink-0 opacity-90 md:scale-[1.15]"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="xMidYMid meet"
                  aria-hidden
                >
                  <circle cx="50" cy="50" r="50" className="fill-danger" />
                </svg>
              </div>
            </motion.div>
            <div className="flex min-h-0 w-full flex-1 origin-bottom scale-[1.8216] items-end justify-center md:scale-[1.32]">
              <div className="flex h-full max-h-full translate-y-14 items-end justify-center md:translate-y-20 lg:translate-y-24">
                <motion.img
                  src={imageSrc}
                  alt={imageAlt}
                  className="relative z-10 h-full max-h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_10px_28px_rgba(0,0,0,0.16)] dark:drop-shadow-[0_12px_32px_rgba(0,0,0,0.35)]"
                  {...img}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.onerror = null;
                    target.src =
                      "https://placehold.co/400x600/eab308/ffffff?text=Image+Not+Found";
                  }}
                />
              </div>
            </div>
          </div>

          <motion.div
            {...headline}
            className="z-20 order-2 flex w-full shrink-0 items-center justify-center text-center md:order-3 md:h-full md:min-h-0 md:w-auto md:justify-start"
          >
            <h1 className="w-full text-center text-6xl font-extrabold leading-[1.05] tracking-tight text-foreground md:w-auto md:text-7xl md:leading-none md:tracking-normal lg:text-8xl">
              {overlayText.part1}
              <br />
              {overlayText.part2}
            </h1>
          </motion.div>
        </div>

        <footer className="z-30 flex w-full max-w-7xl items-center justify-between">
          <motion.div {...social} className="flex items-center space-x-4">
            {socialLinks.map((link, index) => (
              <SocialIcon key={index} href={link.href} icon={link.icon} />
            ))}
          </motion.div>
          <motion.div {...location} className="text-sm font-medium text-foreground/80">
            {locationText}
          </motion.div>
        </footer>
      </Fragment>
    </div>
    <MobileMenuPanel
      open={mobileMenuOpen}
      onClose={() => setMobileMenuOpen(false)}
      className="bg-neutral-50 dark:bg-neutral-950"
    >
      {navLinks.map((link) => (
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
    </>
  );
};
