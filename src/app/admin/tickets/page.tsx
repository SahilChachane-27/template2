'use client';

import { useMemo, useEffect } from 'react';
import { useFirestore, useCollection } from '@/firebase';
import { doc, collection, query, orderBy, writeBatch, getDocs } from 'firebase/firestore';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from '@/hooks/use-toast';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { Skeleton } from '@/components/ui/skeleton';
import { tickets as defaultTickets } from '@/lib/data';

const ticketSchema = z.object({
  id: z.string(),
  type: z.string().min(1, "Category is required."),
  earlyBirdINR: z.string().min(1, "Early bird price is required."),
  lateBirdINR: z.string().min(1, "Late bird price is required."),
  order: z.number(),
});

const ticketsFormSchema = z.object({
  tickets: z.array(ticketSchema),
});

type TicketsFormValues = z.infer<typeof ticketsFormSchema>;

export default function TicketManagerPage() {
    const firestore = useFirestore();
    const { toast } = useToast();
    
    const ticketsQuery = useMemo(() => (
        firestore ? query(collection(firestore, 'tickets'), orderBy('order')) : null
    ), [firestore]);
    const { data: ticketsData, loading: ticketsLoading } = useCollection(ticketsQuery);
    
    const form = useForm<TicketsFormValues>({
        resolver: zodResolver(ticketsFormSchema),
        defaultValues: { tickets: [] },
    });
    
    const { fields } = useFieldArray({
        control: form.control,
        name: "tickets",
    });

    useEffect(() => {
        if (ticketsData) {
            form.reset({ tickets: ticketsData });
        }
    }, [ticketsData, form]);

    const onSubmit = (data: TicketsFormValues) => {
        if (!firestore) return;

        toast({
            title: "Saving...",
            description: "Your changes are being saved.",
        });

        const batch = writeBatch(firestore);
        data.tickets.forEach(ticket => {
            const ticketRef = doc(firestore, 'tickets', ticket.id);
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const { id, ...ticketData } = ticket;
            batch.update(ticketRef, ticketData);
        });

        batch.commit()
            .then(() => {
                 toast({
                    title: "Success!",
                    description: "All ticket prices have been updated.",
                });
            })
            .catch((serverError) => {
                const permissionError = new FirestorePermissionError({
                    path: 'tickets collection',
                    operation: 'update',
                });
                errorEmitter.emit('permission-error', permissionError);
                toast({
                    variant: "destructive",
                    title: `Update Failed`,
                    description: "You do not have permission to edit ticket data.",
                });
            });
    };

    const handleInitializeTickets = async () => {
        if (!firestore) return;

        const ticketsCollectionRef = collection(firestore, 'tickets');
        const ticketsSnapshot = await getDocs(ticketsCollectionRef);
        if (!ticketsSnapshot.empty) {
            toast({ title: "Info", description: "Ticket data already initialized." });
            return;
        }

        const batch = writeBatch(firestore);
        defaultTickets.forEach((ticket, index) => {
            const docId = ticket.type.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
            const ticketRef = doc(firestore, 'tickets', docId);
            const newTicket = {
                type: ticket.type,
                earlyBirdINR: ticket.earlyBird.inr,
                lateBirdINR: ticket.lateBird.inr,
                order: index
            };
            batch.set(ticketRef, newTicket);
        });

        try {
            await batch.commit();
            toast({ title: "Success", description: "Ticket data has been initialized." });
        } catch (error) {
            toast({ variant: "destructive", title: "Initialization Failed", description: "Could not create ticket data." });
        }
    };
    
    if (ticketsLoading) {
        return (
            <Card className="shadow-lg border">
                <CardHeader>
                    <CardTitle>Edit Registration Fees</CardTitle>
                    <Skeleton className="h-4 w-3/4" />
                </CardHeader>
                <CardContent className="space-y-4 pt-6">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                </CardContent>
            </Card>
        );
    }
    
    if (!ticketsLoading && (!ticketsData || ticketsData.length === 0)) {
        return (
            <Card className="shadow-lg border">
                <CardHeader>
                    <CardTitle>Registration Fees Not Found</CardTitle>
                    <CardDescription>
                        The registration fee data has not been initialized in the database yet.
                    </CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                    <Button onClick={handleInitializeTickets}>Initialize Ticket Data</Button>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="shadow-lg border">
            <CardHeader>
                <CardTitle>Edit Registration Fees</CardTitle>
                <CardDescription>Update the prices for each ticket category.</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <div className="border rounded-md">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[40%]">Category</TableHead>
                                        <TableHead>Early Bird (INR)</TableHead>
                                        <TableHead>Late Bird (INR)</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {fields.map((item, index) => (
                                        <TableRow key={item.id}>
                                            <TableCell className="font-medium">
                                                {item.type}
                                            </TableCell>
                                            <TableCell>
                                                <FormField
                                                    control={form.control}
                                                    name={`tickets.${index}.earlyBirdINR`}
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormControl>
                                                                <Input {...field} />
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <FormField
                                                    control={form.control}
                                                    name={`tickets.${index}.lateBirdINR`}
                                                    render={({ field }) => (
                                                        <FormItem>
                                                            <FormControl>
                                                                <Input {...field} />
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                        <Button type="submit" disabled={form.formState.isSubmitting}>
                            {form.formState.isSubmitting ? 'Saving Prices...' : 'Save All Prices'}
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}
