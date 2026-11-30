"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import { FadeUp } from "../../animation";
import { ArrowButton } from "../../home/SectionPrimitives";
import { industryWorkflows, type IndustryData } from "../industries-data";
import { IndustryHeading } from "./IndustryHeading";

/** Pill tabs of workflows, each showing its steps and recommended robots beside a floor map. */
export function IndustryWorkflows({ data }: { data: IndustryData }) {
  const { workflows } = data;
  const items = workflows.items.map((id) => ({ id, ...industryWorkflows[id] }));
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const shouldReduceMotion = useReducedMotion();
  const active = items[activeIndex];
  const sectionId = `${data.slug}-workflows`;
  const panelId = `${sectionId}-panel`;

  const focusTab = (index: number) => {
    const next = (index + items.length) % items.length;
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const keyActions: Record<string, () => void> = {
      ArrowRight: () => focusTab(activeIndex + 1),
      ArrowLeft: () => focusTab(activeIndex - 1),
      Home: () => focusTab(0),
      End: () => focusTab(items.length - 1),
    };
    const action = keyActions[event.key];
    if (!action) return;
    event.preventDefault();
    action();
  };

  return (
    <section
      id="workflows"
      className="scroll-mt-24 bg-white py-12 md:py-[clamp(56px,4.4vw,120px)]"
    >
      <div className="site-container">
        <IndustryHeading title={workflows.title} intro={workflows.intro} />

        <FadeUp delay={0.12}>
          <div
            role="tablist"
            aria-label={workflows.title}
            className="-mx-6 mt-8 flex gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] md:mx-0 md:mt-10 md:flex-wrap md:px-0 [&::-webkit-scrollbar]:hidden 3xl:gap-3"
          >
            {items.map((workflow, index) => {
              const isActive = index === activeIndex;

              return (
                <button
                  key={workflow.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`${sectionId}-tab-${workflow.id}`}
                  aria-selected={isActive}
                  aria-controls={panelId}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={handleKeyDown}
                  className={cn(
                    "shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-4 py-2.5 font-inter text-sm transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue md:px-5 md:text-[clamp(14px,1vw,24px)]",
                    isActive
                      ? "border-brand-navy bg-brand-navy text-white"
                      : "border-brand-navy/15 bg-white text-brand-navy hover:border-brand-navy/40",
                  )}
                >
                  {workflow.label}
                </button>
              );
            })}
          </div>
        </FadeUp>

        <FadeUp delay={0.16}>
          <div className="mt-6 grid items-center gap-8 lg:grid-cols-[56fr_44fr] lg:gap-[clamp(40px,4vw,96px)]">
            <div className="relative aspect-[744/540] overflow-hidden rounded-[12px] bg-[#f0f0f0]">
              <Image
                src={workflows.image.src}
                alt={workflows.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
            </div>

            <div
              role="tabpanel"
              id={panelId}
              aria-labelledby={`${sectionId}-tab-${active.id}`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={active.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3 className="text-2xl font-semibold text-brand-navy md:text-[clamp(28px,2.2vw,56px)]">
                    {active.title}
                  </h3>
                  <h4 className="mt-5 text-base font-medium text-brand-navy md:mt-7 md:text-[clamp(17px,1.25vw,32px)]">
                    {active.subtitle}
                  </h4>
                  <p className="mt-2 text-sm leading-[1.6] text-brand-charcoal md:text-[clamp(15px,1.1vw,28px)]">
                    {active.copy}
                  </p>

                  <p className="mt-6 text-xs text-brand-charcoal md:text-[clamp(13px,0.95vw,22px)] 3xl:mt-8">
                    Workflow
                  </p>
                  <ol className="mt-2 flex flex-wrap items-center gap-2">
                    {active.steps.map((step, index) => (
                      <li key={step} className="flex items-center gap-2">
                        {index > 0 && (
                          <ArrowRight
                            aria-hidden="true"
                            className="size-3.5 text-brand-charcoal/70 3xl:size-4"
                          />
                        )}
                        <span className="rounded-md bg-[#edf1f5] px-3.5 py-2 text-sm text-brand-navy md:text-[clamp(14px,1vw,24px)] 3xl:px-4">
                          {step}
                        </span>
                      </li>
                    ))}
                  </ol>

                  <p className="mt-6 text-xs text-brand-charcoal md:text-[clamp(13px,0.95vw,22px)] 3xl:mt-8">
                    Recommended robots
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {active.robots.map((robot) => (
                      <li key={robot.name}>
                        <Link
                          href={robot.href}
                          className="inline-flex rounded-md border border-brand-blue px-3 py-2 text-[13px] font-medium text-brand-blue transition-colors hover:bg-[#edf6ff] md:text-[clamp(13px,0.9vw,22px)] 3xl:px-4"
                        >
                          {robot.name}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <ArrowButton
                    target={active.href}
                    aria-label={`Explore ${active.title} use case`}
                    className="mt-7 h-[44px] px-5 3xl:mt-9"
                  >
                    Explore use case
                  </ArrowButton>
                </m.div>
              </AnimatePresence>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
