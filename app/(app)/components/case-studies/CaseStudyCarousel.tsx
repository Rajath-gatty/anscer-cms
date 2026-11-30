"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { FadeUp } from "../animation";
import { ArrowButton } from "../home/SectionPrimitives";

type CaseStudyMedia = { url: string; alt?: string };
type CaseStudy = {
  id: string;
  title: string;
  description: string;
  url: string;
  image: CaseStudyMedia;
  logo: CaseStudyMedia;
};

const pad = (value: number) => String(value).padStart(2, "0");

export type CaseStudyCarouselProps = {
  title: string;
  viewAll?: { label: string; href: string };
  /** Case studies whose `field` (a hasMany select in the CMS) includes `value`. */
  filter: { field: "industries" | "solutions"; value: string };
};

/** CMS case studies matching `filter`; renders nothing until at least one exists. */
export function CaseStudyCarousel({ title, viewAll, filter }: CaseStudyCarouselProps) {
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    fetch(
      `/api/case-studies?where[${filter.field}][in]=${encodeURIComponent(filter.value)}&depth=1&limit=10`,
      { signal: controller.signal },
    )
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to fetch case studies (${res.status})`);
        return res.json();
      })
      .then((res: { docs?: CaseStudy[] }) => setCaseStudies(res.docs ?? []))
      .catch((err: unknown) => {
        if (!controller.signal.aborted) console.error("Error fetching case studies:", err);
      });

    return () => controller.abort();
  }, [filter.field, filter.value]);

  if (caseStudies.length === 0) return null;

  const active = caseStudies[activeIndex];
  const count = caseStudies.length;
  const go = (step: number) => setActiveIndex((current) => (current + step + count) % count);

  return (
    <section
      id="case-studies"
      className="scroll-mt-24 bg-[#fafafa] py-12 md:py-[clamp(56px,4.4vw,120px)]"
    >
      <div className="site-container">
        <FadeUp className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
          <h2 className="max-w-[18em] text-[28px] font-bold leading-[1.2] text-brand-navy md:text-[clamp(32px,2.5vw,72px)]">
            {title}
          </h2>
          {viewAll ? (
            <ArrowButton
              variant="ghost"
              target={viewAll.href}
              className="shrink-0 text-brand-navy"
            >
              {viewAll.label}
            </ArrowButton>
          ) : null}
        </FadeUp>

        <FadeUp delay={0.08} className="relative mt-8 md:mt-12">
          <div className="relative h-[280px] overflow-hidden rounded-[16px] bg-brand-navy md:aspect-[1328/580] md:h-auto">
            {caseStudies.map((caseStudy, index) => (
              <Image
                key={caseStudy.id}
                src={caseStudy.image.url}
                alt={caseStudy.image.alt ?? `${caseStudy.title} case study`}
                fill
                sizes="(max-width: 768px) 100vw, 90vw"
                className={cn(
                  "object-cover transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  index === activeIndex ? "scale-100 opacity-100" : "scale-105 opacity-0",
                )}
              />
            ))}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(180deg,rgba(1,31,64,.35),rgba(1,31,64,.1)_45%,rgba(1,31,64,.45))]"
            />
            <h3
              aria-live="polite"
              className="absolute left-5 top-5 max-w-[80%] text-xl font-medium text-white md:left-10 md:top-10 md:text-[clamp(28px,2.2vw,56px)]"
            >
              {active.title}
            </h3>

            {count > 1 ? (
              <div className="absolute bottom-5 left-5 flex items-center gap-3 text-white md:bottom-10 md:left-10">
                <span className="grid h-10 min-w-[80px] place-items-center rounded-full border border-white/80 px-4 text-sm">
                  {pad(activeIndex + 1)} / {pad(count)}
                </span>
                <button
                  type="button"
                  aria-label="Previous case study"
                  onClick={() => go(-1)}
                  className="grid size-10 cursor-pointer place-items-center rounded-full border border-white/80 transition hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <ArrowLeft aria-hidden="true" className="size-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next case study"
                  onClick={() => go(1)}
                  className="grid size-10 cursor-pointer place-items-center rounded-full border border-white/80 transition hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <ArrowRight aria-hidden="true" className="size-4" />
                </button>
              </div>
            ) : null}
          </div>

          <article className="relative z-10 mx-4 -mt-10 rounded-[12px] bg-white p-5 shadow-md md:absolute md:bottom-10 md:right-10 md:mx-0 md:mt-0 md:w-[clamp(340px,28vw,640px)] md:p-7">
            <Image
              src={active.logo.url}
              alt={active.logo.alt ?? ""}
              width={150}
              height={40}
              className="h-8 w-auto object-contain md:h-10"
            />
            <p className="mt-4 text-sm leading-[1.6] text-brand-charcoal md:text-[clamp(15px,1.05vw,26px)]">
              {active.description}
            </p>
            <ArrowButton
              target={active.url}
              className="mt-5 h-[44px] w-full justify-center"
            >
              Read their story
            </ArrowButton>
          </article>
        </FadeUp>
      </div>
    </section>
  );
}
