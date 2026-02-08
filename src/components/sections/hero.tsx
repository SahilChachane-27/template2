
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";

import { Button } from "../ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero({ date, location }: { date: string, location: string }) {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-2');

  return (
    <section
      id="home"
      className="relative w-full text-foreground pt-20"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-[calc(100vh-80px)] py-12 md:py-20">
          
          {/* Left Content */}
          <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
              <p className="flex items-center justify-center lg:justify-start gap-4 text-sm text-muted-foreground font-medium">
                <span className="flex items-center gap-2"><CalendarDays className="h-4 w-4" />{date}</span>
                <span className="flex items-center gap-2"><MapPin className="h-4 w-4" />{location}</span>
              </p>

              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-foreground">
                SustainTechCon 2026
              </h1>

              <p className="text-lg text-muted-foreground">
                1st International Conference on Sustainable Technologies and Intelligent Systems
              </p>

              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                <Button asChild size="lg">
                  <Link href="/registration">Get Ticket</Link>
                </Button>
              </div>
          </div>

          {/* Right Content - Image and Countdown */}
          <div className="lg:col-span-7 relative">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                width={800}
                height={600}
                priority
                className="rounded-lg shadow-2xl object-cover w-full h-auto"
                data-ai-hint={heroImage.imageHint}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
