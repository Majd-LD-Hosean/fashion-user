"use client";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import { languages } from "@/types";
import { useGetProductsQuery } from "@/services/productsApi";
import { ProjectConfig } from "@/config";
import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";

function SliderProducts({ lang }: { lang: languages }) {
  const isRTL = lang === "ar";
  const carouselRef = useRef<HTMLDivElement>(null);
  const { data, isLoading, isError } = useGetProductsQuery({});
  // Set the direction of the carousel based on language
  useEffect(() => {
    if (carouselRef.current) {
      carouselRef.current.dir = isRTL ? "rtl" : "ltr";
    }
  }, [isRTL]);
  if (isLoading)
    return (
      <p className="p-8 text-center text-5xl font-semibold">
        جاري تحميل البيانات
      </p>
    );
  if (isError)
    return (
      <p className="p-8 text-center text-xl text-destructive">
        {lang === "ar"
          ? "تعذر تحميل المنتجات. تحقق من الاتصال أو إعدادات الخادم."
          : lang === "en"
            ? "Could not load products. Check your connection or API configuration."
            : "Ürünler yüklenemedi. Bağlantınızı veya API yapılandırmanızı kontrol edin."}
      </p>
    );
  const items = data?.Response ?? [];
  return (
    <div className={cn("mx-auto w-full max-w-6xl px-4")}>
      <Carousel className="relative">
        <CarouselContent className="-ml-1 md:-ml-1">
          {items.map((item, index) => (
            <CarouselItem
              key={index}
              className="basis-1/2 p-0 sm:basis-1/2 md:basis-1/3 lg:basis-1/4"
            >
              <div className="relative z-0 aspect-[3/4] overflow-hidden rounded-lg">
                <span
                  className={cn(
                    "polygon-image absolute bottom-0 end-0 z-10 h-1/4 w-1/3 bg-danger",
                    "clip-path-polygon",
                    {
                      "start-0 [rotate:_y_180deg]": isRTL,
                    },
                  )}
                ></span>
                <Image
                  src={
                    ProjectConfig.baseImageUrl + item.imageUrl ||
                    "/placeholder.svg"
                  }
                  alt={
                    lang === "ar"
                      ? item.nameAr
                      : lang === "en"
                        ? item.nameEn
                        : item.nameTr
                  }
                  fill
                  className="object-cover"
                />
              </div>
              <div
                className={cn("mt-2 select-none", {
                  "text-right": isRTL,
                  "text-left": !isRTL,
                })}
              >
                <p className="text-base font-bold sm:text-xl">{item.price} $</p>
                <p className="truncate text-base text-primary/70 sm:text-xl">
                  {lang === "ar"
                    ? item.nameAr
                    : lang === "en"
                      ? item.nameEn
                      : item.nameTr}
                </p>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="absolute left-0 right-0 top-1/2 flex -translate-y-1/2 items-center justify-between">
          <CarouselPrevious
            className={cn("relative left-0 translate-y-0", {
              "rotate-180": isRTL,
              "-scale-x-100": isRTL, // Flip horizontally for RTL
            })}
          />
          <CarouselNext
            className={cn("relative right-0 translate-y-0", {
              "rotate-180": isRTL,
              "-scale-x-100": isRTL, // Flip horizontally for RTL
            })}
          />
        </div>
      </Carousel>
    </div>
  );
}

export default SliderProducts;
