import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/page-header";
import { ShopGrid } from "@/components/site/shop";
import { NewsletterSection } from "@/components/site/sections";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Pet Shop — Food, Toys & Accessories | Paw Haven" },
      {
        name: "description",
        content:
          "Shop vet-approved pet food, toys, collars, beds, bowls and grooming care. Free delivery over $50.",
      },
      { property: "og:title", content: "Pet Shop — Paw Haven" },
      {
        property: "og:description",
        content: "Vet-approved food, toys and accessories with free delivery over $50.",
      },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  return (
    <>
      <PageHeader
        crumb="Shop"
        eyebrow="Pet shop"
        title="Everything they need, nothing they don't"
        description="A tightly curated shelf of food, toys and accessories our own vets and groomers use every day."
      />
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <ShopGrid />
      </section>
      <div className="pb-24">
        <NewsletterSection />
      </div>
    </>
  );
}