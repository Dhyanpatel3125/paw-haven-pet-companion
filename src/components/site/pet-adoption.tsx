import { useState } from "react";
import { toast } from "sonner";
import { Heart, ShieldCheck, Syringe } from "lucide-react";
import { pets, type PetCategory } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";

const filters: Array<PetCategory | "All"> = ["All", "Dogs", "Cats", "Birds", "Rabbits"];

export function PetGrid({ limit }: { limit?: number }) {
  const [active, setActive] = useState<PetCategory | "All">("All");
  const visible = pets
    .filter((p) => active === "All" || p.category === active)
    .slice(0, limit ?? pets.length);

  return (
    <div>
      <Reveal>
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActive(f)}
              className={cn(
                "rounded-full px-5 py-2.5 font-display text-sm font-semibold transition-all duration-300",
                active === f
                  ? "gradient-primary text-primary-foreground shadow-glow"
                  : "border border-border bg-card text-muted-foreground hover:-translate-y-0.5 hover:text-primary",
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((pet, i) => (
          <Reveal key={pet.id} delay={i * 90}>
            <article className="card-lift group h-full overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
              <div className="relative aspect-4/3 overflow-hidden">
                <img
                  src={pet.image}
                  alt={`${pet.name}, a ${pet.breed} available for adoption`}
                  loading="lazy"
                  width={800}
                  height={800}
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute left-4 top-4 rounded-full glass px-3 py-1 text-xs font-semibold">
                  {pet.category.slice(0, -1)}
                </span>
                <button
                  type="button"
                  aria-label={`Save ${pet.name}`}
                  onClick={() => toast.success(`${pet.name} saved to your favourites`)}
                  className="absolute right-4 top-4 grid size-9 place-items-center rounded-full glass text-muted-foreground transition-colors hover:text-destructive"
                >
                  <Heart className="size-4" />
                </button>
              </div>
              <div className="space-y-4 p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="truncate text-xl">{pet.name}</h3>
                  <span className="shrink-0 text-sm text-muted-foreground">{pet.age}</span>
                </div>
                <p className="text-sm text-muted-foreground">{pet.breed}</p>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="rounded-full bg-muted px-3 py-1">{pet.gender}</span>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-3 py-1",
                      pet.vaccinated
                        ? "bg-secondary/15 text-secondary-foreground"
                        : "bg-accent/20 text-accent-foreground",
                    )}
                  >
                    {pet.vaccinated ? (
                      <ShieldCheck className="size-3.5" />
                    ) : (
                      <Syringe className="size-3.5" />
                    )}
                    {pet.vaccinated ? "Vaccinated" : "Vaccination booked"}
                  </span>
                </div>
                <Button
                  variant="hero"
                  className="w-full"
                  onClick={() =>
                    toast.success(`Adoption request sent for ${pet.name}`, {
                      description: "Our team will call you within 24 hours.",
                    })
                  }
                >
                  Adopt {pet.name}
                </Button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}