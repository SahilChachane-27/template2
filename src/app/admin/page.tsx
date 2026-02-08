'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useFirestore, useDoc, useAuth } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { signOut } from 'firebase/auth';

import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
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
    registrationFees: z.string().min(1, "Registration fees information is required."),
});

type ConferenceConfigFormValues = z.infer<typeof conferenceConfigSchema>;

const defaultConfig = {
    id: 'main',
    intro: 'Please update the conference introduction here.',
    conferenceDate: 'e.g., 6–7 March 2026',
    registrationDeadline: 'e.g., 20 Feb 2026',
    registrationFees: 'e.g., $100 for students',
};


function ConferenceConfigForm({ initialData }: { initialData: ConferenceConfigFormValues & { id: string } }) {
    const firestore = useFirestore();
    const { toast } = useToast();
    const form = useForm<ConferenceConfigFormValues>({
        resolver: zodResolver(conferenceConfigSchema),
        defaultValues: initialData,
    });

    useEffect(() => {
        form.reset(initialData);
    }, [initialData, form]);

    const onSubmit = (data: ConferenceConfigFormValues) => {
        if (!firestore) return;
        const configRef = doc(firestore, 'config', 'main');
        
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

    return (
        <Card className="shadow-lg border">
            <CardHeader>
                <CardTitle>Edit Conference Details</CardTitle>
                <CardDescription>Changes saved here will be reflected on the live website.</CardDescription>
            </CardHeader>
            <CardContent>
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
                        <FormField
                            control={form.control}
                            name="registrationFees"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Registration Fees</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Information about fees" {...field} />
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


export default function AdminPage() {
  const { user, loading: userLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();
  const firestore = useFirestore();
  
  const configRef = firestore ? doc(firestore, 'config', 'main') : null;
  const { data: config, loading: configLoading } = useDoc(configRef);

  useEffect(() => {
    if (!userLoading && !user) {
      router.push('/login');
    }
  }, [user, userLoading, router]);

  const handleLogout = async () => {
    if (auth) {
        await signOut(auth);
        router.push('/login');
    }
  };

  const isLoading = userLoading || configLoading;

  if (isLoading || !user) {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow pt-24 md:pt-32">
                <div className="container mx-auto px-4 md:px-6 py-12">
                    <div className="flex justify-between items-center mb-8">
                        <h1 className="text-4xl font-bold font-headline">Admin Dashboard</h1>
                    </div>
                    <Card>
                        <CardHeader>
                            <Skeleton className="h-8 w-1/2" />
                            <Skeleton className="h-4 w-3/4" />
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <Skeleton className="h-10 w-full" />
                            <Skeleton className="h-10 w-full" />
                            <Skeleton className="h-10 w-full" />
                            <Skeleton className="h-10 w-full" />
                            <Skeleton className="h-10 w-32" />
                        </CardContent>
                    </Card>
                </div>
            </main>
            <Footer />
        </div>
    );
  }

  const dataForForm = config || defaultConfig;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow pt-24 md:pt-32">
        <div className="container mx-auto px-4 md:px-6 py-12">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-4xl font-bold font-headline">Admin Dashboard</h1>
                    <p className="text-muted-foreground">Welcome, {user.email}.</p>
                </div>
                <Button onClick={handleLogout} variant="outline">Logout</Button>
            </div>
            
            <ConferenceConfigForm initialData={dataForForm} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
