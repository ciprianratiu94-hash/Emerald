import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { APP_NAME, PHONE, EMAIL, ADDRESS, GOOGLE_MAPS_URL } from "@/lib/constants";

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-lg">🌿</span>
              </div>
              <span className="font-bold text-xl">{APP_NAME}</span>
            </div>
            <p className="text-sm text-background/60 leading-relaxed">
              Aducem frumusețea naturii mai aproape de tine. Buchete și aranjamente
              florale create cu pasiune pentru fiecare ocazie specială.
            </p>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Navigare</h3>
            <div className="flex flex-col gap-2">
              {[
                { label: "Acasă", href: "/" },
                { label: "Servicii", href: "/servicii" },
                { label: "Galerie", href: "/galerie" },
                { label: "Despre Noi", href: "/despre" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-sm text-background/60 hover:text-background transition-colors w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Contact</h3>
            <div className="space-y-3">
              <a
                href={`tel:${PHONE.replace(/\s/g, "")}`}
                className="flex items-center gap-2.5 text-sm text-background/60 hover:text-background transition-colors"
              >
                <Phone className="size-4 shrink-0" />
                {PHONE}
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-2.5 text-sm text-background/60 hover:text-background transition-colors"
              >
                <Mail className="size-4 shrink-0" />
                {EMAIL}
              </a>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-sm text-background/60 hover:text-background transition-colors"
              >
                <MapPin className="size-4 shrink-0 mt-0.5" />
                {ADDRESS}
              </a>
            </div>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Program</h3>
            <div className="space-y-2 text-sm text-background/60">
              <div className="flex items-start gap-2.5">
                <Clock className="size-4 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p>Luni - Vineri: 08:00 - 19:00</p>
                  <p>Sâmbătă: 09:00 - 17:00</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-background/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-background/40">
          <p>© {new Date().getFullYear()} {APP_NAME}. Toate drepturile rezervate.</p>
          <p>Florești, Cluj 🌸</p>
        </div>
      </div>
    </footer>
  );
}
