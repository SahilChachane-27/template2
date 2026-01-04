
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {speakers.map((speaker, index) => (
            <Card key={index} className="group text-center bg-card shadow-sm hover:shadow-xl transition-all duration-300 border">
              <CardContent className="p-6 space-y-4">
                <div className="relative w-48 h-48 mx-auto">
                  <Image
                    src={speaker.image.imageUrl}
                    alt={`Portrait of ${speaker.name}`}
                    fill
                    className="object-cover rounded-full"
                    sizes="192px"
                    data-ai-hint={speaker.image.imageHint}
                  />
                </div>
                <div>
                    <h3 className="text-xl font-bold font-headline text-foreground">{speaker.name}</h3>
                    <p className="text-sm text-primary font-medium">{speaker.title}</p>
                </div>
                <p className="text-sm text-muted-foreground text-center">
                    {speaker.bio}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
