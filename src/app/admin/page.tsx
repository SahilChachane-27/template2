'use client';

import { useMemo } from 'react';
import { useFirestore, useDoc } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from '@/hooks/use-toast';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { Skeleton } from '@/components/ui/skeleton';

// Schema from backend.json
const conferenceConfigSchema = z.object({
    intro: z.string().min(1, "Introduction is required."),
    conferenceDate: z.string().min(1, "Conference date is required."),
    registrationDeadline: z.string().min(1, "Registration deadline is required."),
});

type ConferenceConfigFormValues = z.infer<typeof conferenceConfigSchema>;

const defaultConfig = {
    id: 'main',
    intro: 'Please update the conference introduction here.',
    conferenceDate: 'e.g., 6–7 March 2026',
    registrationDeadline: 'e.g., 20 Feb 2026',
};

function ConferenceConfigForm({ initialData, loading }: { initialData: ConferenceConfigFormValues & { id: string }, loading: boolean }) {
    const firestore = useFirestore();
    const { toast } = useToast();
    const form = useForm<ConferenceConfigFormValues>({
        resolver: zodResolver(conferenceConfigSchema),
        values: initialData,
    });

    const onSubmit = (data: ConferenceConfigFormValues) => {
        if (!firestore) return;
        const configRef = doc(firestore, 'SustainTechCon', 'main');
        
        setDoc(configRef, data, { merge: true })
            .then(() => {
                toast({
                    title: "Success",
                    description: "Conference configuration updated successfully.",
                });
            })
            .catch((serverError) => {
                const permissionError = new FirestorePermissionError({
                    path: configRef.path,
                    operation: 'update',
                    requestResourceData: data,
                });
                errorEmitter.emit('permission-error', permissionError);
                toast({
                    variant: "destructive",
                    title: "Update Failed",
                    description: "You do not have permission to edit this data.",
                });
            });
    };

    if (loading) {
         return (
             <Card className="shadow-lg border">
                 <CardHeader>
                    <Skeleton className="h-8 w-1/2" />
                    <Skeleton className="h-4 w-3/4" />
                 </CardHeader>
                 <CardContent className="space-y-6 pt-6">
                     <Skeleton className="h-24 w-full" />
                     <Skeleton className="h-10 w-full" />
                     <Skeleton className="h-10 w-full" />
                     <Skeleton className="h-10 w-32 mt-4" />
                 </CardContent>
             </Card>
         );
    }

    return (
        <Card className="shadow-lg border">
            <CardHeader>
                <CardTitle>Edit Conference Details</CardTitle>
                <CardDescription>Changes saved here will be reflected on the live website.</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FormField
                            control={form.control}
                            name="intro"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Introduction</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="Conference introduction..." {...field} rows={4} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="conferenceDate"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Conference Date</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., '6–7 March 2026'" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="registrationDeadline"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Registration Deadline</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., '20 Feb 2026'" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit" disabled={form.formState.isSubmitting}>
                            {form.formState.isSubmitting ? 'Saving...' : 'Save Changes'}
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}

export default function AdminSettingsPage() {
  const firestore = useFirestore();
  
  const configRef = useMemo(() => (
    firestore ? doc(firestore, 'SustainTechCon', 'main') : null
  ), [firestore]);
  const { data: config, loading: configLoading } = useDoc(configRef);

  const dataForForm = config || defaultConfig;

  return (
    <ConferenceConfigForm initialData={dataForForm} loading={configLoading} />
  );
}
