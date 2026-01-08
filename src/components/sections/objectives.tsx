
import { objectives } from "@/lib/data";
import * as Icons from "lucide-react";
import type { LucideProps } from "lucide-react";

const Icon = ({ name, ...props }: { name: keyof typeof Icons } & LucideProps) => {
    const LucideIcon = Icons[name] as React.FC<LucideProps>;
    if (!LucideIcon) return <Icons.CheckCircle2 {...props} />;
    return <LucideIcon {...props} />;
};

export function Objectives() {
  return (
    <section id="objectives" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 text-center lg:text-left">
                 <h2 className="font-headline text-4xl md:text-5xl font-bold">
                    <span className="text-primary">Conference</span> Objectives
                </h2>
                <p className="text-lg text-muted-foreground mt-4">
                    Our primary goals for fostering innovation and collaboration.
                </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
                {objectives.map((objective, index) => (
                    <div key={index} className="flex items-start gap-4">
                        <div className="bg-primary/10 p-3 rounded-full flex-shrink-0 mt-1">
                            <Icon name={objective.icon} className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                            <h3 className="font-headline text-lg font-bold mb-1">{objective.title}</h3>
                            <p className="text-muted-foreground text-sm">{objective.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
}
