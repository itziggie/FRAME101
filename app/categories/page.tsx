import Image from "next/image";
import Link from "next/link";
import { PublicShell } from "@/components/marketing/public-shell";
import { Container } from "@/components/ui/container";
import { getCategories } from "@/lib/db/queries";

export const metadata = {
  title: "Categories",
  description: "Browse Frame by wedding, portrait, fashion, corporate, product, video, real estate, and more.",
};

export default function CategoriesPage() {
  const categories = getCategories();
  return (
    <PublicShell>
      <Container className="py-16">
        <h1 className="font-display text-4xl text-navy md:text-5xl">Categories</h1>
        <p className="mt-4 max-w-xl text-slate">Every listing is a kind of moment. Start with the one you are actually planning.</p>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link key={category.id} href={`/categories/${category.slug}`} className="group relative aspect-[16/10] overflow-hidden">
              <Image src={category.heroImageUrl} alt={category.name} fill className="object-cover transition-transform duration-200 group-hover:scale-[1.03]" />
              <div className="absolute inset-0 bg-midnight/40" />
              <p className="absolute bottom-5 left-5 font-display text-2xl text-white">{category.name}</p>
            </Link>
          ))}
        </div>
      </Container>
    </PublicShell>
  );
}
