import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/utils";

type ArrowLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  showArrow?: boolean;
};

export function ArrowLink({
  href,
  children,
  className,
  showArrow = true,
}: ArrowLinkProps) {
  const isExternal =
    href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");

  const classes = cn(
    "group/link eyebrow inline-flex items-center gap-3 text-foreground",
    className,
  );

  const content = (
    <>
      <span className="link-underline">{children}</span>
      {showArrow ? (
        <ArrowUpRight
          aria-hidden="true"
          className="size-3.5 transition-transform duration-500 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
          strokeWidth={1.25}
        />
      ) : null}
    </>
  );

  if (isExternal) {
    return (
      <a
        href={href}
        className={classes}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer noopener" : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
