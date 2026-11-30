"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { FadeUp } from "../../components/animation";
import { WarehouseAccordion } from "../../components/warehouse-solutions/WarehouseAccordion";

type ShowcaseItem = {
  title: string;
  copy: string;
  image: { src: string; alt: string };
};

type AccordionImageShowcaseProps = {
  items: ShowcaseItem[];
  idPrefix: string;
  /** Overlay the open item's title on the image. */
  caption?: boolean;
  cardClassName?: string;
  className?: string;
};

/** Accordion beside an image that swaps to the open item's visual. */
export function AccordionImageShowcase({
  items,
  idPrefix,
  caption = false,
  cardClassName,
  className,
}: AccordionImageShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  // Keep the last opened item's image when every item is collapsed.
  const [shownIndex, setShownIndex] = useState(0);

  const handleChange = (index: number | null) => {
    setActiveIndex(index);
    if (index !== null) setShownIndex(index);
  };

  return (
    <div
      className={cn(
        "mt-8 grid gap-6 md:mt-10 lg:grid-cols-2 lg:gap-6 3xl:gap-8",
        className,
      )}
    >
      <FadeUp className="h-full">
        <div className="relative aspect-[4/3] h-full overflow-hidden rounded-[10px] bg-[#dce7ef] lg:aspect-auto lg:min-h-[420px]">
          {items.map((item, index) => (
            <Image
              key={item.image.src}
              src={item.image.src}
              alt={item.image.alt}
              fill
              quality={95}
              sizes="(max-width: 1024px) 100vw, 50vw"
              aria-hidden={index !== shownIndex}
              className={cn(
                "object-cover transition-opacity duration-500 ease-out",
                index === shownIndex ? "opacity-100" : "opacity-0",
              )}
            />
          ))}
          {caption ? (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-[#011f40]/85 via-[#011f40]/35 to-transparent"
              />
              <p
                key={shownIndex}
                aria-live="polite"
                className="reveal absolute bottom-6 left-6 right-6 text-xl font-medium text-white md:bottom-8 md:text-[clamp(20px,1.1vw,36px)] 3xl:bottom-10 3xl:left-10"
              >
                {items[shownIndex].title}
              </p>
            </>
          ) : null}
        </div>
      </FadeUp>

      <FadeUp delay={0.1}>
        <WarehouseAccordion
          items={items}
          idPrefix={idPrefix}
          activeIndex={activeIndex}
          onActiveIndexChange={handleChange}
          cardClassName={cardClassName}
        />
      </FadeUp>
    </div>
  );
}
