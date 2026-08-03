import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { PawPrint, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { Button } from "@/components/ui/button";

export function Hero() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setOffset({
        x: (e.clientX / window.innerWidth - 0.5) * 24,
        y: (e.clientY / window.innerHeight - 0.5) * 24,
      });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <img
        src={heroImg}
        alt="A golden retriever and a tabby cat playing in a sunlit modern pet park"
        width={1920}
        height={1280}
        className="absolute inset-0 size-full scale-110 object-cover"
        style={{ transform: `scale(1.12) translate3d(${offset.x}px, ${offset.y}px, 0)` }}
      />
      <div className="absolute inset-0 bg-linear-to-r from-background via-background/85 to-background/20" />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 top-24 size-96 rounded-full bg-primary/25 blur-3xl animate-blob"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-10 right-10 size-80 rounded-full bg-secondary/25 blur-3xl animate-blob"
        style={{ animationDelay: "4s" }}
      />
      {[
        { top: "18%", left: "58%", delay: "0s", size: "size-8" },
        { top: "62%", left: "72%", delay: "2s", size: "size-6" },
        { top: "38%", left: "88%", delay: "1s", size: "size-10" },
      ].map((p) => (
        <PawPrint
          key={p.left}
          aria-hidden
          className={`pointer-events-none absolute hidden text-primary/40 animate-float-slow lg:block ${p.size}`}
          style={{ top: p.top, left: p.left, animationDelay: p.delay }}
        />
      ))}

      <div className="relative mx-auto w-full max-w-7xl px-4 pt-28 sm:px-6">
        <div className="max-w-2xl">
          <p className="inline-flex animate-in fade-in items-center gap-2 rounded-full glass px-4 py-2 text-xs font-semibold">
            <Sparkles className="size-3.5 text-accent" />
            Trusted by 12,000+ pet families
          </p>
          <h1 className="mt-6 text-4xl leading-[1.05] sm:text-6xl lg:text-7xl">
            Every Pet Deserves <span className="gradient-text">Love, Care</span> &amp; a Happy
            Home.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Adoption, grooming, veterinary care, and premium pet products—all in one place.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg" variant="hero">
              <Link to="/adoption">Adopt a Pet</Link>
            </Button>
            <Button asChild size="lg" variant="glass">
              <Link to="/appointment">Book Appointment</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}