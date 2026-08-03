import { toast } from "sonner";
import { Clock } from "lucide-react";
import { groomingServices } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Reveal } from "./reveal";

export function GroomingGrid({ limit }: { limit?: number }) {
  const items = groomingServices.slice(0, limit ?? groomingServices.length);
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((service, i) => (
        <Reveal key={service.name} delay={i * 80}>
          <article className="card-lift group flex h-full flex-col gap-4 rounded-3xl border border-border bg-card p-7 shadow-soft">
            <span className="grid size-16 place-items-center rounded-2xl bg-linear-to-br from-primary/15 to-secondary/20 text-3xl transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
              {service.emoji}
            </span>
            <h3 className="text-xl">{service.name}</h3>
            <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{service.desc}</p>
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl font-bold gradient-text">
                ${service.price}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock className="size-3.5" />
                {service.duration}
              </span>
            </div>
            <Button
              variant="outline"
              className="w-full"
              onClick={() =>
                toast.success(`${service.name} requested`, {
                  description: "Pick a slot on the appointment page to confirm.",
                })
              }
            >
              Book Now
            </Button>
          </article>
        </Reveal>
      ))}
    </div>
  );
}