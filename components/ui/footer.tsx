import Link from "next/link";
import { Facebook, Instagram, MessageCircle, type LucideIcon } from "lucide-react";
import type dictionary from "@/dictionaries/en.json";
import { Logo } from "@/public/images/SVG";
import type { languages } from "@/types";

const socialLinks = [
  {
    href: "https://www.instagram.com/oliver.factory?igsh=MTFvNGNqb2NiejMxMQ==",
    label: "Instagram",
    icon: Instagram,
  },
  {
    href: "https://www.facebook.com/share/1BnfLvxSwe/?mibextid=wwXIfr",
    label: "Facebook",
    icon: Facebook,
  },
  {
    href: "https://wa.link/40jndi",
    label: "WhatsApp",
    icon: MessageCircle,
  },
] as const satisfies { href: string; label: string; icon: LucideIcon }[];

export default function FooterSection({
  lang,
  dict,
}: {
  lang: languages;
  dict: typeof dictionary;
}) {
  const links = [
    { title: dict.NavBar.home, href: `/${lang}` },
    { title: dict.NavBar.products, href: `/${lang}/products` },
    { title: dict.NavBar["about us"], href: `/${lang}/about-us` },
    { title: dict.NavBar.contact, href: `/${lang}/contact` },
  ];

  const brand = `${dict.Shared.Hamza} ${dict.Shared.Oliver} ${dict.Shared.Factory}`.trim();
  return (
    <footer className="border-t bg-muted py-4">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-row flex-wrap items-center justify-between gap-3">
          <Link
            href={`/${lang}`}
            aria-label="go home"
            className="flex w-fit items-center gap-px font-Hacen-Casablanca text-2xl uppercase text-foreground"
          >
            <span className="relative h-7 w-7 shrink-0 md:h-8 md:w-8">
              <span className="absolute inset-0 hidden dark:block">
                <Logo darkmode="true" className="h-full w-full max-w-full" />
              </span>
              <span className="absolute inset-0 block dark:hidden">
                <Logo darkmode="false" className="h-full w-full max-w-full" />
              </span>
            </span>
            {brand}
          </Link>

          <div className="flex flex-wrap items-center gap-4">
            {links.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className="block text-sm text-muted-foreground duration-150 hover:text-danger md:text-xs"
              >
                <span>{link.title}</span>
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm">
            {socialLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="block text-muted-foreground hover:text-danger"
              >
                <item.icon className="size-5" aria-hidden />
              </Link>
            ))}
          </div>

        </div>
        <div className="mt-1.5 border-t border-border/60 pt-1 text-right">
          <span className="text-[10px] text-muted-foreground/80 md:text-[9px]">
            © {new Date().getFullYear()} {brand}. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
