"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, ChevronDown, X } from "lucide-react";
import * as Icons from "lucide-react";
import type { LucideProps } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { navLinks, socialLinks } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useUser } from "@/firebase";

/* ================= ICON HELPER ================= */
const Icon = ({
  name,
  ...props
}: {
  name: keyof typeof Icons;
} & LucideProps) => {
  const LucideIcon = Icons[name] as React.FC<LucideProps>;
  return <LucideIcon {...props} />;
};

/* ================= LOGO ================= */
const Logo = () => (
  <Link href="/" className="flex items-center gap-2">
    <Image
      src="/reframed_logo-preview.png"
      alt="SustainTechCon Logo"
      width={200}
      height={60}
      className="h-14 w-auto object-contain"
      priority
    />
  </Link>
);

/* ================= HEADER ================= */
export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isClient, setIsClient] = useState(false)
  const { user } = useUser();

  useEffect(() => {
    setIsClient(true)
  }, [])


  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        isScrolled ? "bg-background/95 backdrop-blur-sm border-b border-border" : "bg-transparent"
    )}>
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Logo />

        {/* ================= DESKTOP NAV ================= */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) =>
            link.isDropdown ? (
              <div key={link.label} className="relative group">
                <button
                  type="button"
                  className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors">
                  {link.label}
                  <ChevronDown className="h-4 w-4" />
                </button>

                <div className="absolute left-0 hidden min-w-[220px] pt-2 group-hover:block">
                  <div className="rounded-md bg-background border border-border shadow-lg py-2">
                    {link.subLinks?.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="block px-4 py-2 text-sm text-foreground hover:bg-muted"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href || '#'}
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        {/* ================= RIGHT SIDE ================= */}
        <div className="hidden md:flex items-center gap-4">
          <Button asChild>
            <Link href="/registration">Get Ticket</Link>
          </Button>
          {!user && (
            <Button asChild variant="outline">
                <Link href="/login">Admin Login</Link>
            </Button>
          )}
        </div>

        {/* ================= MOBILE MENU ================= */}
        <div className="md:hidden">
            {isClient && <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open Menu">
                  <Menu className="h-6 w-6 text-foreground" />
                </Button>
              </SheetTrigger>

              <SheetContent side="right" className="bg-background/95 backdrop-blur-lg">
                <SheetHeader className="flex flex-row justify-between items-center">
                    <Logo />
                    <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(false)}>
                        <X className="h-6 w-6" />
                    </Button>
                </SheetHeader>

                <div className="flex flex-col gap-6 p-6">
                  <nav className="flex flex-col gap-4">
                    {navLinks.map((link) =>
                      link.isDropdown ? (
                        <div key={link.label}>
                          <p className="text-lg font-medium text-foreground">
                            {link.label}
                          </p>
                          <div className="ml-4 mt-2 flex flex-col gap-2">
                            {link.subLinks?.map((sub) => (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="text-muted-foreground hover:text-foreground"
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <Link
                          key={link.href}
                          href={link.href || '#'}
                          onClick={() => setMobileMenuOpen(false)}
                          className="text-lg font-medium text-foreground hover:text-primary"
                        >
                          {link.label}
                        </Link>
                      )
                    )}
                  </nav>
                   <Button asChild>
                      <Link href="/registration" onClick={() => setMobileMenuOpen(false)}>Get Ticket</Link>
                   </Button>

                   {!user && (
                    <Button asChild variant="outline" onClick={() => setMobileMenuOpen(false)}>
                      <Link href="/login">Admin Login</Link>
                   </Button>
                   )}

                  {/* Mobile Social Icons */}
                  <div className="flex gap-4 pt-4 border-t border-border">
                    {socialLinks.map((link) => (
                      <Link
                        key={link.name}
                        href={link.href}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        <Icon name={link.icon as IconName} className="h-5 w-5" />
                      </Link>
                    ))}
                  </div>
                </div>
              </SheetContent>
            </Sheet>}
        </div>
      </div>
    </header>
  );
}
