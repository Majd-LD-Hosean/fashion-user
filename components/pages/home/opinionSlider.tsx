"use client";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import { useGetNewsQuery } from "@/services/newsApi";
import { ProjectConfig } from "@/config";
import { languages } from "@/types";
function OpinionSlider({ lang }: { lang: languages }) {
  const { data, isLoading } = useGetNewsQuery();
  if (isLoading)
    return (
      <p className="p-8 text-center text-5xl font-semibold">
        جاري تحميل البيانات
      </p>
    );
  return (
    <Carousel className="container relative mx-auto max-w-[70%] sm:max-w-[80%]">
      <CarouselContent className="gap-16">
        {data?.Response.map((item, index) => (
          <CarouselItem
            key={index}
            className="flex basis-full flex-col gap-3 sm:basis-1/2"
          >
            <div className="bg-primary/50">
              <Image
                src={ProjectConfig.baseImageUrl + item.imageUrl}
                alt={
                  lang === "ar"
                    ? item.titleAr
                    : lang === "en"
                      ? item.titleEn
                      : item.titleTr
                }
                width={1000}
                height={1000}
                sizes="100%"
                className="aspect-[2/1] w-full object-cover mix-blend-overlay"
              />
            </div>
            <div>
              <p className="font-Hacen-Casablanca text-lg uppercase text-primary-foreground md:text-xl lg:text-2xl">
                {lang === "ar"
                  ? item.titleAr
                  : lang === "en"
                    ? item.titleEn
                    : item.titleTr}
              </p>
              <p className="text-base font-bold text-danger md:text-lg">
                {new Date(item.dateCreated).toDateString()}
              </p>
              <p className="text-primary-foreground mt-8">
                {lang === "ar"
                  ? item.contentAr
                  : lang === "en"
                    ? item.contentEn
                    : item.contentTr}
              </p>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}

export default OpinionSlider;
