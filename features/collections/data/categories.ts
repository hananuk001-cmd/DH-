export type MenCategory = {
  slug: string;
  name: string;
  index: string;
  headline: string;
  description: string;
  fabric: string;
  details: { title: string; body: string }[];
};

/**
 * The men's wardrobe, organised by garment. These categories are the stable
 * public taxonomy for the storefront; in Phase 3 the catalogue queries will
 * join against the same slugs so navigation and filtering stay in step.
 */
export const menCategories: MenCategory[] = [
  {
    slug: "t-shirts",
    name: "T-Shirts",
    index: "01",
    headline: "The considered everyday.",
    description:
      "A heavier jersey, a clean neckline and a body that holds its shape. The plainest piece in the wardrobe, made with the most attention.",
    fabric: "Long-staple cotton jersey",
    details: [
      {
        title: "The weight",
        body: "A mid-heavy jersey that falls rather than clings, chosen so the fabric reads as cloth, not as a base layer.",
      },
      {
        title: "The neckline",
        body: "A narrow rib, set by hand and finished flat, so it keeps its line after washing.",
      },
      {
        title: "The finish",
        body: "Cut with a little room through the body and a shorter sleeve — quiet proportion, not volume.",
      },
    ],
  },
  {
    slug: "shirts",
    name: "Shirts",
    index: "02",
    headline: "Quiet sheen, easy collar.",
    description:
      "Silk-cotton and poplin shirting with an unhurried drape. Cut generously through the body, with collars that sit softly rather than stand to attention.",
    fabric: "Silk–cotton and cotton poplin",
    details: [
      {
        title: "The cloth",
        body: "A silk-cotton that catches light without shine, and a dry poplin for the plainer days.",
      },
      {
        title: "The collar",
        body: "A soft, unfused construction that follows the neck and relaxes with wear.",
      },
      {
        title: "The cuff",
        body: "A single-button cuff with a clean, narrow finish — no surplus detail.",
      },
    ],
  },
  {
    slug: "jeans",
    name: "Jeans",
    index: "03",
    headline: "Denim without noise.",
    description:
      "Dark, dry denim with a straight leg and a considered rise. No distressing, no hardware beyond what is needed — cloth that records the years quietly.",
    fabric: "Japanese selvedge cotton",
    details: [
      {
        title: "The denim",
        body: "A dry selvedge with enough weight to hold a line and enough softness to live in from the first week.",
      },
      {
        title: "The cut",
        body: "A straight leg with a mid rise, finished with a clean hem and no taper.",
      },
      {
        title: "The fade",
        body: "Left undoctored. The character comes from wear, not from the factory.",
      },
    ],
  },
  {
    slug: "trousers",
    name: "Trousers",
    index: "04",
    headline: "A line that holds.",
    description:
      "Pleated and straight-leg trousers in cotton twill and wool–linen. A high, considered waist and a full leg that finishes cleanly at the ankle.",
    fabric: "Cotton twill and wool–linen",
    details: [
      {
        title: "The pleat",
        body: "A single forward pleat, pressed once and left to open naturally as the leg moves.",
      },
      {
        title: "The waist",
        body: "Sitting at the natural waist with a clean curtain and a hidden closure.",
      },
      {
        title: "The break",
        body: "Cut for a single soft break — long enough to be elegant, short enough to stay out of the way.",
      },
    ],
  },
  {
    slug: "jackets",
    name: "Jackets",
    index: "05",
    headline: "Tailoring, unarmoured.",
    description:
      "Unstructured jackets and an unlined long coat. A natural shoulder, a light canvas and a line that follows the body rather than correcting it.",
    fabric: "Wool–cotton canvas and wool–linen",
    details: [
      {
        title: "The shoulder",
        body: "Soft and natural, with no padding — the jacket takes the shape of the person wearing it.",
      },
      {
        title: "The canvas",
        body: "A light floating canvas through the chest, enough to give form without stiffness.",
      },
      {
        title: "The length",
        body: "Cut just below the seat, so it works over a shirt alone or a light knit beneath.",
      },
    ],
  },
];

export function getMenCategory(slug: string): MenCategory | undefined {
  return menCategories.find((category) => category.slug === slug);
}
