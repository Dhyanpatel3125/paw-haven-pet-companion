import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/page-header";
import { AppointmentForm } from "@/components/site/appointment-form";
import { FaqSection } from "@/components/site/sections";

export const Route = createFileRoute("/appointment")({
  head: () => ({
    meta: [
      { title: "Book a Vet Appointment — Paw Haven" },
      {
        name: "description",
        content:
          "Book a veterinary appointment in under a minute. Choose your doctor, date and time — confirmation is instant.",
      },
      { property: "og:title", content: "Book a Vet Appointment — Paw Haven" },
      {
        property: "og:description",
        content: "Pick your vet, date and time. Instant confirmation.",
      },
    ],
  }),
  component: AppointmentPage,
});

function AppointmentPage() {
  return (
    <>
      <PageHeader
        crumb="Vet Appointment"
        eyebrow="Veterinary"
        title="Book a visit in under a minute"
        description="Same-week availability with our senior veterinary team, plus an on-call emergency line from 7am to 11pm."
      />
      <section className="mx-auto max-w-4xl px-4 pb-24 sm:px-6">
        <AppointmentForm />
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <FaqSection />
      </section>
    </>
  );
}