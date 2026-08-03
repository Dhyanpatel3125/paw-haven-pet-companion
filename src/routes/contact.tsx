import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FaqSection } from "@/components/site/sections";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Paw Haven — Visit, Call or Message Us" },
      {
        name: "description",
        content:
          "Reach the Paw Haven team: 48 Willow Lane, +1 (555) 902-4410, hello@pawhaven.com. Open Mon–Sat 8:00–20:00.",
      },
      { property: "og:title", content: "Contact Paw Haven" },
      {
        property: "og:description",
        content: "Visit, call or message our team — we reply within one business day.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sending, setSending] = useState(false);

  return (
    <>
      <PageHeader
        crumb="Contact"
        eyebrow="Contact"
        title="We'd love to hear from you"
        description="Questions about adoption, grooming or an upcoming visit? Send a message and we'll reply within one business day."
      />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 pb-24 sm:px-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <Reveal>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSending(true);
              setTimeout(() => {
                setSending(false);
                toast.success("Message sent", { description: "We'll be in touch shortly." });
              }, 900);
            }}
            className="grid gap-5 rounded-4xl border border-border bg-card p-8 shadow-soft sm:grid-cols-2 sm:p-10"
          >
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" required placeholder="Jamie Rivera" className="h-11 rounded-2xl" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cemail">Email</Label>
              <Input
                id="cemail"
                type="email"
                required
                placeholder="you@email.com"
                className="h-11 rounded-2xl"
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                required
                rows={6}
                placeholder="How can we help?"
                className="rounded-2xl"
              />
            </div>
            <Button
              type="submit"
              variant="hero"
              size="lg"
              disabled={sending}
              className="sm:col-span-2"
            >
              <Send className={sending ? "animate-pulse" : "transition-transform"} />
              {sending ? "Sending…" : "Send message"}
            </Button>
          </form>
        </Reveal>

        <Reveal delay={120}>
          <div className="grid h-full gap-5">
            <ul className="grid gap-4 rounded-4xl border border-border bg-card p-8 text-sm shadow-soft">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                48 Willow Lane, Riverside District
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-primary" />
                +1 (555) 902-4410
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-primary" />
                hello@pawhaven.com
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-primary" />
                Mon–Sat 8:00–20:00 · Sun 10:00–16:00
              </li>
            </ul>
            <iframe
              title="Paw Haven location map"
              loading="lazy"
              className="min-h-72 w-full flex-1 rounded-4xl border border-border shadow-soft"
              src="https://www.google.com/maps?q=riverside+park&output=embed"
            />
          </div>
        </Reveal>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <FaqSection />
      </section>
    </>
  );
}