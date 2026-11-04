import { cn } from "@/lib/utils";
import { EyebrowLabel } from "./eyebrow-label";

type SectionHeadingProps = {
  /** Eyebrow tag text. */
  eyebrow: string;
  eyebrowColor?: "primary" | "secondary" | "muted";
  /** Headline lines — rendered with manual <br> breaks for editorial layout. */
  lines: string[];
  /** Optional trailing word/phrase rendered in the accent color. */
  accent?: string;
  accentColor?: "primary" | "secondary";
  /** Heading text color: light sections use ink, dark sections use paper. */
  tone?: "light" | "dark";
  align?: "left" | "center";
  /** Show the red underline bar beneath the heading. */
  underline?: boolean;
  /** id for the <h2>, so sections can wire aria-labelledby. */
  id?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  eyebrowColor = "primary",
  lines,
  accent,
  accentColor = "primary",
  tone = "light",
  align = "left",
  underline = false,
  id,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      <EyebrowLabel
        color={eyebrowColor}
        center={align === "center"}
        className="mb-3 sm:mb-4"
      >
        {eyebrow}
      </EyebrowLabel>

      <h2
        id={id}
        className={cn(
          "font-sans text-[clamp(26px,7vw,34px)] sm:text-[clamp(34px,4vw,46px)] leading-[1.1] font-extrabold tracking-[-0.03em]",
          tone === "dark" ? "text-paper" : "text-ink",
        )}
      >
        {lines.map((line, i) => (
          <span key={i}>
            {line}
            {(i < lines.length - 1 || accent) && <br />}
          </span>
        ))}
        {accent && (
          <span
            className={accentColor === "primary" ? "text-gradient-brand" : "text-secondary"}
          >
            {accent}
          </span>
        )}
      </h2>

      {underline && (
        <div
          className={cn(
            "mt-6 h-1 w-16 rounded-full bg-primary",
            align === "center" && "mx-auto",
          )}
          aria-hidden
        />
      )}
    </div>
  );
}
