import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/page-header";
import { BlogGrid, NewsletterSection } from "@/components/site/sections";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Pet Care Blog — Nutrition, Training & Health | Paw Haven" },
      {
        name: "description",
        content:
          "Practical pet care advice from our vets and groomers: nutrition, training, health and grooming guides.",
      },
      { property: "og:title", content: "Pet Care Blog — Paw Haven" },
      {
        property: "og:description",
        content: "Vet-written guides on nutrition, training, health and grooming.",
      },
    ],
  }),
  component: BlogPage,
});

const categories = ["Pet Care", "Nutrition", "Training", "Health", "Grooming"];

function BlogPage() {
  return (
    <>
      <PageHeader
        crumb="Blog"
        eyebrow="Journal"
        title="Care advice worth reading twice"
        description="Written by the vets, groomers and trainers who work with your pets every day."
      />
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <div className="mb-10 flex flex-wrap gap-2">
          {categories.map((c) => (
            <span
              key={c}
              className="rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-muted-foreground"
            >
              {c}
            </span>
          ))}
        </div>
        <BlogGrid />
      </section>
      <div className="pb-24">
        <NewsletterSection />
      </div>
    </>
  );
}