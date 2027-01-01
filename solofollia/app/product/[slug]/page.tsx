import { notFound } from "next/navigation";
import { ProductView } from "@/components/ProductView";
import { getProduct, products } from "@/lib/products";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) {
    return { title: "Stück nicht gefunden" };
  }
  return {
    title: product.name,
    description: `${product.name}. ${product.fibre}. ${product.description}`,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) {
    notFound();
  }
  return <ProductView product={product} />;
}
