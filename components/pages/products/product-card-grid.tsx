"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { catalogImageSrc } from "@/lib/catalog-image-url";
import { cn } from "@/lib/utils";
import { ProductData } from "@/types";

interface ProductCardGridProps {
  lang: "ar" | "en" | "tr";
  products: ProductData[];
}

type LangKey = "Ar" | "En" | "Tr";

function getLangKey(lang: "ar" | "en" | "tr"): LangKey {
  return (lang.charAt(0).toUpperCase() + lang.slice(1)) as LangKey;
}

function orderLabel(lang: "ar" | "en" | "tr") {
  if (lang === "ar") return "اطلب الآن";
  if (lang === "tr") return "Sipariş ver";
  return "Order now";
}

export function ProductCardGrid({ lang, products }: ProductCardGridProps) {
  const langKey = getLangKey(lang);

  return (
    <div
      className={cn(
        "-mx-1 snap-x snap-mandatory overflow-x-auto overflow-y-visible pb-2 [scrollbar-width:thin]",
        "[-webkit-overflow-scrolling:touch]",
      )}
    >
      <ul className="m-0 flex w-max list-none flex-nowrap gap-4 p-0 sm:gap-5">
        {products.map((product, index) => (
          <li
            key={product.id}
            className={cn(
              "w-[9.25rem] shrink-0 snap-start sm:w-[10rem] md:w-[10.5rem] lg:w-[11rem]",
            )}
          >
            <article
              className={cn(
                "group flex h-full flex-col overflow-hidden rounded-3xl border border-border/50 bg-card/80 shadow-sm",
                "transition-all duration-300 ease-out",
                "hover:-translate-y-px hover:border-danger/25 hover:shadow-md dark:bg-neutral-900/50",
              )}
            >
              <div className="relative aspect-square overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                <Image
                  src={catalogImageSrc(product.imageUrl)}
                  alt={product[`name${langKey}`]}
                  width={282}
                  height={282}
                  sizes="176px"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  priority={index < 6}
                />
                <div className="absolute left-1.5 top-1.5 rounded-full bg-background/95 px-2 py-px text-[10px] font-semibold uppercase tracking-wide text-danger shadow-sm backdrop-blur-sm dark:bg-neutral-950/90 sm:text-[11px]">
                  {lang === "ar" ? "جديد" : lang === "tr" ? "Yeni" : "New"}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-[0.589rem] sm:p-[0.669rem]">
                <h3 className="line-clamp-2 text-[12px] font-semibold leading-tight tracking-tight text-foreground sm:text-[13px]">
                  {product[`name${langKey}`]}
                </h3>
                <p className="mt-[0.294rem] line-clamp-2 text-[11px] leading-snug text-muted-foreground sm:text-[12px]">
                  {product[`description${langKey}`]}
                </p>
                <div className="mt-auto flex flex-col gap-[0.441rem] border-t border-border/40 pt-[0.589rem]">
                  <p className="text-[0.869rem] font-semibold tabular-nums text-danger sm:text-[1.003rem]">
                    ${product.price.toFixed(2)}
                  </p>
                  <Button
                    type="button"
                    size="sm"
                    className="h-[2.06rem] w-full rounded-full bg-danger px-[0.67rem] py-0 text-[12px] font-medium text-white shadow-sm hover:bg-danger/90 sm:h-[2.125rem] sm:text-[13px]"
                  >
                    {orderLabel(lang)}
                  </Button>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
