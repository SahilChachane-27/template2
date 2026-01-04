
import Image from "next/image";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MapPin } from "lucide-react";

export default function VenuePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <main className="flex-grow pt-24 md:pt-32">
        <div className="container mx-auto px-4 md:px-6">

          {/* Page Title */}
          <div className="mb-16 text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold font-headline text-foreground mb-3">
              Conference <span className="text-primary">Venue</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore the location, facilities, and map of where SustainTechCon 2026 will take place.
            </p>
          </div>

          {/* Venue Details */}
          <section className="mb-20 md:mb-28">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <div className="w-full h-80 md:h-96 relative rounded-lg overflow-hidden shadow-xl border-4 border-card">
                  <Image
                    src="/college.JPG"
                    alt="Conference Venue Location"
                    fill
                    className="object-cover"
                    priority
                  />
              </div>
              {/* Content */}
              <div className="space-y-4">
                <h2 className="text-3xl font-bold font-headline text-foreground">
                  Vasantdada Patil Pratishthan’s College of Engineering and Visual Arts
                </h2>
                <div className="flex items-start gap-3 text-muted-foreground">
                    <MapPin className="h-6 w-6 text-primary mt-1 shrink-0" />
                    <p className="text-lg">
                        Vasantdada Patil Education Complex, Eastern Express Hwy, near Everard Nagar, Chunabhatti, Sion, Mumbai, Maharashtra 400022
                    </p>
                </div>
              </div>
            </div>
          </section>

          {/* Google Map */}
          <section className="mb-24">
            <h3 className="text-3xl font-bold text-foreground mb-8 text-center font-headline">
              Location <span className="text-primary">Map</span>
            </h3>
            <div className="w-full h-[400px] md:h-[500px] rounded-xl overflow-hidden border-2 border-border shadow-lg">
              <iframe
                title="Vasantdada Patil Pratishthan Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.302214523575!2d72.87585417524969!3d19.050445682148826!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c8c7fb7cb41d%3A0xd2376785df725550!2sVasantdada%20Patil%20Pratishthan&#39;s%20College%20of%20Engineering%20and%20visual%20arts!5e0!3m2!1sen!2sin!4v1766838713416!5m2!1sen!2sin"
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{ border: 0 }}
                allowFullScreen
              />
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
