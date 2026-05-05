"use client";
import { ProjectConfig } from "@/config";
import { useGetAllOffersQuery } from "@/services/offersApi";
import Image from "next/image";

function Offers() {
  const { data, isLoading } = useGetAllOffersQuery();
  if (isLoading)
    return (
      <p className="p-8 text-center text-5xl font-semibold">
        جاري تحميل البيانات
      </p>
    );
  return (
    <section className="my-8 grid grid-cols-3">
      {data?.Response.map((offer, index) => {
        if (index % 2 == 0)
          return (
            <div key={index}>
              <Image
                alt="SmartCasualSuitsImage"
                src={ProjectConfig.baseImageUrl + offer.imageUrl}
                sizes="100%"
                width={1000}
                height={1000}
                className="aspect-square w-10/12 object-cover grayscale sm:w-1/2 md:w-1/3"
              />
              <div className="flex h-full w-10/12 flex-col items-center justify-center gap-4 p-12 sm:w-1/2 md:w-1/3">
                <p className="bg-primary px-2 py-1 text-sm uppercase text-primary-foreground">
                  classic suit
                </p>
                <div className="grid text-center font-Hacen-Casablanca text-5xl text-danger">
                  <span>Men</span>
                  <span>Suit</span>
                  <span>Set</span>
                </div>
                <span className="h-[1px] w-full bg-primary"></span>
                <p className="px-2 py-1 text-base uppercase">New Arrival</p>
              </div>
            </div>
          );
        else
          return (
            <div key={index}>
              <div className="flex h-full w-10/12 flex-col items-center justify-center gap-4 p-12 sm:w-1/2 md:w-1/3">
                <p className="bg-primary px-2 py-1 text-sm uppercase text-primary-foreground">
                  classic suit
                </p>
                <div className="grid text-center font-Hacen-Casablanca text-5xl text-danger">
                  <span>Men</span>
                  <span>Suit</span>
                  <span>Set</span>
                </div>
                <span className="h-[1px] w-full bg-primary"></span>
                <p className="px-2 py-1 text-base uppercase">New Arrival</p>
              </div>
              <Image
                alt="SmartCasualSuitsImage"
                src={ProjectConfig.baseImageUrl + offer.imageUrl}
                sizes="100%"
                width={1000}
                height={1000}
                className="aspect-square w-10/12 object-cover grayscale sm:w-1/2 md:w-1/3"
              />
            </div>
          );
      })}
    </section>
  );
}

export default Offers;
