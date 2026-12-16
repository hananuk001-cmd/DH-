"use client";

import Link from "next/link";
import { Heart, Search, User } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Wordmark } from "@/components/brand/wordmark";
import { CartIconLink } from "@/components/cart/cart-icon-link";
import { MobileNav } from "@/components/layout/mobile-nav";
import { SearchDialog } from "@/components/layout/search-dialog";
import { Container } from "@/components/shared/container";
import { mainNav } from "@/config/navigation";
import { cn } from "@/lib/utils";

const iconLinkClass =
  "flex size-9 items-center justify-center text-ink/75 transition-colors duration-300 hover:text-ink";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        setSearchOpen((open) => !open);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled
            ? "border-line/80 bg-paper/90 backdrop-blur-md supports-[backdrop-filter]:bg-paper/80"
            : "border-transparent bg-paper",
        )}
      >
        <Container className="relative flex h-16 items-center justify-between lg:h-20">
          <div className="flex items-center">
            <MobileNav />
            <Wordmark className="ml-1 lg:ml-0" />
          </div>

          <nav
            aria-label="Primary"
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-6 lg:flex xl:gap-8"
          >
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className="link-underline text-[0.625rem] font-normal tracking-[0.18em] text-ink/70 uppercase transition-colors duration-300 hover:text-ink"
              >
                {item.title}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-0.5 sm:gap-1">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search DH"
              aria-haspopup="dialog"
              className={iconLinkClass}
            >
              <Search aria-hidden="true" className="size-[18px]" strokeWidth={1.25} />
            </button>

            <Link
              href="/account"
              aria-label="Your account"
              className={cn(iconLinkClass, "hidden sm:flex")}
            >
              <User aria-hidden="true" className="size-[18px]" strokeWidth={1.25} />
            </Link>

            <Link
              href="/wishlist"
              aria-label="Your wishlist"
              className={cn(iconLinkClass, "hidden sm:flex")}
            >
              <Heart aria-hidden="true" className="size-[18px]" strokeWidth={1.25} />
            </Link>

            <CartIconLink />
          </div>
        </Container>
      </header>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}
