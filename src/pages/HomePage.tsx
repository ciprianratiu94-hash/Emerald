import { Link } from "react-router-dom";
import {
  ArrowRight,
  Flower2,
  Heart,
  Truck,
  Sparkles,
  Star,
  Gift,
  Clock,
  Phone,
  MapPin,
  Quote,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PHONE, RATING, REVIEW_COUNT, GOOGLE_MAPS_URL } from "@/lib/constants";

const services = [
  {
    icon: Flower2,
    title: "Buchete de Flori",
    description:
      "Buchete realizate manual, cu flori proaspete de sezon, perfecte pentru orice ocazie.",
  },
  {
    icon: Heart,
    title: "Aranjamente Florale",
    description:
      "Aranjamente spectaculoase pentru nunți, botezuri, aniversări și evenimente.",
  },
  {
    icon: Truck,
    title: "Livrare Rapidă",
    description:
      "Livrăm în Florești și Cluj-Napoca rapid și cu grijă, direct la ușa ta.",
  },
  {
    icon: Gift,
    title: "Cadouri & Pachete",
    description:
      "Completează buchetul cu ciocolată, ursuleți de pluș sau un mesaj personalizat.",
  },
];

const occasions = [
  { emoji: "💐", label: "Zi de naștere" },
  { emoji: "💍", label: "Nuntă" },
  { emoji: "👶", label: "Botez" },
  { emoji: "🎓", label: "Absolvire" },
  { emoji: "❤️", label: "Valentine's Day" },
  { emoji: "🌷", label: "8 Martie" },
  { emoji: "🎄", label: "Crăciun" },
  { emoji: "💝", label: "Aniversare" },
];

const testimonials = [
  {
    name: "Ramona Șerban",
    text: "Am avut plăcerea de a colabora cu Emerald Flowers care ne-au oferit o gamă largă de servicii în organizarea nunții noastre. De la invitații, meniuri, lista cu locurile oaspeților și nu în ultimul rând decorurile spectaculoase!",
    stars: 5,
  },
  {
    name: "Daniela Teodora",
    text: "Am avut plăcerea de a lucra cu echipa de la Emerald Flowers pentru botezul micuțului nostru. Pe lângă faptul că au creat un aranjament spectaculos de botez, au reușit și pe un buget redus.",
    stars: 5,
  },
  {
    name: "Lorena Bozan",
    text: "Recomand cu încredere această florărie! Florile sunt superbe, aranjamentele sunt mereu elegante, iar personalul este foarte amabil și atent. Se simte că pun pasiune în tot ce fac.",
    stars: 5,
  },
  {
    name: "Paula Taran",
    text: "Recomand cu drag! Am avut întotdeauna buchete superbe, la prețuri foarte bune, și literalmente nu a fost nimeni care a primit florile și nu a întrebat de unde sunt!",
    stars: 5,
  },
  {
    name: "Grama Dorin",
    text: "Foarte mulțumit, au dat dovadă de profesionalism, lucrare de calitate făcută cu mare grijă, foarte atenți la detalii, iar prețurile sunt foarte decente pentru ce oferă!",
    stars: 5,
  },
  {
    name: "Diana Cornea",
    text: "Personalul este foarte amabil și priceput în alegerea florilor potrivite pentru buchet. Buchetul a fost superb!",
    stars: 5,
  },
];

