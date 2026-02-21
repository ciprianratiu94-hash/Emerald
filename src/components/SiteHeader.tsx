import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { APP_NAME, PHONE } from "@/lib/constants";
import { Button } from "./ui/button";

const navLinks = [
  { label: "Acasă", href: "/" },
  { label: "Servicii", href: "/servicii" },
  { label: "Galerie", href: "/galerie" },
  { label: "Despre Noi", href: "/despre" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur-md">
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="container flex items-center justify-between py-1.5 text-xs sm:text-sm">
          <span className="hidden sm:inline">Livrăm flori în Florești și Cluj-Napoca 🚚</span>
          <span className="sm:hidden">Livrare Florești & Cluj 🚚</span>
          <a
            href={`tel:${PHONE.replace(/\s/g, "")}`}
            className="flex items-center gap-1.5 font-medium hover:opacity-80 transition-opacity"
          >
            <Phone className="size-3.5" />
            {PHONE}
          </a>
        </div>
      </div>

      {/* Main nav */}
      <div className="container">
        <div className="flex h-16 items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-3 font-bold text-xl hover:opacity-80 transition-opacity"
          >
            <div className="size-10 rounded-xl bg-primary flex items-center justify-center shadow-sm">
              <span className="text-primary-foreground text-lg">🌿</span>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-primary tracking-tight">{APP_NAME}</span>
              <span className="text-[10px] font-normal text-muted-foreground tracking-widest uppercase">
                Florești, Cluj
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === link.href
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Button size="sm" className="ml-2" asChild>
              <a href={`tel:${PHONE.replace(/\s/g, "")}`}>
                <Phone className="size-3.5" />
                Comandă Acum
              </a>
            </Button>
          </nav>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="md:hidden border-t bg-background">
          <nav className="container py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setMobileOpen(false)}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === link.href
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Button className="mt-2" asChild>
              <a href={`tel:${PHONE.replace(/\s/g, "")}`} onClick={() => setMobileOpen(false)}>
                <Phone className="size-3.5" />
                Comandă Acum
              </a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
