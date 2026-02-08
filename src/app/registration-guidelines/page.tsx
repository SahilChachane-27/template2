'use client';

import { useMemo } from 'react';
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { useDoc, useFirestore } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { Check } from "lucide-react";

export default function RegistrationGuidelinesPage() {
  const firestore = useFirestore();
  const conferenceDocRef = useMemo(() => (
    firestore ? doc(firestore, 'SustainTechCon', 'main') : null
  ), [firestore]);
  const { data: conferenceData, loading } = useDoc(conferenceDocRef);
  const tickets = useMemo(() => conferenceData?.tickets?.sort((a: any, b: any) => a.order - b.order), [conferenceData]);
  
  const entitlements = [
    'Access to all conference sessions',
    'Conference kit and materials',
    'Certificate of presentation / participation',
    'Lunch and refreshments',
    'Publication processing (as applicable)',
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow pt-24 md:pt-28">
        <div className="container mx-auto px-4 md:px-6 py-12">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold font-headline mb-8 text-primary">Registration Guidelines</h1>
            <div className="prose lg:prose-xl max-w-none text-muted-foreground space-y-8">
                <p>
                    To ensure a smooth registration process for SustainTechCon 2026, please review the following guidelines carefully. At least one author of each accepted paper must register for the conference for the paper to be included in the proceedings.
                </p>

                <div>
                    <h2 className="text-2xl font-headline font-bold text-foreground mb-4">Fee Structure</h2>
                    <p>The registration fees for different categories are as follows:</p>
                    {loading ? (
                       <div className="mt-4 space-y-4">
                         <Skeleton className="h-6 w-3/4" />
                         <Skeleton className="h-6 w-full" />
                         <Skeleton className="h-6 w-2/3" />
                       </div>
                    ) : (
                        <ul className="list-disc pl-5 space-y-2 mt-4">
                            {tickets?.map((ticket: any) => (
                                <li key={ticket.id}>
                                    <span className="font-semibold">{ticket.type}:</span> {`${ticket.earlyBirdINR} (Early) / ${ticket.lateBirdINR} (Late)`}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <div>
                    <h2 className="text-2xl font-headline font-bold text-foreground mb-4">Entitlements for Registered Authors/Attendees</h2>
                     <ul className="space-y-3">
                        {entitlements.map((feature, i) => (
                            <li key={i} className="flex items-start gap-3">
                                <Check className="h-5 w-5 text-green-500 mt-1 shrink-0" />
                                <span>{feature}</span>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-2 text-sm">
                        Note: Attendees not presenting a paper will receive a certificate of participation instead of presentation.
                    </p>
                </div>
                
                <div>
                    <h2 className="text-2xl font-headline font-bold text-foreground mb-4">Important Notes</h2>
                     <ul className="list-disc pl-5 space-y-2">
                        <li>The registration fee is non-refundable under any circumstances.</li>
                        <li>The fee covers one paper presentation. Additional papers by the same author may require a separate registration.</li>
                        <li>Please ensure you complete your registration and payment before the final camera-ready submission deadline to avoid any issues.</li>
                    </ul>
                </div>

                 <div>
                    <h2 className="text-2xl font-headline font-bold text-foreground mb-4">How to Register</h2>
                     <p>
                        The registration process is simulated for this demonstration website. On a live conference site, you would typically follow a link to a payment portal and fill out a registration form.
                    </p>
                </div>

            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
