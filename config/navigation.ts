export type NavItem = {
  title: string;
  href: string;
  description?: string;
};

export const mainNav: NavItem[] = [
  { title: "Men", href: "/men", description: "The men's wardrobe" },
  { title: "New Arrivals", href: "/new-arrivals", description: "Chapter One" },
  { title: "Best Sellers", href: "/best-sellers", description: "Most requested" },
  { title: "Collections", href: "/collections", description: "The men's collections" },
  { title: "About DH", href: "/about", description: "The house and its philosophy" },
  { title: "Contact", href: "/contact", description: "Speak with the house" },
];

export const utilityNav: NavItem[] = [
  { title: "Search", href: "/search" },
  { title: "Account", href: "/account" },
  { title: "Wishlist", href: "/wishlist" },
  { title: "Bag", href: "/bag" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Shop",
    items: [
      { title: "Men", href: "/men" },
      { title: "New Arrivals", href: "/new-arrivals" },
      { title: "Best Sellers", href: "/best-sellers" },
      { title: "Collections", href: "/collections" },
    ],
  },
  {
    title: "The House",
    items: [
      { title: "About DH", href: "/about" },
      { title: "Philosophy", href: "/about#philosophy" },
      { title: "Materials & care", href: "/about#materials" },
      { title: "Contact", href: "/contact" },
    ],
  },
];
