import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/page-header";
import { PetGrid } from "@/components/site/pet-adoption";
import { FaqSection, NewsletterSection } from "@/components/site/sections";

export const Route = createFileRoute("/adoption")({
  head: () => ({
    meta: [
      { title: "Adopt a Pet — Paw Haven" },
      {
        name: "description",
        content:
          "Browse dogs, cats, birds and rabbits ready for adoption. Health-checked, microchipped and waiting for a home.",
      },
      { property: "og:title", content: "Adopt a Pet — Paw Haven" },
      {
        property: "og:description",
        content: "Dogs, cats, birds and rabbits ready for adoption at Paw Haven.",
      },
    ],
  }),
  component: AdoptionPage,
});

function AdoptionPage() {
  return (
    <>
      <PageHeader
        crumb="Adoption"
        eyebrow="Adoption"
        title="Find the companion who fits your life"
        description="Filter by species, meet them in person, and take home a pet that has already been health-checked, vaccinated and microchipped."
      />
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <PetGrid />
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <FaqSection />
      </section>
      <div className="pb-24">
        <NewsletterSection />
      </div>
    </>
  );
}