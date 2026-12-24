
import { CalendarDays } from "lucide-react";

type EventBannerProps = {
  title: string;
  subtitle?: string;
};

export default function EventBanner({
  title,
  subtitle,
}: EventBannerProps) {
  return (
    <section
      className="
        relative isolate flex min-h-[64px] items-center
        overflow-hidden rounded-xl
        border border-[#7650A8]
        px-5 py-2 text-white
        shadow-sm
        md:min-h-[68px] md:px-7 md:py-2
      "
      style={{
        background:
          "linear-gradient(100deg, #4B247A 0%, #7650AE 48%, #A98BE0 100%)",
      }}
      aria-label={`${title} dashboard section`}
    >
      {/* DECORATIVE BACKGROUND ELEMENTS */}
      <div className="pointer-events-none absolute -right-10 -top-24 h-56 w-56 rounded-full border-[24px] border-white/5" />

      <div className="pointer-events-none absolute -bottom-24 right-40 h-44 w-44 rounded-full border-[18px] border-white/5" />

      {/* BANNER CONTENT */}
      <div className="relative z-10 flex w-full items-center justify-between gap-3">

        {/* SELECTED TAB TITLE */}
        <div className="min-w-0 flex-1">
          <h1 className="text-xl font-bold leading-tight tracking-tight text-white md:text-2xl">
            {title}
          </h1>

          {/* INDENTED ANNOUNCEMENT TAB SUBTITLE */}
          {subtitle && (
            <p className="mt-1 text-xs font-medium tracking-wide text-sky-200 md:text-sm">
              {subtitle}
            </p>
          )}
        </div>

        {/* EVENT DATE + C5i LOGO */}
        <div className="flex shrink-0 items-center gap-3">

          {/* EVENT DATE */}
          <div className="flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-2 backdrop-blur-sm md:px-4">

            <CalendarDays
              size={16}
              className="shrink-0 text-sky-200"
            />

            <span className="whitespace-nowrap text-[10px] font-semibold text-white md:text-xs">
              November 30 – December 4, 2026
            </span>

          </div>

{/* OFFICIAL C5i LOGO */}
<div className="ml-2 flex h-[34px] w-[78px] shrink-0 items-center justify-center overflow-hidden rounded-md bg-white p-0 shadow-sm">
  <img
    src="https://mma.prnewswire.com/media/2414892/C5i_New_Logo.jpg"
    alt="C5i"
    className="h-full w-full scale-[1.25] object-contain"
  />
</div>
        </div>
      </div>
    </section>
  );
}
