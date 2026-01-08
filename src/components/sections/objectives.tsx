
import { objectives } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import * as Icons from "lucide-react";

const Icon = ({ name, ...props }: { name: keyof typeof Icons } & React.ComponentProps<typeof Icons.Icon>) => {
    const LucideIcon = Icons[name] as React.ComponentType<any>;
    if (!LucideIcon) {
        return <Icons.CheckCircle2 {...props} />;
    }
    return <LucideIcon {...props} />;
};

export function Objectives() {
  return (
    <section id="objectives" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="font-headline text-4xl md:text-5xl font-bold">
            <span className="text-primary">Conference</span> Objectives
          </h2>
          <p className="text-lg text-muted-foreground mt-3 max-w-3xl mx-auto">
            Our primary goals for fostering innovation and collaboration.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {objectives.map((objective, index) => (
                <Card key={index} className="bg-card border-none shadow-none">
                    <CardContent className="flex items-start gap-6 p-0">
                        <div className="bg-primary/10 p-4 rounded-full">
                            <Icon name={objective.icon} className="h-8 w-8 text-primary" />
                        </div>
                        <div>
                            <h3 className="font-headline text-xl font-bold mb-2">{objective.title}</h3>
                            <p className="text-muted-foreground">{objective.description}</p>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
      </div>
    </section>
  );
}
