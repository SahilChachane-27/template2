
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { committeeData } from "@/lib/data";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const SectionTitle = ({ title, subtitle }: { title: string, subtitle: string }) => (
    <div className="text-center mb-16">
      <h2 className="font-headline text-4xl md:text-5xl font-bold">
        <span className="text-primary">{title}</span> {subtitle}
      </h2>
      <p className="text-lg text-muted-foreground mt-3 max-w-3xl mx-auto">
        Meet the dedicated team behind SustainTechCon 2026.
      </p>
    </div>
);

const LeadershipCard = ({ name, role }: { name:string, role: string }) => {
    const bgImage = PlaceHolderImages.find(img => img.id === 'stats-background');
    return (
        <Card className="relative text-center shadow-lg bg-card border overflow-hidden group h-full flex flex-col justify-center min-h-[180px]">
            {bgImage && (
                <Image 
                    src={bgImage.imageUrl}
                    alt="Abstract background"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    data-ai-hint={bgImage.imageHint}
                />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/50 to-transparent"></div>
            <CardContent className="relative p-6 text-white flex flex-col justify-end h-full">
                <p className="font-bold text-xl drop-shadow-md">{name}</p>
                <p className="text-sm opacity-90 drop-shadow-md">{role}</p>
            </CardContent>
        </Card>
    )
};

const MemberCard = ({ name, role, isAdvisory }: { name:string, role: string, isAdvisory?: boolean}) => (
    <Card className={cn(
        "text-center shadow-md hover:shadow-lg transition-shadow duration-300 h-full flex flex-col justify-center border",
        isAdvisory ? "bg-primary/5 border-primary/20 hover:bg-primary/10" : "bg-card"
    )}>
        <CardContent className="p-4">
            <p className="font-bold text-base text-foreground">{name}</p>
            <p className="text-xs text-muted-foreground">{role}</p>
        </CardContent>
    </Card>
);

const ContactCard = ({ name, role }: { name:string, role: string}) => (
    <Card className="text-center shadow-md hover:shadow-lg transition-shadow duration-300 bg-card border">
        <CardContent className="p-4 flex flex-col items-center justify-center">
            <p className="font-bold text-base text-foreground">{name}</p>
            <p className="text-sm text-primary font-semibold">{role}</p>
        </CardContent>
    </Card>
);


export function Committee() {
  return (
    <section id="committee" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <SectionTitle title="Organizing" subtitle="Committee" />

        {/* Leadership */}
        <div className="mb-16">
            <h3 className="font-headline text-2xl font-bold text-center mb-8">{committeeData.chiefPatrons.title}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {committeeData.chiefPatrons.members.map((member, i) => (
                    <LeadershipCard key={i} {...member} />
                ))}
            </div>
        </div>

        <div className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <h3 className="font-headline text-2xl font-bold text-center mb-4">{committeeData.generalChief.title}</h3>
              <LeadershipCard {...committeeData.generalChief.members[0]} />
            </div>
            <div className="text-center">
              <h3 className="font-headline text-2xl font-bold text-center mb-4">{committeeData.convener.title}</h3>
              <LeadershipCard {...committeeData.convener.members[0]} />
            </div>
          </div>
        </div>

        {/* Patrons */}
        <div className="my-16">
            <h3 className="font-headline text-2xl font-bold text-center mb-8">{committeeData.patrons.title}</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
                {committeeData.patrons.members.map((member, i) => <MemberCard key={i} {...member} />)}
            </div>
        </div>

        {/* Advisory Committee */}
        <div className="my-16">
            <h3 className="font-headline text-2xl font-bold text-center mb-8">{committeeData.advisoryCommittee.title}</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
                {committeeData.advisoryCommittee.members.map((member, i) => <MemberCard key={i} {...member} isAdvisory />)}
            </div>
        </div>
        
        {/* Co-convener and Contacts */}
        <div className="my-16">
            <h3 className="font-headline text-2xl font-bold text-center mb-8">{committeeData.correspondenceContact.title}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
                {committeeData.correspondenceContact.members.map((member, i) => (
                    <ContactCard key={i} {...member} />
                ))}
            </div>
        </div>

      </div>
    </section>
  );
}
