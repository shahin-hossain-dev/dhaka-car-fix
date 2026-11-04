type EyebrowLabelProps = {
  children: React.ReactNode;
  color?: "primary" | "secondary" | "muted";
  center?: boolean;
  className?: string;
};

/**
 * Section eyebrow labels were removed site-wide; this renders nothing so every
 * existing call site (and `SectionHeading`) drops the label without edits.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function EyebrowLabel(_props: EyebrowLabelProps) {
  return null;
}
