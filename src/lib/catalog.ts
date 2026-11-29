import raw from "@/data/catalog.json";

export type CollectionSlug = "amour" | "bridal" | "special-order" | "archive";

export type ProductImage = { src: string; w: number; h: number };

export type Product = {
  slug: string;
  name: string;
  price: number;
  compareAt: number | null;
  collections: CollectionSlug[];
  type: "Sandals" | "Pumps" | "Boots";
  colour: "Noir" | "Ivoire" | "Powder" | "Metallic" | "Animalier";
  heel: number | null;
  images: ProductImage[];
  details: string[];
  availability: { kind: "stock" | "preorder" | "made"; note: string | null };
  fit: string | null;
  sizes: { size: string; inStock: boolean }[];
  option: { label: string; values: string[] } | null;
  soldOut: boolean;
};

export const products = raw as Product[];

export const bySlug = (slug: string) => products.find((p) => p.slug === slug);

export type CollectionMeta = {
  slug: CollectionSlug | "all";
  title: string;
  kicker: string;
  line: string;
  image: string;
  light?: boolean;
};

export const collections: CollectionMeta[] = [
  {
    slug: "amour",
    title: "Amour",
    kicker: "Fall 2026",
    line: "Fourteen styles for after dark. Suede, lace, python, and a heel finished in 24K gold.",
    image: "/editorial/strappy.jpg",
  },
  {
    slug: "bridal",
    title: "Ivoire",
    kicker: "The Bridal Collection",
    line: "For the walk you will remember. Ivoire, powder and light gold.",
    image: "/editorial/look-00.jpg",
    light: true,
  },
  {
    slug: "special-order",
    title: "Special Order",
    kicker: "Made for you in Athens",
    line: "Chosen by you, made by hand, delivered in four to eight weeks.",
    image: "/products/silhouette-prive-black/01.jpg",
  },
  {
    slug: "archive",
    title: "Archive",
    kicker: "Last pairs",
    line: "Past seasons, final sizes. Once a pair leaves, it does not return.",
    image: "/editorial/pumps.jpg",
  },
  {
    slug: "all",
    title: "Everything",
    kicker: "The full collection",
    line: "Every pair currently made by the house.",
    image: "/editorial/tall-boots.jpg",
  },
];

export const collectionBySlug = (slug: string) => collections.find((c) => c.slug === slug);

export const inCollection = (slug: string) =>
  slug === "all" ? products : products.filter((p) => p.collections.includes(slug as CollectionSlug));

/** Short status line shown on cards and the product page. */
export function statusOf(p: Product): string | null {
  if (p.soldOut) return "Sold out";
  if (p.availability.kind === "preorder") return "Pre-order";
  if (p.availability.kind === "made") return "Made to order";
  return null;
}

export const primaryCollection = (p: Product) =>
  collectionBySlug(p.collections[0] ?? "all") ?? collections[collections.length - 1];
