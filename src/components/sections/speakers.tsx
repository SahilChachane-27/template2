
import Image from 'next/image';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { speakers } from '@/lib/data';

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

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {speakers.map((speaker, index) => (
            <Card key={index} className="group overflow-hidden text-center bg-card shadow-sm hover:shadow-xl transition-all duration-300 border-transparent hover:border-primary/50 border-2">
              <CardContent className="p-0">
                <div className="relative aspect-[4/5]">
                  <Image
                    src={speaker.image.imageUrl}
                    alt={`Portrait of ${speaker.name}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    data-ai-hint={speaker.image.imageHint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent flex items-end justify-center p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-sm text-center text-primary-foreground/90">{speaker.bio}</p>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex flex-col items-center justify-center pt-4 pb-4 bg-muted/30">
                <h3 className="text-xl font-bold font-headline text-foreground">{speaker.name}</h3>
                <p className="text-sm text-primary font-medium">{speaker.title}</p>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
