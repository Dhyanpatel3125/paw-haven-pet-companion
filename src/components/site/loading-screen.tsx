import { useEffect, useState } from "react";
import { PawPrint } from "lucide-react";
import { cn } from "@/lib/utils";

export function LoadingScreen() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDone(true), 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      aria-hidden
      className={cn(
        "fixed inset-0 z-[100] grid place-items-center bg-background transition-opacity duration-700",
        done && "pointer-events-none opacity-0",
      )}
    >
      <div className="flex flex-col items-center gap-5">
        <div className="flex items-end gap-2">
          {[0, 1, 2].map((i) => (
            <PawPrint
              key={i}
              className="size-8 text-primary animate-paw-bounce"
              style={{ animationDelay: `${i * 160}ms` }}
            />
          ))}
        </div>
        <p className="font-display text-sm tracking-[0.35em] text-muted-foreground">PAW HAVEN</p>
      </div>
    </div>
  );
}