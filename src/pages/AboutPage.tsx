import { Heart, Leaf, Award, Users, MapPin, Clock } from "lucide-react";
import { RATING, REVIEW_COUNT } from "@/lib/constants";

const stats = [
  { value: RATING, label: "Rating Google", icon: "⭐" },
  { value: REVIEW_COUNT + "+", label: "Recenzii", icon: "💬" },
  { value: "100%", label: "Flori proaspete", icon: "🌸" },
  { value: "❤️", label: "Pasiune", icon: "" },
];

const values = [
  {
    icon: Heart,
    title: "Pasiune",
    description:
      "Fiecare buchet este creat cu dragoste. Iubim ceea ce facem și se vede în fiecare detaliu al aranjamentelor noastre.",
  },
  {
    icon: Leaf,
    title: "Prospețime",
    description:
      "Lucrăm doar cu flori proaspete, selectate zilnic de la cei mai buni furnizori din România și Olanda.",
  },
  {
    icon: Award,
    title: "Calitate",
    description:
      "Nu facem compromisuri. Fiecare aranjament reflectă standardele noastre înalte — confirmate de rating-ul de 4.9 pe Google.",
  },
  {
    icon: Users,
    title: "Comunitate",
    description:
      "Suntem mândri că suntem parte din comunitatea din Florești. Clienții noștri sunt familia noastră extinsă.",
  },
];

export function AboutPage() {
  return (
    <div className="flex-1 flex flex-col">
      {/* Hero with real photo */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src="/photos/photo3.jpg" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="container text-center max-w-3xl mx-auto">
          <p className="text-sm font-medium text-emerald-400 mb-3 tracking-wide uppercase">
            Despre Noi
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white">
            Povestea Emerald Flowers
          </h1>
          <p className="text-white/70 text-lg">
            Din inima Florestiului, cu flori pentru toată lumea.
          </p>
        </div>
      </section>

      {/* Story + photo */}
      <section className="py-16 md:py-24">
        <div className="container max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                Cu drag din Florești
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Emerald Flowers s-a născut din pasiunea pentru frumusețea florilor
                  și dorința de a aduce culoare în viața comunității din Florești, Cluj.
                </p>
                <p>
                  Am început cu un vis simplu: să oferim cele mai proaspete și frumoase
                  aranjamente florale, create cu suflet și atenție la detalii. Astăzi,
                  suntem mândri că am devenit alegerea de încredere pentru familii, cupluri
                  și companii din Florești și Cluj-Napoca.
                </p>
                <p>
                  Echipa noastră de floriști cu experiență transformă fiecare comandă
                  într-o mică operă de artă, fie că este vorba de un simplu buchet de
                  mulțumire sau de decorurile grandioase ale unei nunți.
                </p>
              </div>
            </div>

            <div className="relative">
              <img
                src="/photos/photo1.jpg"
                alt="Emerald Flowers magazin"
                className="w-full rounded-3xl shadow-xl"
              />
              <div className="absolute -bottom-3 -right-3 bg-background rounded-2xl border shadow-lg p-3 flex items-center gap-2">
                <MapPin className="size-4 text-primary" />
                <span className="text-sm font-medium">Florești, Cluj</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y bg-muted/30">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24">
        <div className="container max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-3">
              Valorile Noastre
            </h2>
            <p className="text-muted-foreground text-lg">
              Principiile care ne ghidează în tot ceea ce facem.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border bg-card p-6 space-y-3 hover:shadow-md transition-shadow"
              >
                <div className="inline-flex size-11 items-center justify-center rounded-xl bg-primary/10">
                  <value.icon className="size-5 text-primary" />
                </div>
                <h3 className="font-bold text-lg">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hours */}
      <section className="relative py-16 md:py-20 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src="/photos/photo8.jpg" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/85" />
        </div>
        <div className="container text-center max-w-2xl mx-auto space-y-6 text-white">
          <Clock className="size-10 mx-auto opacity-80" />
          <h2 className="text-2xl md:text-3xl font-bold">Program de funcționare</h2>
          <div className="space-y-2 text-white/80 text-lg">
            <p>Luni - Vineri: 08:00 - 19:00</p>
            <p>Sâmbătă: 09:00 - 17:00</p>
          </div>
          <p className="text-white/50 text-sm">
            Ferma 16, Strada Cetății, 407280 Florești
          </p>
        </div>
      </section>
    </div>
  );
}
