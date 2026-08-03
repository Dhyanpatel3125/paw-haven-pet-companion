import { useEffect, useState } from "react";

export function PawCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [active, setActive] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setEnabled(true);
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const el = e.target as HTMLElement | null;
      setActive(Boolean(el?.closest("a,button,[role='button'],input,select,textarea")));
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden transition-transform duration-150 ease-out md:block"
      style={{ transform: `translate3d(${pos.x - 14}px, ${pos.y - 14}px, 0)` }}
    >
      <div
        className="grid size-7 place-items-center rounded-full border border-primary/50 bg-primary/10 backdrop-blur-[2px] transition-all duration-200"
        style={{ transform: active ? "scale(1.6)" : "scale(1)" }}
      >
        <svg viewBox="0 0 24 24" className="size-3.5 fill-primary">
          <ellipse cx="7" cy="8" rx="2.1" ry="2.8" />
          <ellipse cx="12" cy="6" rx="2.1" ry="2.9" />
          <ellipse cx="17" cy="8" rx="2.1" ry="2.8" />
          <path d="M12 11c3 0 5.5 2.4 5.5 4.8 0 2-1.7 3.2-3.6 2.6-1.2-.4-2.6-.4-3.8 0-1.9.6-3.6-.6-3.6-2.6C6.5 13.4 9 11 12 11z" />
        </svg>
      </div>
    </div>
  );
}