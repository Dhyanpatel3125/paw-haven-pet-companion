import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Eye, Heart, Search, ShoppingCart, Star } from "lucide-react";
import { products, type Product } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";

const categories = ["All", "Food", "Toys", "Accessories", "Care"] as const;

export function ShopGrid({ limit, compact = false }: { limit?: number; compact?: boolean }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [maxPrice, setMaxPrice] = useState(120);
  const [wishlist, setWishlist] = useState<string[]>([]);

  const visible = useMemo(() => {
    const list = products.filter(
      (p) =>
        (category === "All" || p.category === category) &&
        p.price <= maxPrice &&
        p.name.toLowerCase().includes(query.toLowerCase()),
    );
    return limit ? list.slice(0, limit) : list;
  }, [query, category, maxPrice, limit]);

  const toggleWish = (p: Product) => {
    setWishlist((prev) =>
      prev.includes(p.id) ? prev.filter((id) => id !== p.id) : [...prev, p.id],
    );
  };

  return (
    <div>
      {!compact && (
        <Reveal>
          <div className="mb-10 grid gap-5 rounded-3xl border border-border bg-card p-6 shadow-soft lg:grid-cols-[minmax(0,1fr)_auto]">
            <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products…"
                  aria-label="Search products"
                  className="h-11 rounded-full pl-11"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCategory(c)}
                    className={cn(
                      "rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300",
                      category === c
                        ? "gradient-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:text-primary",
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div className="min-w-56 space-y-2">
              <p className="text-xs font-medium text-muted-foreground">
                Max price · ${maxPrice}
              </p>
              <Slider
                value={[maxPrice]}
                min={10}
                max={120}
                step={5}
                onValueChange={(v) => setMaxPrice(v[0] ?? 120)}
                aria-label="Maximum price"
              />
            </div>
          </div>
        </Reveal>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((p, i) => (
          <Reveal key={p.id} delay={i * 60}>
            <article className="card-lift group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
              <div className="relative grid aspect-square place-items-center bg-linear-to-br from-muted to-primary/5 text-6xl">
                <span className="transition-transform duration-500 group-hover:scale-125">
                  {p.emoji}
                </span>
                {p.discount ? (
                  <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
                    -{p.discount}%
                  </span>
                ) : null}
                <button
                  type="button"
                  aria-label={`Wishlist ${p.name}`}
                  onClick={() => toggleWish(p)}
                  className={cn(
                    "absolute right-4 top-4 grid size-9 place-items-center rounded-full glass transition-colors",
                    wishlist.includes(p.id) ? "text-destructive" : "text-muted-foreground",
                  )}
                >
                  <Heart
                    className={cn("size-4", wishlist.includes(p.id) && "fill-current")}
                  />
                </button>
                <button
                  type="button"
                  onClick={() => toast(`${p.name}`, { description: `$${p.price} · ${p.category}` })}
                  className="absolute inset-x-4 bottom-4 inline-flex translate-y-4 items-center justify-center gap-2 rounded-full glass py-2 text-xs font-semibold opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                >
                  <Eye className="size-3.5" /> Quick view
                </button>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Star className="size-3.5 fill-accent text-accent" />
                  {p.rating.toFixed(1)}
                  <span className="ml-auto rounded-full bg-muted px-2 py-0.5">{p.category}</span>
                </div>
                <h3 className="text-base leading-snug">{p.name}</h3>
                <div className="mt-auto flex items-center gap-2">
                  <span className="font-display text-lg font-bold">${p.price}</span>
                  {p.oldPrice ? (
                    <span className="text-sm text-muted-foreground line-through">
                      ${p.oldPrice}
                    </span>
                  ) : null}
                </div>
                <Button
                  size="sm"
                  className="w-full"
                  onClick={() => toast.success(`${p.name} added to cart`)}
                >
                  <ShoppingCart className="size-4" /> Add to cart
                </Button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {visible.length === 0 && (
        <p className="py-16 text-center text-muted-foreground">
          No products match those filters yet.
        </p>
      )}
    </div>
  );
}