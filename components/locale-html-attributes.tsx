"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const LOCALES = new Set(["en", "ar", "tr"]);

export function LocaleHtmlAttributes() {
  const pathname = usePathname();

  useEffect(() => {
    const first = pathname.split("/").filter(Boolean)[0];
    const locale = first && LOCALES.has(first) ? first : "en";
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [pathname]);

  return null;
}
