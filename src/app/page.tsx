'use client';

import { useMemo } from 'react';
import { useFirestore, useDoc } from '@/firebase';
import { doc } from 'firebase/firestore';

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
import { heroData, preamble } from "@/lib/data";
import { Countdown } from "@/components/sections/countdown";
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {
  const firestore = useFirestore();
  const configRef = useMemo(() => (
    firestore ? doc(firestore, 'config', 'main') : null
  ), [firestore]);
  const { data: config, loading } = useDoc(configRef);

  const introContent = config?.intro || preamble.content;
  const conferenceDate = config?.conferenceDate || heroData.date;
  
  const conferenceDetails = [
    { title: 'Conference Date', value: config?.conferenceDate },
    { title: 'Registration Deadline', value: config?.registrationDeadline },
    { title: 'Registration Fees', value: config?.registrationFees },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <Hero date={conferenceDate} location={heroData.location} />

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
                  {loading ? (
                    <div className="space-y-4">
                      <Skeleton className="h-5 w-3/4" />
                      <Skeleton className="h-5 w-full" />
                      <Skeleton className="h-5 w-2/3" />
                    </div>
                  ) : (
                    conferenceDetails.map((info, index) => (
                      info.value && (
                        <div key={index} className="flex gap-4 items-start">
                          <div className="font-semibold text-foreground min-w-[120px] shrink-0">{info.title}</div>
                          <div className="text-muted-foreground text-sm">{info.value}</div>
                        </div>
                      )
                    ))
                  )}
                </div>
              </Card>
            </div>
            <div className="lg:col-span-8">
              {loading ? (
                <div className="space-y-4">
                  <h2 className="font-headline text-3xl md:text-4xl font-bold">
                    <Skeleton className="h-10 w-1/2" />
                  </h2>
                  <Skeleton className="h-24 w-full" />
                  <Skeleton className="h-10 w-32" />
                </div>
              ) : (
                <Preamble content={introContent} />
              )}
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
