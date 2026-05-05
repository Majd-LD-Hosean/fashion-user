"use client";
import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./carousel";
import Image, { StaticImageData } from "next/image";

function SliderImages({
  items,
}: {
  items: {
    title: string;
    image: StaticImageData | string;
  }[];
}) {
  return (
    <Carousel className="custom-container relative sm:max-w-[70%]">
      <CarouselContent>
        {items.map((item, index) => (
          <CarouselItem
            key={index}
            className="flex basis-1/2 flex-col gap-3 sm:basis-1/3 md:basis-1/4 lg:basis-1/5"
          >
            <div className="relative">
              <span className="polygon-image absolute bottom-0 end-0 h-1/4 w-1/3 bg-danger"></span>
              <Image
                src={item.image}
                alt={item.title}
                sizes="100%"
                className="aspect-[2/3] w-full object-cover"
              />
            </div>
            <div>
              <p className="text-sm text-primary/70">{item.title}</p>
              <p className="text-base font-bold">price</p>
            </div>
          </CarouselItem>
        ))}
        {items.map((item, index) => (
          <CarouselItem key={index} className="basis-1/5">
            <Image
              src={item.image}
              alt={item.title}
              sizes="100%"
              className="aspect-[2/3] w-full object-cover"
            />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="hidden sm:flex" />
      <CarouselNext className="hidden sm:flex" />
    </Carousel>
  );
}

export default SliderImages;
