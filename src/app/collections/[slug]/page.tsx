import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { CATALOG_PRODUCTS } from "@/data/catalog";
import { ProductMonographClient } from "@/components/ProductMonographClient";
import { ProductCard } from "@/components/ProductCard";
import { PageTransition } from "@/components/MotionPrimitives";

export async function generateStaticParams() {
  return CATALOG_PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = CATALOG_PRODUCTS.find((p) => p.slug === slug);
  if (!product) {
    return { title: "Piece Not Found — Cathy’s Crafts Davao" };
  }
  return {
    title: `${product.name} — Cathy’s Crafts Davao`,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = CATALOG_PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const related = CATALOG_PRODUCTS.filter((p) => p.slug !== product.slug).slice(
    0,
    3
  );

  return (
    <PageTransition className="pt-20 bg-[#F7F4EE] text-[#1E1D1A]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 py-12 lg:py-20">
        {/* Breadcrumb */}
        <div className="pb-8 border-b border-[#1E1D1A]/12 flex items-center justify-between">
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#6F6A61] hover:text-[#A67C4E] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.25} />
            Back to Collections
          </Link>
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#A67C4E]">
            {product.primaryCategory}
          </span>
        </div>

        {/* 2-Column Monograph */}
        <ProductMonographClient product={product} />

        {/* Related Commissions */}
        <section className="mt-24 pt-16 border-t border-[#1E1D1A]/12">
          <div className="flex items-end justify-between pb-10">
            <div className="space-y-2">
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#A67C4E]">
                COMPANION SILHOUETTES
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-[-0.02em]">
                Related Commissions.
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}

