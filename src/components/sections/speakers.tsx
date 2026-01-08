
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { speakers } from '@/lib/data';
import { cn } from '@/lib/utils';

export function Speakers() {
  return (
    <section id="speakers" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="font-headline text-4xl md:text-5xl font-bold">
            <span className="text-primary">Keynote</span> Speakers
          </h2>
          <p className="text-lg text-muted-foreground mt-3 max-w-3xl mx-auto">
            Invited talks by eminent academicians, industry experts, and technology leaders.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {speakers.map((speaker, index) => (
            <Card 
              key={index} 
              className="group text-center bg-card shadow-sm hover:shadow-xl transition-all duration-300 border overflow-hidden pt-8"
            >
              <div className="relative w-40 h-40 mx-auto rounded-full overflow-hidden border-4 border-primary/20">
                <Image
                  src={speaker.image.imageUrl}
                  alt={`Portrait of ${speaker.name}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  data-ai-hint={speaker.image.imageHint}
                />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-0 left-0 p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-sm text-white opacity-90">{speaker.bio}</p>
                  </div>
              </div>
              <CardContent className="p-6 space-y-1">
                <h3 className="text-lg font-bold font-headline text-foreground">{speaker.name}</h3>
                <p className="text-sm text-primary font-medium">{speaker.title}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
