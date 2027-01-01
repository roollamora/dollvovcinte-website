import { ShopClient } from "@/components/ShopClient";
import {
  categories,
  colours,
  sizes,
} from "@/lib/products";

export const metadata = {
  title: "Kollektion",
};

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function first(value: string | string[] | undefined): string | null {
  if (Array.isArray(value)) return value[0] ?? null;
  return value ?? null;
}

function pick<T extends string>(
  value: string | null,
  allowed: readonly T[],
  fallback: T,
): T {
  if (value && (allowed as readonly string[]).includes(value)) {
    return value as T;
  }
  return fallback;
}

export default async function ShopPage({ searchParams }: Props) {
  const params = await searchParams;

  return (
    <ShopClient
      initialCategory={pick(first(params.kategorie), categories, "Alle")}
      initialSize={pick(first(params.groesse), sizes, "Alle")}
      initialColour={pick(first(params.farbe), colours, "Alle")}
    />
  );
}
