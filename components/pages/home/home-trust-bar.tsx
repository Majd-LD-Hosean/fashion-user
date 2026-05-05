import { Award, Globe2, Sparkles } from "lucide-react";
import type dictionary from "@/dictionaries/en.json";

export function HomeTrustBar({ dict }: { dict: typeof dictionary }) {
  const h = dict.HomePage;

  const trustItems = [
    {
      icon: Award,
      number: h["trust-since-number"],
      title: h["trust-since-title"],
      accent: "text-danger",
    },
    {
      icon: Globe2,
      number: h["trust-points-number"],
      title: h["trust-points-title"],
      accent: "text-danger",
    },
    {
      icon: Sparkles,
      number: h["trust-recommended-number"],
      title: h["trust-recommended-title"],
      accent: "text-danger",
    },
  ];

  return (
    <section className="w-full bg-muted px-4 py-3 text-foreground md:px-8 md:py-4">
      <div className="mx-0 grid w-full max-w-7xl grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6 md:mx-auto">
        {trustItems.map((item) => (
          <article
            key={item.title}
            className="flex items-center justify-start gap-2.5 md:justify-center"
          >
            <item.icon className="h-4 w-4 shrink-0 text-foreground" aria-hidden />
            <span className="h-7 w-px bg-danger" />
            <div className="min-w-0 leading-tight">
              <p className={`text-[0.95rem] font-semibold ${item.accent}`}>{item.number}</p>
              <p className="truncate text-[0.68rem] font-medium text-muted-foreground">{item.title}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
