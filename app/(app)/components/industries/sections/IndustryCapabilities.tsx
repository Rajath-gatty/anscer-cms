"use client";

import { useInView, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { FadeUp } from "../../animation";
import { WarehouseAccordion } from "../../warehouse-solutions/WarehouseAccordion";
import type { IndustryData, IndustryImage } from "../industries-data";
import { IndustryHeading } from "./IndustryHeading";

type CapabilityItem = IndustryData["capabilities"]["items"][number];
type CapabilityMedia =
  | ({ kind: "image" } & IndustryImage)
  | { kind: "video"; src: string };

function getMedia(item: CapabilityItem): CapabilityMedia | undefined {
  if (item.video) return { kind: "video", src: item.video };
  if (item.image) return { kind: "image", ...item.image };
  return undefined;
}

/** Accordion of capabilities; the photo or video beside it follows the open item. */
export function IndustryCapabilities({ data }: { data: IndustryData }) {
  const { capabilities } = data;
  const media = capabilities.items.flatMap((item) => {
    const itemMedia = getMedia(item);
    return itemMedia ? [itemMedia] : [];
  });
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const [shownSrc, setShownSrc] = useState(media[0]?.src);
  // Videos load and play only while the section is near the viewport.
  const gridRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(gridRef, { margin: "200px 0px" });

  const handleChange = (index: number | null) => {
    setActiveIndex(index);
    // Items without their own media keep the one already showing.
    const itemMedia = index === null ? undefined : getMedia(capabilities.items[index]);
    if (itemMedia) setShownSrc(itemMedia.src);
  };

  return (
    <section className="bg-[#e6ebf0] py-12 md:py-[clamp(56px,4.4vw,120px)]">
      <div className="site-container">
        <IndustryHeading title={capabilities.title} intro={capabilities.intro} />

        <div ref={gridRef} className="mt-8 grid gap-6 md:mt-10 lg:grid-cols-2 lg:items-stretch 3xl:gap-8">
          <FadeUp delay={0.08}>
            <WarehouseAccordion
              items={capabilities.items}
              idPrefix={`${data.slug}-capability`}
              activeIndex={activeIndex}
              onActiveIndexChange={handleChange}
              cardClassName="bg-[#fafafa]"
              titleClassName="font-medium text-brand-blue md:text-[clamp(18px,1.4vw,34px)]"
              copyClassName="md:text-[clamp(15px,1.1vw,26px)] md:leading-[1.6] 3xl:text-[clamp(15px,1.1vw,26px)]"
            />
          </FadeUp>

          {media.length ? (
            <FadeUp
              delay={0.12}
              className="relative order-first aspect-[652/514] overflow-hidden lg:order-none rounded-[12px] bg-[#9ea4a8] lg:aspect-auto lg:min-h-[400px]"
            >
              {media.map((item) => {
                const isShown = item.src === shownSrc;
                const className = cn(
                  "object-cover transition-opacity duration-500 ease-out",
                  isShown ? "opacity-100" : "opacity-0",
                );
                return item.kind === "video" ? (
                  <CapabilityVideo
                    key={item.src}
                    src={item.src}
                    isActive={isShown && isInView}
                    className={className}
                  />
                ) : (
                  <Image
                    key={item.src}
                    src={item.src}
                    alt={item.alt}
                    fill
                    quality={95}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    aria-hidden={!isShown}
                    className={className}
                  />
                );
              })}
            </FadeUp>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/**
 * Muted looping clip. Inactive clips stay paused and are not preloaded, so a
 * video downloads only once it is shown on screen. With reduced motion it shows a still frame.
 */
function CapabilityVideo({
  src,
  isActive,
  className,
}: {
  src: string;
  isActive: boolean;
  className: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isActive && !shouldReduceMotion) {
      // play() rejects if the browser blocks autoplay; the first frame still shows.
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isActive, shouldReduceMotion]);

  return (
    <video
      ref={videoRef}
      src={`${src}#t=0.001`}
      muted
      loop
      playsInline
      preload={isActive ? "auto" : "none"}
      aria-hidden="true"
      tabIndex={-1}
      className={cn("absolute inset-0 h-full w-full", className)}
    />
  );
}
