
import { Header } from "@/components/layout/header";
import { Hero } from "@/components/sections/hero";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { Preamble } from "@/components/sections/preamble";
import { Objectives } from "@/components/sections/objectives";
import { AboutCollege } from "@/components/sections/about-college";
import { Organizers } from "@/components/sections/organizers";
import { RegisterNowCta } from "@/components/sections/register-now-cta";
import { Card } from "@/components/ui/card";
import { contactInfo, heroData } from "@/lib/data";
import { Icon } from "@/components/ui/icon";
import { Countdown } from "@/components/sections/countdown";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <Hero />

        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4 md:px-6">
            <Countdown targetDate={heroData.countdownTarget} />
          </div>
        </section>

        <section className="py-20 md:py-28 container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            <div className="lg:col-span-4">
              <Card className="border shadow-lg">
                <div className="bg-primary text-primary-foreground p-4 rounded-t-lg">
                  <h3 className="font-headline text-xl font-bold text-center">Conference Details</h3>
                </div>
                <div className="p-6 space-y-4">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex gap-4 items-start">
                      <div className="font-semibold text-foreground min-w-[80px]">{info.title}</div>
                      <div className="text-muted-foreground text-sm">{info.value}</div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
            <div className="lg:col-span-8">
              <Preamble />
            </div>
          </div>
        </section>
        <AboutCollege />
        <RegisterNowCta />
        <Objectives />
        <Organizers />
      </main>
      <Footer />
      <Link href="#home" className="fixed bottom-4 right-4 z-50">
        <Button size="icon" className="rounded-full shadow-lg bg-primary hover:bg-primary/90 text-primary-foreground">
          <ArrowUp className="h-6 w-6" />
          <span className="sr-only">Back to Top</span>
        </Button>
      </Link>
    </div>
  );
}
