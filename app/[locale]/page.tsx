import { getDictionary } from "../dictionaries";
import { HomeMinimalistHero } from "@/components/pages/home/home-minimalist-hero";
import { HomeTrustBar } from "@/components/pages/home/home-trust-bar";
import dynamic from "next/dynamic";
import FooterSection from "@/components/ui/footer";
import { languages } from "@/types";

const HomeSection2MarqueeHero = dynamic(
  () =>
    import("@/components/pages/home/home-section2-marquee-hero").then(
      (mod) => mod.HomeSection2MarqueeHero,
    ),
  { loading: () => <section className="min-h-[45dvh]" aria-hidden /> },
);

const HomeServiceJobListing = dynamic(
  () =>
    import("@/components/pages/home/home-service-job-listing").then(
      (mod) => mod.HomeServiceJobListing,
    ),
  { loading: () => <section className="min-h-[24dvh]" aria-hidden /> },
);

const HomeBalancedSuitLines = dynamic(
  () =>
    import("@/components/pages/home/home-balanced-suit-lines").then(
      (mod) => mod.HomeBalancedSuitLines,
    ),
  { loading: () => <section className="min-h-[35dvh]" aria-hidden /> },
);

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: languages }>;
}) {
  const lang = (await params).locale;
  const dict = await getDictionary(lang);
  return (
    <>
      <HomeMinimalistHero lang={lang} dict={dict} />
      <HomeTrustBar dict={dict} />
      <HomeSection2MarqueeHero lang={lang} dict={dict} />
      <HomeServiceJobListing dict={dict} />
      <HomeBalancedSuitLines lang={lang} dict={dict} />
      <FooterSection lang={lang} dict={dict} />
    </>
  );
}
