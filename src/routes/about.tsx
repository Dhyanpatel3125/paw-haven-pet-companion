import { createFileRoute } from "@tanstack/react-router";
import { Heart, ShieldCheck, Stethoscope, Users } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import {
  CtaStrip,
  GallerySection,
  StatsSection,
  TestimonialsSection,
} from "@/components/site/sections";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Paw Haven — Our Mission & Team" },
      {
        name: "description",
        content:
          "Meet the team behind Paw Haven: certified groomers, senior vets and adoption specialists caring for 12,000+ pets.",
      },
      { property: "og:title", content: "About Paw Haven — Our Mission & Team" },
      {
        property: "og:description",
        content: "Certified groomers, senior vets and adoption specialists under one roof.",
      },
    ],
  }),
  component: AboutPage,
});

const values = [
  {
    Icon: Heart,
    title: "Our Mission",
    text: "To make quality pet care calm, transparent and accessible — from the first meeting to a lifetime of check-ups.",
  },
  {
    Icon: Users,
    title: "Experienced Staff",
    text: "48 certified groomers, trainers and handlers, each with a minimum of five years working with animals.",
  },
  {
    Icon: Stethoscope,
    title: "Trusted Services",
    text: "A full in-house clinic, diagnostics lab and on-call emergency line partnered with a 24-hour hospital.",
  },
  {
    Icon: ShieldCheck,
    title: "Happy Customers",
    text: "A 4.9★ average across more than 6,000 verified reviews, and a 96% adoption retention rate.",
  },
];

function AboutPage() {
  return (
    <>
      <PageHeader
        crumb="About"
        eyebrow="About us"
        title="Fifteen years of putting pets first"
        description="Paw Haven started as a two-room rescue in 2011. Today it's a full care campus — but the promise hasn't changed: every animal is treated like family."
      />
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 90}>
              <div className="card-lift group h-full rounded-3xl border border-border bg-card p-8 shadow-soft">
                <span className="grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary transition-all duration-500 group-hover:rotate-6 group-hover:bg-primary group-hover:text-primary-foreground">
                  <v.Icon className="size-6" />
                </span>
                <h2 className="mt-5 text-xl">{v.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <StatsSection />
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <GallerySection />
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