"use client";

import { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { fullSchedule } from '@/lib/data';
import { User, Clock, Building } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Schedule() {
  const [activeTab, setActiveTab] = useState(fullSchedule[0].value);

  return (
    <section id="schedules" className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="font-headline text-4xl md:text-5xl font-bold">
            <span className="text-primary">Conference</span> Schedule
          </h2>
          <p className="text-lg text-muted-foreground mt-3">
            Explore the detailed schedule for SustainTechCon 2026. Join us for insightful sessions, workshops, and networking opportunities across two exciting days.
          </p>
        </div>

        <Card className="max-w-4xl mx-auto shadow-xl border-t-4 border-primary overflow-hidden">
          <CardContent className="p-0">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 h-auto rounded-none bg-muted/50 p-0">
                {fullSchedule.map((day) => (
                  <TabsTrigger 
                    key={day.value} 
                    value={day.value}
                    className={cn(
                        "text-base md:text-lg font-semibold py-4 px-2 rounded-none transition-all duration-300",
                        "data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-inner",
                        "hover:bg-primary/10"
                    )}
                  >
                    <div className="flex flex-col items-center">
                        <span>{day.label}</span>
                        <span className="text-xs font-normal opacity-80">{day.date}</span>
                    </div>
                  </TabsTrigger>
                ))}
              </TabsList>

              {fullSchedule.map((day) => (
                <TabsContent key={day.value} value={day.value} className="p-6 md:p-8">
                  <div className="space-y-8">
                    {day.events.map((event, index) => (
                      <div key={index} className="grid grid-cols-[auto,1fr] gap-x-6 items-start">
                        <div className="text-right text-muted-foreground font-medium whitespace-nowrap pt-1">
                          {event.time}
                        </div>
                        <div className="relative pl-6">
                          <div className="absolute left-0 top-0 h-full w-0.5 bg-border -translate-x-[1px]"></div>
                          <div className="absolute left-0 top-2 h-3 w-3 rounded-full bg-primary -translate-x-[50%] ring-4 ring-background"></div>
                          
                          <h3 className="font-bold text-lg text-foreground">{event.title}</h3>
                          
                          {event.speaker && (
                            <p className="text-sm text-primary flex items-center gap-2 mt-1">
                              <User className="h-4 w-4" />
                              <span>{event.speaker}</span>
                              {event.role && <span className="text-muted-foreground text-xs italic">- {event.role}</span>}
                            </p>
                          )}
                          {event.type === 'break' && (
                             <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                                <Clock className="h-4 w-4" />
                                <span>Break / Networking</span>
                            </p>
                          )}
                           {event.type === 'venue' && (
                             <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                                <Building className="h-4 w-4" />
                                <span>{event.details}</span>
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>

      </div>
    </section>
  );
}
