"use client";

import { Headphones, Package, RotateCcw, ShieldCheck } from "lucide-react";
import JobListingComponent, {
  type Job,
} from "@/components/ui/joblisting-component";
import type dictionary from "@/dictionaries/en.json";

const featureIconClass = "h-5 w-5 shrink-0 text-primary";

export function HomeServiceJobListing({ dict }: { dict: typeof dictionary }) {
  const h = dict.HomePage;
  const campus = h["features-campus-line"];
  const time = h["features-job-time"];

  const jobs: Job[] = [
    {
      company: h["custom-ship"],
      title: h["feature-custom-tagline"],
      logo: <Package className={featureIconClass} aria-hidden />,
      job_description: h["feature-custom-desc"],
      salary: campus,
      location: campus,
      remote: "Hybrid",
      job_time: time,
    },
    {
      company: h["30-day"],
      title: h["feature-return-tagline"],
      logo: <RotateCcw className={featureIconClass} aria-hidden />,
      job_description: h["feature-return-desc"],
      salary: campus,
      location: campus,
      remote: "No",
      job_time: time,
    },
    {
      company: h.support,
      title: h["feature-support-tagline"],
      logo: <Headphones className={featureIconClass} aria-hidden />,
      job_description: h["feature-support-desc"],
      salary: campus,
      location: campus,
      remote: "Yes",
      job_time: time,
    },
    {
      company: h.quality,
      title: h["feature-quality-tagline"],
      logo: <ShieldCheck className={featureIconClass} aria-hidden />,
      job_description: h["feature-quality-desc"],
      salary: campus,
      location: campus,
      remote: "No",
      job_time: time,
    },
  ];

  return (
    <section className="custom-container mt-14 py-3 md:mt-16 md:py-4">
      <JobListingComponent jobs={jobs} className="!p-0" />
    </section>
  );
}
