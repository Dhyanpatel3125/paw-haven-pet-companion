import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, ShieldCheck, Stethoscope, Users } from "lucide-react";
import { Hero } from "@/components/site/hero";
import { SectionHeading } from "@/components/site/page-header";
import { PetGrid } from "@/components/site/pet-adoption";
import { GroomingGrid } from "@/components/site/grooming";
import { ShopGrid } from "@/components/site/shop";
import { Reveal } from "@/components/site/reveal";
import {
  BlogGrid,
  CtaStrip,
  FaqSection,
  GallerySection,
  NewsletterSection,
  StatsSection,
  TestimonialsSection,
} from "@/components/site/sections";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Paw Haven — Pet Adoption, Grooming & Vet Care" },
      {
        name: "description",
        content:
          "Adopt a pet, book grooming or veterinary care, and shop premium pet products at Paw Haven.",
      },
      { property: "og:title", content: "Paw Haven — Pet Adoption, Grooming & Vet Care" },
      {
        property: "og:description",
        content: "Adoption, grooming, veterinary care and premium pet products in one place.",
      },
    ],
  }),
  component: Index,
});

const values = [
  { Icon: Heart, title: "Our Mission", text: "A safe, loving home for every pet we meet." },
  { Icon: Users, title: "Experienced Staff", text: "Certified groomers, trainers and handlers." },
  { Icon: Stethoscope, title: "Trusted Services", text: "Full-service clinic with on-call vets." },
  { Icon: ShieldCheck, title: "Happy Customers", text: "4.9★ from more than 6,000 reviews." },
];

function Index() {
  return (
    <>
      <Hero />

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <SectionHeading
          eyebrow="About us"
          title="Warm, professional care for every kind of companion"
          description="Paw Haven brings adoption, grooming, veterinary medicine and retail under one calm roof — so your pet's whole life is looked after by one team that knows them."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 90}>
              <div className="card-lift group h-full rounded-3xl border border-border bg-card p-7 shadow-soft">
                <span className="grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary transition-all duration-500 group-hover:rotate-6 group-hover:bg-primary group-hover:text-primary-foreground">
                  <v.Icon className="size-6" />
                </span>
                <h3 className="mt-5 text-lg">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-muted/40 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Adoption"
            title="Meet the pets waiting for you"
            description="Every companion below is health-checked, microchipped and ready for a home."
          />
          <div className="mt-12">
            <PetGrid limit={6} />
          </div>
          <div className="mt-12 text-center">
            <Button asChild size="lg" variant="outline">
              <Link to="/adoption">See all pets</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <SectionHeading
          eyebrow="Grooming"
          title="Spa days designed around your pet"
          description="Gentle, unhurried grooming from stylists who work at your pet's pace."
        />
        <div className="mt-12">
          <GroomingGrid limit={6} />
        </div>
      </section>

      <StatsSection />

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <SectionHeading
          eyebrow="Pet shop"
          title="Everyday essentials, carefully chosen"
          description="Vet-approved food, toys and accessories with free delivery over $50."
        />
        <div className="mt-12">
          <ShopGrid limit={4} compact />
        </div>
        <div className="mt-12 text-center">
          <Button asChild size="lg" variant="outline">
            <Link to="/shop">Browse the shop</Link>
          </Button>
        </div>
      </section>

      <section className="bg-muted/40 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="Testimonials" title="Loved by pet parents" />
          <div className="mt-12">
            <TestimonialsSection />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <SectionHeading eyebrow="Gallery" title="Moments from the haven" />
        <div className="mt-12">
          <GallerySection />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <SectionHeading eyebrow="Journal" title="Care advice from our team" />
        <div className="mt-12">
          <BlogGrid />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <SectionHeading eyebrow="FAQ" title="Questions, answered" />
        <div className="mt-12">
          <FaqSection />
        </div>
      </section>

      <NewsletterSection />

      <div className="py-24">
        <CtaStrip />
      </div>
    </>
  );
}
