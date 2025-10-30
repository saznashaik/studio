
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Clock, Frown, PackageX, PhoneIncoming } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const challenges = [
  {
    icon: PackageX,
    text: "Deliveries marked 'delivered' but are nowhere to be found.",
  },
  {
    icon: Clock,
    text: "Drivers waste precious time searching complex buildings.",
  },
  {
    icon: Frown,
    text: "Customer satisfaction plummets with every missing parcel.",
  },
  {
    icon: PhoneIncoming,
    text: "Support lines are overwhelmed with \"Where's my order?\" calls.",
  },
]

export function ProblemSolutionSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "0px 0px -200px 0px",
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section id="solution" ref={sectionRef} className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">The Challenge</div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">The Last-Mile Labyrinth</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              GPS gets you to the building. But what about the 10th floor, apartment 1003? The final fifty feet are a black hole for logistics, leading to lost packages, frustrated customers, and soaring support costs.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-7xl items-start gap-8 mt-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {challenges.map((challenge, index) => (
              <Card 
                key={index} 
                className={cn(
                  "bg-destructive/10 border-destructive/50 transition-all duration-700 ease-out transform",
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                )}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <challenge.icon className="h-10 w-10 text-destructive mb-4" />
                  <p className="text-destructive/90 font-medium">{challenge.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-8">
            <Card className={cn("bg-primary/10 border-primary/50 transition-all duration-700 ease-out delay-[500ms] transform", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
              <CardHeader>
                <CardTitle className="flex flex-col items-center gap-3 text-center">
                  <CheckCircle className="h-12 w-12 text-primary" />
                  <span className="font-headline text-2xl md:text-3xl text-primary">The Keiros Way: Pinpoint Precision</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-center">
                  <div className="flex flex-col items-center">
                      <p className="text-primary/90 font-semibold">Hyper-accurate indoor navigation guides drivers to the exact spot.</p>
                  </div>
                  <div className="flex flex-col items-center">
                      <p className="text-primary/90 font-semibold">Proof of delivery with photo confirmation at the correct location.</p>
                  </div>
                  <div className="flex flex-col items-center">
                      <p className="text-primary/90 font-semibold">Customers get their packages faster and with more confidence.</p>
                  </div>
                  <div className="flex flex-col items-center">
                      <p className="text-primary/90 font-semibold">Operational costs decrease as efficiency and accuracy increase.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