export function HomePage() {
  return (
    <div className="flex-1 flex flex-col">
      {/* ====== HERO WITH REAL PHOTO ====== */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src="/photos/photo1.jpg"
            alt="Emerald Flowers Florești"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
        </div>

        <div className="container py-24 md:py-36 lg:py-44">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs font-medium text-white">
              <Sparkles className="size-3.5" />
              Florărie cu suflet în Florești
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-white">
              Fiecare floare
              <br />
              <span className="text-emerald-400">
                spune o poveste
              </span>
            </h1>

            <p className="text-base md:text-lg text-white/80 max-w-lg leading-relaxed">
              Buchete și aranjamente florale create cu pasiune, din cele mai proaspete
              flori. Livrare în Florești și Cluj-Napoca.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button size="lg" className="text-base h-12 px-8 shadow-lg" asChild>
                <Link to="/servicii">
                  Vezi Serviciile
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base h-12 px-8 border-white/30 text-white bg-white/10 hover:bg-white/20 hover:text-white"
                asChild
              >
                <a href={`tel:${PHONE.replace(/\s/g, "")}`}>
                  <Phone className="size-4" />
                  Sună Acum
                </a>
              </Button>
            </div>

            {/* Rating badge */}
            <div className="flex items-center gap-4 pt-2">
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 backdrop-blur-sm">
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-white font-semibold text-sm">{RATING}</span>
                <span className="text-white/60 text-xs">· {REVIEW_COUNT} recenzii Google</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====== QUICK INFO BAR ====== */}
      <section className="py-4 bg-primary text-primary-foreground">
        <div className="container">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm">
            <div className="flex items-center gap-2">
              <Flower2 className="size-4" />
              <span>Flori proaspete zilnic</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="size-4" />
              <span>Livrare în Florești & Cluj</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="size-4" />
              <span>Luni-Vineri: 08:00-19:00</span>
            </div>
            <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <MapPin className="size-4" />
              <span>Str. Cetății, Florești</span>
            </a>
          </div>
        </div>
      </section>

      {/* ====== OCCASIONS STRIP ====== */}
      <section className="py-8 border-b bg-muted/30">
        <div className="container">
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
            {occasions.map((o) => (
              <div
                key={o.label}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-background border text-sm font-medium hover:border-primary/30 transition-colors"
              >
                <span className="text-base">{o.emoji}</span>
                {o.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== PHOTO GALLERY PREVIEW ====== */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <p className="text-sm font-medium text-primary mb-3 tracking-wide uppercase">
              Florăria Noastră
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Creăm cu pasiune
            </h2>
          </div>

          {/* Photo grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-5xl mx-auto">
            <div className="col-span-2 row-span-2">
              <img src="/photos/photo2.jpg" alt="Aranjament floral Emerald Flowers" className="w-full h-full object-cover rounded-2xl" />
            </div>
            <div>
              <img src="/photos/photo3.jpg" alt="Buchete de flori" className="w-full h-full object-cover rounded-2xl aspect-square" />
            </div>
            <div>
              <img src="/photos/photo5.jpg" alt="Aranjamente florale" className="w-full h-full object-cover rounded-2xl aspect-square" />
            </div>
            <div>
              <img src="/photos/photo6.jpg" alt="Decoruri florale" className="w-full h-full object-cover rounded-2xl aspect-square" />
            </div>
            <div>
              <img src="/photos/photo7.jpg" alt="Buchete elegante" className="w-full h-full object-cover rounded-2xl aspect-square" />
            </div>
          </div>

          <div className="text-center mt-8">
            <Button variant="outline" size="lg" asChild>
              <Link to="/galerie">
                Vezi Galeria Completă
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ====== SERVICES ====== */}
      <section className="py-16 md:py-24 bg-muted/30 border-y">
        <div className="container">
          <div className="text-center mb-14">
            <p className="text-sm font-medium text-primary mb-3 tracking-wide uppercase">
              Ce oferim
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Serviciile Noastre
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg">
              De la buchete simple la aranjamente spectaculoase — avem tot ce ai nevoie
              pentru a face orice moment special.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {services.map((service) => (
              <div
                key={service.title}
                className="group relative overflow-hidden rounded-2xl bg-card border p-6 transition-all hover:shadow-lg hover:border-primary/20"
              >
                <div className="absolute top-0 right-0 -mt-4 -mr-4 size-24 rounded-full bg-primary/5 blur-2xl transition-all group-hover:bg-primary/10" />
                <div className="relative">
                  <div className="inline-flex size-12 items-center justify-center rounded-xl bg-primary/10 mb-5">
                    <service.icon className="size-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button variant="outline" size="lg" asChild>
              <Link to="/servicii">
                Toate Serviciile
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ====== WHY US + REAL PHOTO ====== */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div>
              <p className="text-sm font-medium text-primary mb-3 tracking-wide uppercase">
                De ce Emerald Flowers
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
                Florăria ta de încredere din Florești
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                La Emerald Flowers, fiecare buchet este o operă de artă. Folosim doar flori
                proaspete, selectate cu grijă, și le aranjăm cu dragoste pentru a aduce
                zâmbete pe fețele celor dragi.
              </p>

              <div className="space-y-4">
                {[
                  "Flori proaspete zilnic de la furnizori de încredere",
                  "Aranjamente personalizate pentru orice buget",
                  "Livrare promptă în Florești și Cluj-Napoca",
                  "Consultanță gratuită pentru nunți și evenimente",
                  "Rating 4.9 ⭐ pe Google — 63 de recenzii",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="size-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <div className="size-2 rounded-full bg-primary" />
                    </div>
                    <span className="text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <img
                src="/photos/photo4.jpg"
                alt="Interior Emerald Flowers"
                className="w-full rounded-3xl shadow-xl"
              />
              <div className="absolute -bottom-4 -left-4 bg-background rounded-2xl border shadow-lg p-4">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-0.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        className="size-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <span className="text-sm font-bold">{RATING}</span>
                  <span className="text-xs text-muted-foreground">{REVIEW_COUNT} recenzii</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====== REAL TESTIMONIALS ====== */}
      <section className="py-16 md:py-24 bg-muted/30 border-y">
        <div className="container">
          <div className="text-center mb-14">
            <p className="text-sm font-medium text-primary mb-3 tracking-wide uppercase">
              Recenzii Google
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Ce spun clienții noștri
            </h2>
            <div className="flex items-center justify-center gap-2 mt-4">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="size-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="font-bold">{RATING}</span>
              <span className="text-muted-foreground">din {REVIEW_COUNT} recenzii pe Google</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border bg-card p-6 space-y-4 hover:shadow-md transition-shadow"
              >
                <Quote className="size-8 text-primary/20" />
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t.text}
                </p>
                <div className="flex items-center justify-between pt-2">
                  <p className="text-sm font-semibold">{t.name}</p>
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.stars }).map((_, i) => (
                      <Star
                        key={i}
                        className="size-3.5 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== CTA ====== */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="absolute inset-0 -z-10">
          <img
            src="/photos/photo8.jpg"
            alt="Emerald Flowers"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/85" />
        </div>
        <div className="container text-center max-w-3xl mx-auto space-y-6 text-white">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Comandă buchete de flori proaspete
          </h2>
          <p className="text-white/80 text-lg">
            Sună-ne sau vizitează-ne la Ferma 16, Strada Cetății, Florești.
            Livrăm în Florești și Cluj-Napoca!
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Button
              size="lg"
              variant="secondary"
              className="text-base h-12 px-8 bg-white text-primary hover:bg-white/90"
              asChild
            >
              <a href={`tel:${PHONE.replace(/\s/g, "")}`}>
                <Phone className="size-4" />
                {PHONE}
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-base h-12 px-8 border-white/30 text-white hover:bg-white/10 hover:text-white"
              asChild
            >
              <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer">
                <MapPin className="size-4" />
                Deschide pe Hartă
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
