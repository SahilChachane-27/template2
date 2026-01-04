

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
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { Check } from 'lucide-react';

export function Tickets() {
    const [dialogOpen, setDialogOpen] = useState(false);
    const [selectedTicket, setSelectedTicket] = useState('');

    const handleGetTicket = (ticketType: string) => {
        setSelectedTicket(ticketType);
        setDialogOpen(true);
    };
    
    return (
        <section id="tickets" className="py-20 md:py-28 bg-muted/30">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16 max-w-4xl mx-auto">
                    <h2 className="font-headline text-4xl md:text-5xl font-bold">
                        <span className="text-primary">Registration</span> Details
                    </h2>
                    <p className="text-lg text-muted-foreground mt-3">
                        At least one author must register for each accepted paper to ensure inclusion in the conference proceedings. Registration fee is non-refundable. For detailed guidelines, please <Link href="/registration-guidelines" className='underline text-primary hover:text-primary/80'>click here</Link>.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start max-w-7xl mx-auto">
                    {tickets.map((ticket) => (
                        <Card 
                            key={ticket.type} 
                            className={cn(
                                "flex flex-col h-full shadow-md hover:shadow-xl transition-shadow duration-300",
                                ticket.featured && "border-primary border-2 shadow-primary/20"
                            )}
                        >
                            <CardHeader className="text-center">
                                <CardTitle className="font-headline text-2xl text-primary">{ticket.type}</CardTitle>
                            </CardHeader>
                            <CardContent className="flex-grow space-y-6 text-center">
                                <div className='space-y-2'>
                                    <p className='font-semibold text-muted-foreground'>Early Bird</p>
                                    <div className='flex justify-center gap-4'>
                                        <p className="text-3xl font-bold">{ticket.earlyBird.usd}</p>
                                        <p className="text-3xl font-bold">{ticket.earlyBird.inr}</p>
                                    </div>
                                </div>
                                <div className='space-y-2'>
                                    <p className='font-semibold text-muted-foreground'>Late Bird</p>
                                    <div className='flex justify-center gap-4'>
                                        <p className="text-3xl font-bold">{ticket.lateBird.usd}</p>
                                        <p className="text-3xl font-bold">{ticket.lateBird.inr}</p>
                                    </div>
                                </div>
                                <ul className="space-y-3 text-sm text-muted-foreground pt-4 border-t text-left">
                                    {ticket.features.slice(0, 5).map((feature, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <Check className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                            <CardFooter>
                                <Button 
                                    className="w-full" 
                                    onClick={() => handleGetTicket(ticket.type)}
                                    variant={ticket.featured ? 'default' : 'outline'}
                                >
                                    Register Now
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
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
