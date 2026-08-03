import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/page-header";
import { GroomingGrid } from "@/components/site/grooming";
import { CtaStrip, TestimonialsSection } from "@/components/site/sections";

export const Route = createFileRoute("/grooming")({
  head: () => ({
    meta: [
      { title: "Grooming & Spa Services — Paw Haven" },
      {
        name: "description",
        content:
          "Bath and spa, styling, nail trimming, ear and teeth cleaning, plus full grooming packages by certified stylists.",
      },
      { property: "og:title", content: "Grooming & Spa Services — Paw Haven" },
      {
        property: "og:description",
        content: "Premium grooming packages for dogs and cats, from $19.",
      },
    ],
  }),
  component: GroomingPage,
});

function GroomingPage() {
  return (
    <>
      <PageHeader
        crumb="Grooming"
        eyebrow="Grooming"
        title="A spa day, at your pet's pace"
        description="Low-stress handling, hypoallergenic products and stylists who take the time to get it right."
      />
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <GroomingGrid />
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <TestimonialsSection />
      </section>
      <div className="pb-24">
        <CtaStrip />
      </div>
    </>
  );
}