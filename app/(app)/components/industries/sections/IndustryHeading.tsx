import { cn } from "@/lib/utils";
import { FadeUp } from "../../animation";

/** Title + intro block. `split` puts the intro beside the title from `lg` up. */
export function IndustryHeading({
  title,
  intro,
  layout = "split",
  className,
}: {
  title: string;
  intro?: string;
  layout?: "split" | "center";
  className?: string;
}) {
  const centered = layout === "center";

  return (
    <div
      className={cn(
        "grid gap-4 md:gap-6",
        centered
          ? "text-center"
          : "lg:grid-cols-2 lg:gap-[clamp(40px,3vw,96px)]",
        className,
      )}
    >
      <FadeUp>
        <h2 className="text-[28px] font-bold leading-[1.2] text-brand-navy md:text-[clamp(32px,2.5vw,72px)]">
          {title}
        </h2>
      </FadeUp>
      {intro ? (
        <FadeUp delay={0.08}>
          <p
            className={cn(
              "text-sm leading-6 text-brand-charcoal md:text-[clamp(16px,1.1vw,28px)] md:leading-[1.6]",
              centered && "mx-auto max-w-[52em]",
            )}
          >
            {intro}
          </p>
        </FadeUp>
      ) : null}
    </div>
  );
}
