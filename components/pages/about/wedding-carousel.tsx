"use client";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useGetNewsQuery } from "@/services/newsApi";
import { ProjectConfig } from "@/config";
import { languages } from "@/types";

export function WeddingCarousel({ lang }: { lang: languages }) {
  const { data, isLoading } = useGetNewsQuery();
  return (
    <div className="mx-auto w-full">
      {isLoading ? (
        <p className="">جاري تحميل البيانات</p>
      ) : (
        <Carousel className="min-h-[65dvh] w-full bg-primary-foreground sm:min-h-fit">
          <CarouselContent>
            {data?.Response.map((slide) => (
              <CarouselItem key={slide.id}>
                <div className="grid grid-cols-1 items-center gap-8 p-4 text-primary md:grid-cols-2 md:p-16">
                  <div className="relative h-full w-full">
                    <Image
                      src={
                        ProjectConfig.baseImageUrl + slide.imageUrl ||
                        "/placeholder.svg"
                      }
                      alt={slide.contentEn}
                      width={1000}
                      height={1000}
                      className="aspect-[2/1] h-full w-full object-cover"
                      priority
                    />
                  </div>
                  <div>
                    <h2 className="text-2xl font-semibold">
                      {lang === "ar"
                        ? slide.titleAr
                        : lang === "en"
                          ? slide.titleEn
                          : slide.titleTr}
                    </h2>
                    <p className="leading-relaxed">
                      {lang === "ar"
                        ? slide.contentAr
                        : lang === "en"
                          ? slide.contentEn
                          : slide.contentTr}
                    </p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="absolute bottom-8 left-14 opacity-100 sm:left-12 sm:top-1/2 sm:-translate-y-1/2">
            <CarouselPrevious className="h-12 w-12 rounded-full border-primary bg-transparent text-primary opacity-100" />
          </div>
          <div className="absolute bottom-8 right-14 -translate-y-1/2 sm:right-12 sm:top-1/2">
            <CarouselNext className="h-12 w-12 rounded-full border-primary bg-transparent text-primary opacity-100" />
          </div>
        </Carousel>
      )}
    </div>
  );
}
