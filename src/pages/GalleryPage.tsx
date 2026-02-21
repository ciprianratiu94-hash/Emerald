import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PHONE } from "@/lib/constants";

const photos = [
  { src: "/photos/photo1.jpg", alt: "Emerald Flowers - Intrare magazin", span: "col-span-2 row-span-2" },
  { src: "/photos/photo2.jpg", alt: "Aranjamente florale colorate", span: "" },
  { src: "/photos/photo3.jpg", alt: "Interior magazin", span: "" },
  { src: "/photos/photo4.jpg", alt: "Buchete și aranjamente", span: "" },
  { src: "/photos/photo5.jpg", alt: "Aranjament de nuntă", span: "" },
  { src: "/photos/photo6.jpg", alt: "Decoruri florale speciale", span: "col-span-2" },
  { src: "/photos/photo7.jpg", alt: "Buchete elegante", span: "" },
  { src: "/photos/photo8.jpg", alt: "Flori proaspete zilnic", span: "" },
];

export function GalleryPage() {
  return (
    <div className="flex-1 flex flex-col">
      {/* Hero */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src="/photos/photo5.jpg" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="container text-center max-w-3xl mx-auto">
          <p className="text-sm font-medium text-emerald-400 mb-3 tracking-wide uppercase">
            Galerie
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white">
            Lucrările Noastre
          </h1>
          <p className="text-white/70 text-lg">
            Descoperă buchete și aranjamente create cu dragoste de echipa Emerald Flowers.
          </p>
        </div>
      </section>

      {/* Photo Grid */}
      <section className="py-12 md:py-20">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 max-w-6xl mx-auto">
            {photos.map((photo, i) => (
              <div
                key={i}
                className={`group overflow-hidden rounded-2xl ${photo.span}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover aspect-square transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </div>

          <div className="text-center mt-12 space-y-3">
            <p className="text-muted-foreground">
              Vrei un aranjament similar? Contactează-ne!
            </p>
            <Button size="lg" asChild>
              <a href={`tel:${PHONE.replace(/\s/g, "")}`}>
                <Phone className="size-4" />
                Sună la {PHONE}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
