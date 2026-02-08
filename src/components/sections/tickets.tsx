'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { useDoc, useFirestore } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Card, CardContent } from '../ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Skeleton } from '@/components/ui/skeleton';

export function Tickets() {
    const firestore = useFirestore();
    const conferenceDocRef = useMemo(() => (
        firestore ? doc(firestore, 'SustainTechCon', 'main') : null
    ), [firestore]);
    const { data: conferenceData, loading } = useDoc(conferenceDocRef);
    const tickets = useMemo(() => conferenceData?.tickets?.sort((a: any, b: any) => a.order - b.order), [conferenceData]);
    
    const renderLoading = () => (
      <Card className="max-w-5xl mx-auto shadow-lg border-t-4 border-primary overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="w-[40%] pl-6 py-4 font-bold text-foreground text-base">Category</TableHead>
                <TableHead className="text-center font-bold text-foreground text-base">Early Bird</TableHead>
                <TableHead className="text-center font-bold text-foreground text-base">Late Bird</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[...Array(5)].map((_, i) => (
                <TableRow key={i}>
                  <TableCell><Skeleton className="h-5 w-3/4" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-1/2 mx-auto" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-1/2 mx-auto" /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    );

    const renderEmpty = () => (
      <Card className="max-w-5xl mx-auto shadow-lg border-t-4 border-primary overflow-hidden">
        <CardContent className="p-10">
          <p className="text-muted-foreground text-center">Registration details will be available soon.</p>
        </CardContent>
      </Card>
    );

    return (
        <section id="tickets" className="py-20 md:py-28 bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16 max-w-4xl mx-auto">
                    <h2 className="font-headline text-4xl md:text-5xl font-bold">
                        <span className="text-primary">Registration</span> Details
                    </h2>
                    <p className="text-lg text-muted-foreground mt-3">
                        At least one author must register for each accepted paper to ensure inclusion in the conference proceedings. Registration fee is non-refundable. For detailed guidelines, please <Link href="/registration-guidelines" className='underline text-primary hover:text-primary/80'>click here</Link>.
                    </p>
                </div>

                {loading ? renderLoading() : (
                    (!tickets || tickets.length === 0) ? renderEmpty() : (
                        <Card className="max-w-5xl mx-auto shadow-lg border-t-4 border-primary overflow-hidden">
                            <CardContent className="p-0">
                                <Table>
                                    <TableHeader>
                                        <TableRow className="bg-muted/50">
                                            <TableHead className="w-[40%] pl-6 py-4 font-bold text-foreground text-base">Category</TableHead>
                                            <TableHead className="text-center font-bold text-foreground text-base">Early Bird</TableHead>
                                            <TableHead className="text-center font-bold text-foreground text-base">Late Bird</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {tickets.map((ticket: any, index: number) => (
                                            <TableRow key={ticket.id} className={index === tickets.length - 1 ? "border-b-0" : ""}>
                                                <TableCell className="font-semibold text-foreground pl-6 py-4">{ticket.type}</TableCell>
                                                <TableCell className="text-center">
                                                    <p className="font-bold text-lg">{ticket.earlyBirdINR}</p>
                                                </TableCell>
                                                <TableCell className="text-center">
                                                    <p className="font-bold text-lg">{ticket.lateBirdINR}</p>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    )
                )}
            </div>
        </section>
    );
}
