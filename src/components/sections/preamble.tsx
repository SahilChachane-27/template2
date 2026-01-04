import { preamble } from "@/lib/data";
import { Button } from "../ui/button";
import Link from "next/link";

export function Preamble() {
  return (
    <section id="preamble" className="space-y-6">
      <h2 className="font-headline text-3xl md:text-4xl font-bold">
        About the <span className="text-primary">Event</span>
      </h2>
      <p className="text-muted-foreground text-justify leading-relaxed">
        {preamble.content}
      </p>
      <Button asChild variant="outline">
        <Link href="/speakers">More Speakers</Link>
      </Button>
    </section>
  );
}
