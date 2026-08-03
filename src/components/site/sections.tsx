import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { ArrowRight, Quote, Star, X } from "lucide-react";
import { blogPosts, faqs, galleryImages, stats, testimonials } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Counter, Reveal } from "./reveal";

export function StatsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6">
      <div className="grid gap-8 rounded-4xl gradient-primary p-10 text-primary-foreground shadow-lift sm:grid-cols-2 lg:grid-cols-4 lg:p-14">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 90} className="text-center">
            <p className="font-display text-4xl font-bold sm:text-5xl">
              <Counter value={s.value} suffix={s.suffix} decimals={s.decimals ?? 0} />
            </p>
            <p className="mt-2 text-sm opacity-85">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="mx-auto max-w-4xl">
      <div className="overflow-hidden rounded-4xl border border-border bg-card p-8 shadow-soft sm:p-12">
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {testimonials.map((t) => (
            <figure key={t.name} className="w-full shrink-0 px-1 text-center">
              <Quote className="mx-auto size-8 text-primary/40" />
              <blockquote className="mt-6 font-display text-lg leading-relaxed sm:text-2xl">
                “{t.quote}”
              </blockquote>
              <div className="mt-6 flex items-center justify-center gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="size-4 fill-accent text-accent" />
                ))}
              </div>
              <figcaption className="mt-4 flex items-center justify-center gap-3">
                <span className="grid size-11 place-items-center rounded-full gradient-primary font-display text-sm font-bold text-primary-foreground">
                  {t.name.charAt(0)}
                </span>
                <span className="text-left">
                  <span className="block text-sm font-semibold">{t.name}</span>
                  <span className="block text-xs text-muted-foreground">{t.pet}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-8 flex justify-center gap-2">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              type="button"
              aria-label={`Show review ${i + 1}`}
              onClick={() => setIndex(i)}
              className={
                i === index
                  ? "h-2 w-8 rounded-full bg-primary transition-all"
                  : "size-2 rounded-full bg-border transition-all"
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function BlogGrid() {
  return (
    <div className="grid gap-8 lg:grid-cols-3">
      {blogPosts.map((post, i) => (
        <Reveal key={post.slug} delay={i * 100}>
          <article className="card-lift group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
            <div className="aspect-16/10 overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                loading="lazy"
                width={1200}
                height={800}
                className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <div className="flex flex-1 flex-col gap-3 p-6">
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="rounded-full bg-primary/10 px-3 py-1 font-semibold text-primary">
                  {post.category}
                </span>
                {post.date}
              </div>
              <h3 className="text-lg leading-snug">{post.title}</h3>
              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                {post.excerpt}
              </p>
              <Button variant="ghost" size="sm" className="w-fit px-0 hover:bg-transparent">
                Read more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export function GallerySection() {
  const [active, setActive] = useState<string | null>(null);
  return (
    <>
      <div className="grid auto-rows-[200px] grid-cols-2 gap-4 md:grid-cols-4">
        {galleryImages.map((img, i) => (
          <Reveal key={img.alt} delay={i * 60} className={img.span}>
            <button
              type="button"
              onClick={() => setActive(img.src)}
              className="group relative size-full overflow-hidden rounded-3xl border border-border shadow-soft"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <span className="absolute inset-0 grid place-items-center bg-primary/60 text-sm font-semibold text-primary-foreground opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                View
              </span>
            </button>
          </Reveal>
        ))}
      </div>
      {active ? (
        <div
          className="fixed inset-0 z-[80] grid place-items-center bg-foreground/70 p-6 backdrop-blur-sm"
          onClick={() => setActive(null)}
          role="presentation"
        >
          <img
            src={active}
            alt="Gallery preview"
            className="max-h-[80vh] w-auto rounded-3xl shadow-lift"
          />
          <button
            type="button"
            aria-label="Close preview"
            className="absolute right-6 top-6 grid size-11 place-items-center rounded-full glass"
          >
            <X className="size-5" />
          </button>
        </div>
      ) : null}
    </>
  );
}

export function FaqSection() {
  return (
    <div className="mx-auto max-w-3xl">
      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((faq, i) => (
          <Reveal key={faq.q} delay={i * 70}>
            <AccordionItem
              value={faq.q}
              className="rounded-3xl border border-border bg-card px-6 shadow-soft"
            >
              <AccordionTrigger className="text-left font-display text-base hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          </Reveal>
        ))}
      </Accordion>
    </div>
  );
}

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6">
      <Reveal>
        <div className="relative overflow-hidden rounded-4xl gradient-primary p-10 text-primary-foreground shadow-lift sm:p-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 size-72 rounded-full bg-white/15 blur-3xl animate-blob"
          />
          <div className="relative mx-auto max-w-2xl text-center">
            <h2 className="text-3xl sm:text-4xl">Tips, offers and adoptable pets — monthly.</h2>
            <p className="mt-3 opacity-85">
              Join 20,000 pet parents. No spam, just genuinely useful care advice.
            </p>
            <form
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
              onSubmit={(e) => {
                e.preventDefault();
                toast.success("You're subscribed!", { description: `Welcome aboard, ${email}` });
                setEmail("");
              }}
            >
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                aria-label="Email address"
                className="h-12 rounded-full border-white/30 bg-white/15 px-5 text-primary-foreground placeholder:text-primary-foreground/60"
              />
              <Button type="submit" size="lg" variant="glass" className="shrink-0">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function CtaStrip() {
  return (
    <Reveal>
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 text-center sm:px-6">
        <h2 className="text-3xl sm:text-4xl">Ready to meet your new best friend?</h2>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" variant="hero">
            <Link to="/adoption">Adopt a Pet</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/appointment">Book Appointment</Link>
          </Button>
        </div>
      </div>
    </Reveal>
  );
}