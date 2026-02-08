'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { useAuth, useUser } from '@/firebase';

import { Button } from '@/components/ui/button';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset } from '@/components/ui/sidebar';
import { Settings, Ticket } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading: userLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();
  const pathname = usePathname();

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

  if (userLoading || !user) {
    return (
        <div className="flex flex-col min-h-screen bg-gray-100">
            <header className="flex h-16 items-center justify-between border-b bg-background px-4 md:px-6">
                 <Skeleton className="h-8 w-48" />
                 <Skeleton className="h-8 w-24" />
            </header>
            <div className="flex flex-1">
                <div className="hidden md:block w-64 border-r bg-muted/40 p-4">
                    <div className="space-y-4">
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                </div>
                <div className="flex-1 p-6 lg:p-8">
                     <Skeleton className="h-96 w-full" />
                </div>
            </div>
        </div>
    );
  }

  return (
      <SidebarProvider>
        <Sidebar>
            <SidebarHeader>
                <h2 className="text-xl font-bold font-headline p-2">Admin Panel</h2>
            </SidebarHeader>
            <SidebarContent>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild isActive={pathname === '/admin'} tooltip={{children: 'Conference Settings'}}>
                            <Link href="/admin">
                                <Settings />
                                <span>Conference Settings</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild isActive={pathname === '/admin/tickets'} tooltip={{children: 'Registration Fees'}}>
                            <Link href="/admin/tickets">
                                <Ticket />
                                <span>Registration Fees</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarContent>
        </Sidebar>
        <SidebarInset>
            <header className="flex h-16 items-center justify-between border-b px-6 sticky top-0 bg-background/80 backdrop-blur-sm z-10">
                 <div className="flex items-center gap-4">
                    <h1 className="text-xl font-semibold font-headline">
                        {pathname === '/admin' ? 'Conference Settings' : 'Registration Fees'}
                    </h1>
                 </div>
                 <div className="flex items-center gap-4">
                    <p className="text-sm text-muted-foreground hidden sm:block">{user.email}</p>
                    <Button onClick={handleLogout} variant="outline" size="sm">Logout</Button>
                </div>
            </header>
            <main className="p-4 sm:p-6 lg:p-8">
                {children}
            </main>
        </SidebarInset>
      </SidebarProvider>
  );
}
