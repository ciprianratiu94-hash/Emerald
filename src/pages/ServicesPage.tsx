import { Link } from "react-router-dom";
import {
  Flower2,
  Heart,
  Truck,
  Gift,
  Sparkles,
  Crown,
  Building2,
  PartyPopper,
  ArrowRight,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PHONE } from "@/lib/constants";

const allServices = [
  {
    icon: Flower2,
    title: "Buchete de Flori",
    description:
      "Buchete proaspete, realizate manual din cele mai frumoase flori de sezon. Trandafiri, lalele, bujori, crizanteme — alege din gama noastră sau lasă-ne să creăm ceva special pentru tine.",
    features: [
      "Flori proaspete zilnic",
      "Buchete personalizate",
      "Ambalaj elegant inclus",
      "Prețuri accesibile",
    ],
    photo: "/photos/photo7.jpg",
  },
  {
    icon: Heart,
    title: "Aranjamente de Nuntă",
    description:
      "Transformăm visul nunții tale în realitate cu aranjamente florale spectaculoase. De la buchetul miresei la decorațiunile mesei, ne ocupăm de tot.",
    features: [
      "Consultanță gratuită",
      "Buchet mireasă & domnișoare",
      "Decorațiuni biserică & restaurant",
      "Aranjamente masă",
    ],
    photo: "/photos/photo6.jpg",
  },
  {
    icon: PartyPopper,
    title: "Evenimente & Botezuri",
    description:
      "Aranjamente florale pentru botezuri, aniversări, petreceri și orice eveniment special. Creăm atmosfera perfectă cu flori.",
    features: [
      "Aranjamente tematice",
      "Decoruri personalizate",
      "Livrare și instalare",
      "Prețuri competitive",
    ],
    photo: "/photos/photo5.jpg",
  },
  {
    icon: Building2,
    title: "Evenimente Corporate",
    description:
      "Aranjamente elegante pentru birouri, conferințe și evenimente de firmă. Abonamente lunare disponibile.",
    features: [
      "Abonamente săptămânale/lunare",
      "Aranjamente de birou",
      "Decoruri pentru conferințe",
      "Facturare firmă",
    ],
  },
  {
    icon: Truck,
    title: "Livrare la Domiciliu",
    description:
      "Livrăm buchete și aranjamente în Florești și Cluj-Napoca. Surprinde pe cineva drag cu un buchet livrat direct la ușă.",
    features: [
      "Livrare în Florești",
      "Livrare Cluj-Napoca",
      "Livrare în aceeași zi",
      "Mesaj personalizat inclus",
    ],
  },
  {
    icon: Gift,
    title: "Cadouri & Pachete",
    description:
      "Completează buchetul cu cadouri deosebite: ciocolată, vin, ursuleți de pluș, lumânări parfumate și multe altele.",
    features: [
      "Pachete cadou compuse",
      "Ciocolată belgiană",
      "Vin selectat",
      "Ambalaj premium",
    ],
  },
  {
    icon: Crown,
    title: "Coroane Funerare",
    description:
      "Coroane și aranjamente funerare realizate cu respect și bun gust. Livrare rapidă pentru momente dificile.",
    features: [
      "Coroane din flori naturale",
      "Cruci și jerbe",
      "Livrare urgentă disponibilă",
      "Panglici cu mesaj personalizat",
    ],
  },
  {
    icon: Sparkles,
    title: "Decoruri Sezoniere",
    description:
      "Decorațiuni florale pentru Crăciun, Paște, 8 Martie și alte sărbători. Aducem spiritul sărbătorilor în casa ta.",
    features: [
      "Coroniță de Crăciun",
      "Aranjamente de Paște",
      "Buchete 8 Martie",
      "Decoruri Valentine's Day",
    ],
  },
];

export function ServicesPage() {
  return (
    <div className="flex-1 flex flex-col">
      {/* Hero */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src="/photos/photo2.jpg" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="container text-center max-w-3xl mx-auto">
          <p className="text-sm font-medium text-emerald-400 mb-3 tracking-wide uppercase">
            Servicii
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white">
            Tot ce ai nevoie pentru flori
          </h1>
          <p className="text-white/70 text-lg">
            De la un simplu buchet la decoruri complexe pentru evenimente —
            suntem aici să transformăm fiecare ocazie într-una de neuitat.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {allServices.map((service) => (
              <div
                key={service.title}
                className="group rounded-2xl border bg-card overflow-hidden transition-all hover:shadow-lg hover:border-primary/20"
              >
                {service.photo && (
                  <div className="h-48 overflow-hidden">
                    <img
                      src={service.photo}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="p-6 md:p-8">
                  <div className="inline-flex size-12 items-center justify-center rounded-xl bg-primary/10 mb-5">
                    <service.icon className="size-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-xl mb-3">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm">
                        <div className="size-1.5 rounded-full bg-primary shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-16 md:py-20 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src="/photos/photo1.jpg" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/85" />
        </div>
        <div className="container text-center max-w-2xl mx-auto space-y-6 text-white">
          <h2 className="text-2xl md:text-3xl font-bold">
            Ai nevoie de ceva special?
          </h2>
          <p className="text-white/80">
            Contactează-ne pentru o ofertă personalizată. Suntem bucuroși să te ajutăm!
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-primary hover:bg-white/90"
              asChild
            >
              <a href={`tel:${PHONE.replace(/\s/g, "")}`}>
                <Phone className="size-4" />
                Sună-ne
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 hover:text-white"
              asChild
            >
              <Link to="/contact">
                Trimite un Mesaj
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
