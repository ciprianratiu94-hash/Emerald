import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { PHONE, EMAIL, ADDRESS, GOOGLE_MAPS_URL, GOOGLE_MAPS_EMBED } from "@/lib/constants";
import { toast } from "sonner";

const contactInfo = [
  {
    icon: Phone,
    label: "Telefon",
    value: PHONE,
    href: `tel:${PHONE.replace(/\s/g, "")}`,
    description: "Sună-ne pentru comenzi rapide",
  },
  {
    icon: Mail,
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    description: "Scrie-ne pentru oferte personalizate",
  },
  {
    icon: MapPin,
    label: "Adresă",
    value: ADDRESS,
    href: GOOGLE_MAPS_URL,
    description: "Vizitează-ne în magazin",
  },
  {
    icon: Clock,
    label: "Program",
    value: "Luni-Vin: 08-19 | Sâm: 09-17",
    description: "Te așteptăm cu drag!",
  },
];

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Mesajul a fost trimis! Te vom contacta în curând.", {
      description: "Mulțumim pentru interesul acordat.",
    });
    setFormData({ name: "", phone: "", email: "", message: "" });
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* Hero */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src="/photos/photo4.jpg" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="container text-center max-w-3xl mx-auto">
          <p className="text-sm font-medium text-emerald-400 mb-3 tracking-wide uppercase">
            Contact
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white">
            Hai să vorbim despre flori
          </h1>
          <p className="text-white/70 text-lg">
            Suntem aici să te ajutăm. Contactează-ne prin orice canal preferi.
          </p>
        </div>
      </section>

      {/* Contact grid */}
      <section className="py-16 md:py-24">
        <div className="container max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Contact info */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="text-xl font-bold mb-6">Informații de Contact</h2>
              {contactInfo.map((info) => (
                <div key={info.label} className="rounded-xl border bg-card p-4 hover:shadow-sm transition-shadow">
                  <div className="flex items-start gap-3">
                    <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <info.icon className="size-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
                        {info.label}
                      </p>
                      {info.href ? (
                        <a
                          href={info.href}
                          target={info.href.startsWith("http") ? "_blank" : undefined}
                          rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="font-medium text-sm hover:text-primary transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="font-medium text-sm">{info.value}</p>
                      )}
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {info.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {/* WhatsApp */}
              <a
                href={`https://wa.me/40792772257`}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl border bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800 p-4 hover:shadow-sm transition-shadow"
              >
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0">
                    <MessageCircle className="size-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">WhatsApp</p>
                    <p className="text-xs text-muted-foreground">
                      Scrie-ne oricând pe WhatsApp
                    </p>
                  </div>
                </div>
              </a>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="rounded-2xl border bg-card p-6 md:p-8">
                <h2 className="text-xl font-bold mb-2">Trimite-ne un mesaj</h2>
                <p className="text-sm text-muted-foreground mb-6">
                  Completează formularul și te vom contacta în cel mai scurt timp.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nume *</Label>
                      <Input
                        id="name"
                        placeholder="Numele tău"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Telefon *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="07XX XXX XXX"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="email@exemplu.ro"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Mesaj *</Label>
                    <Textarea
                      id="message"
                      placeholder="Descrie ce ai dori să comanzi sau întrebarea ta..."
                      rows={5}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      required
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full sm:w-auto">
                    <Send className="size-4" />
                    Trimite Mesajul
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Embed */}
      <section className="border-t">
        <iframe
          src={GOOGLE_MAPS_EMBED}
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Emerald Flowers pe Google Maps"
          className="w-full"
        />
      </section>
    </div>
  );
}
