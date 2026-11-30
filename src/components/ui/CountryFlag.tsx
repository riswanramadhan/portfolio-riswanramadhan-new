import { cn } from "@/lib/utils";

interface CountryFlagProps {
  country: "Japan";
  className?: string;
}

/** Round country mark. Japan's Hinomaru: a red disc on white. */
export function CountryFlag({ country, className }: CountryFlagProps) {
  return (
    <span
      role="img"
      aria-label={`${country} flag`}
      className={cn(
        "relative inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-white shadow-[inset_0_0_0_1px_rgba(17,17,17,.12),0_1px_2px_rgba(0,0,0,.1)]",
        className,
      )}
    >
      <span className="size-[48%] rounded-full bg-[#BC002D]" />
    </span>
  );
}
