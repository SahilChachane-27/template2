import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

export function RegisterNowCta() {
  return (
    <section className="bg-muted py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className='relative h-64 md:h-96 rounded-lg overflow-hidden'>
                <Image 
                    src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjb25mZXJlbmNlJTIwYXVkaWVuY2V8ZW58MHx8fHwxNzY2ODc0MTg0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Conference Audience"
                    fill
                    className="object-cover"
                    data-ai-hint="conference audience"
                />
            </div>
          <div className="bg-card p-8 md:p-12 rounded-lg shadow-lg">
            <h2 className="font-headline text-3xl font-bold">
              Join Us & Register Now
            </h2>
            <p className="mt-2 text-muted-foreground max-w-2xl">
              We ask all the attendees and practitioners to this fascinating area of study and work to join us on our journey to a new world where the theory and practice join.
            </p>
            <Button 
              asChild 
              size="lg" 
              className='mt-6'
            >
              <Link href="/registration">
                Registration
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
