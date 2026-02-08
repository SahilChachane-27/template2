

"use client";

import { useState } from 'react';
import Link from 'next/link';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
  } from "@/components/ui/alert-dialog"
import { tickets } from '@/lib/data';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

export function Tickets() {
    const [dialogOpen, setDialogOpen] = useState(false);
    const [selectedTicket, setSelectedTicket] = useState('');

    const handleGetTicket = (ticketType: string) => {
        setSelectedTicket(ticketType);
        setDialogOpen(true);
    };
    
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

                <Card className="max-w-5xl mx-auto shadow-lg border-t-4 border-primary overflow-hidden">
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted/50">
                          <TableHead className="w-[40%] pl-6 py-4 font-bold text-foreground text-base">Category</TableHead>
                          <TableHead className="text-center font-bold text-foreground text-base">Early Bird</TableHead>
                          <TableHead className="text-center font-bold text-foreground text-base">Late Bird</TableHead>
                          <TableHead className="text-right pr-6"></TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {tickets.map((ticket, index) => (
                          <TableRow key={ticket.type} className={index === tickets.length - 1 ? "border-b-0" : ""}>
                            <TableCell className="font-semibold text-foreground pl-6 py-4">{ticket.type}</TableCell>
                            <TableCell className="text-center">
                              <p className="font-bold text-lg">{ticket.earlyBird.inr}</p>
                              <p className="text-sm text-muted-foreground">{ticket.earlyBird.usd}</p>
                            </TableCell>
                            <TableCell className="text-center">
                              <p className="font-bold text-lg">{ticket.lateBird.inr}</p>
                              <p className="text-sm text-muted-foreground">{ticket.lateBird.usd}</p>
                            </TableCell>
                            <TableCell className="text-right pr-6">
                              <Button onClick={() => handleGetTicket(ticket.type)} size="sm">Get Ticket</Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
            </div>

            <AlertDialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                    <AlertDialogTitle className="text-primary font-headline">Registration Confirmation</AlertDialogTitle>
                    <AlertDialogDescription>
                        You have selected the <span className='font-semibold text-foreground'>{selectedTicket}</span> package. This is a demonstration and no actual registration has been made.
                    </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                    <AlertDialogAction onClick={() => setDialogOpen(false)}>OK</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </section>
    );
}
