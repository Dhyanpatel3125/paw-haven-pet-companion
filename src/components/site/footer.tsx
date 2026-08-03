import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, MapPin, PawPrint, Phone, Twitter, Youtube } from "lucide-react";

const socials = [
  { Icon: Instagram, label: "Instagram" },
  { Icon: Facebook, label: "Facebook" },
  { Icon: Twitter, label: "Twitter" },
  { Icon: Youtube, label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-4 lg:py-20">
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid size-10 place-items-center rounded-2xl gradient-primary text-primary-foreground">
              <PawPrint className="size-5" />
            </span>
            <span className="font-display text-lg font-bold">Paw Haven</span>
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Adoption, grooming, veterinary care and premium products — one warm, trusted home for
            every pet.
          </p>
          <div className="flex gap-2">
            {socials.map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="grid size-10 place-items-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:text-primary"
              >
                <Icon className="size-[18px]" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            {[
              { to: "/about", label: "About Us" },
              { to: "/adoption", label: "Pet Adoption" },
              { to: "/blog", label: "Blog" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition-colors hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider">Services</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            {[
              { to: "/grooming", label: "Grooming & Spa" },
              { to: "/appointment", label: "Vet Appointments" },
              { to: "/shop", label: "Pet Shop" },
              { to: "/adoption", label: "Rehoming" },
            ].map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="transition-colors hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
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
            <li className="text-xs">Mon–Sat 8:00–20:00 · Sun 10:00–16:00</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© {new Date().getFullYear()} Paw Haven. All rights reserved.</p>
          <p>Made with care for pets and the people who love them.</p>
        </div>
      </div>
    </footer>
  );
}