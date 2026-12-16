import { cn } from "@/lib/utils";

/**
 * The DH mark: two overlapping circles — desire and harmony held in balance.
 */
export function DhMark({
  className,
  strokeWidth = 1,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("block", className)}
    >
      <circle
        cx="94"
        cy="120"
        r="74"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
      <circle
        cx="146"
        cy="120"
        r="74"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        opacity="0.55"
      />
      <path
        d="M120 46v148"
        stroke="currentColor"
        strokeWidth={strokeWidth * 0.6}
        opacity="0.3"
      />
      <path
        d="M46 120h148"
        stroke="currentColor"
        strokeWidth={strokeWidth * 0.6}
        opacity="0.3"
      />
    </svg>
  );
}
