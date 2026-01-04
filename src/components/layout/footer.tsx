import Link from 'next/link';
import Image from 'next/image';
import { socialLinks, contactInfo, navLinks } from '@/lib/data';
import * as Icons from 'lucide-react';
import type { LucideProps } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

/* ===================== */
/* Dynamic Lucide Icon   */
/* ===================== */
type IconName = keyof typeof Icons;

const Icon = ({
  name,
  ...props
}: {
  name: IconName;
} & LucideProps) => {
  const LucideIcon = Icons[name] as React.FC<LucideProps>;
  return <LucideIcon {...props} />;
};

/* ===================== */
/* Footer Component      */
/* ===================== */
export function Footer() {
  const bgImage = PlaceHolderImages.find(
    (img) => img.id === 'testimonials-background'
  );

  return (
    <footer className="relative bg-background border-t border-border py-8 md:py-12 overflow-hidden">
      
      {/* Content */}
      <div className="relative container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-12 gap-8 mb-10">
          {/* ===================== */}
          {/* Column 1: Quick Links */}
          {/* ===================== */}
          <div className="col-span-12 md:col-span-4 flex flex-col items-start text-left">
            <h2 className="font-headline text-xl md:text-2xl font-bold mb-3">
              Quick <span className="text-primary">Links</span>
            </h2>

            <nav className="grid grid-cols-1 xl:grid-cols-2 gap-x-8 gap-y-1.5">
              {navLinks.map((link) =>
                link.isDropdown
                  ? link.subLinks?.map((subLink) => (
                      <Link
                        key={subLink.href}
                        href={subLink.href}
                        className="text-sm text-muted-foreground hover:text-foreground hover:underline underline-offset-4 transition-colors whitespace-nowrap py-1"
                      >
                        {subLink.label}
                      </Link>
                    ))
                  : (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-foreground hover:underline underline-offset-4 transition-colors whitespace-nowrap py-1"
                      >
                        {link.label}
                      </Link>
                    )
              )}
            </nav>
          </div>

          {/* ===================== */}
          {/* Column 2: Get in Touch */}
          {/* ===================== */}
          <div className="col-span-12 md:col-span-4 flex flex-col items-start text-left">
            <h2 className="font-headline text-xl md:text-2xl font-bold mb-3">
              Get in <span className="text-primary">Touch</span>
            </h2>

            <div className="space-y-3 mt-2 w-full flex flex-col items-start">
              {contactInfo.map((info) => (
                <div key={info.title} className="flex gap-4 items-start">
                    <Icon
                        name={info.icon as IconName}
                        className="h-5 w-5 text-primary mt-1"
                    />
                    <div>
                        <h3 className="font-semibold text-foreground">{info.title}</h3>
                        <p className="text-muted-foreground text-sm">{info.value}</p>
                    </div>
                </div>
              ))}
            </div>
          </div>

          {/* ===================== */}
          {/* Column 3: Social Links */}
          {/* ===================== */}
          <div className="col-span-12 md:col-span-4 flex flex-col items-start md:items-center text-left md:text-center">
             <Link href="/" className="flex items-center gap-2 mb-4">
                <Image
                  src="/reframed_logo-preview.png"
                  alt="SustainTechCon Logo"
                  width={200}
                  height={60}
                  className="h-12 w-auto object-contain"
                  priority
                />
              </Link>
              <p className="text-sm text-muted-foreground max-w-xs md:mx-auto">
                Join us for the 1st International Conference on Sustainable Technologies and Intelligent Systems.
              </p>

            <div className="flex gap-3 mt-4">
              {socialLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-muted-foreground hover:text-foreground transition-colors p-2 bg-muted/50 rounded-md"
                >
                  <Icon
                    name={link.icon as IconName}
                    className="h-5 w-5"
                  />
                  <span className="sr-only">{link.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* ===================== */}
        {/* Footer Bottom */}
        {/* ===================== */}
        <div className="border-t border-border pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} – SustainTechCon by Researcher Connect
            Innovation & Impact Pvt Ltd
          </p>
        </div>
      </div>
    </footer>
  );
}
