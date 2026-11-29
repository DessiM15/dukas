import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { bySlug, inCollection, primaryCollection, products } from "@/lib/catalog";
import { ProductView } from "@/components/ProductView";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = bySlug(slug);
  return product ? { title: product.name, description: product.details.slice(0, 3).join(". ") } : {};
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const { slug } = await params;
  const product = bySlug(slug);
  if (!product) notFound();
  const home = primaryCollection(product);
  const related = inCollection(home.slug)
    .filter((p) => p.slug !== product.slug && !p.soldOut)
    .slice(0, 8);

  return <ProductView product={product} collection={home} related={related} />;
}
