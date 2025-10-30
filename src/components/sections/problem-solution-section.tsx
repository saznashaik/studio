
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Clock, Frown, PackageX, PhoneIncoming, LocateFixed, Satellite, Globe, Puzzle, AreaChart, Camera } from "lucide-react";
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

const enterpriseFeatures = [
    {
        icon: LocateFixed,
        title: "Centimeter Precision",
        description: "Sub-meter accuracy for indoor positioning.",
    },
    {
        icon: Satellite,
        title: "Real-time Tracking",
        description: "Live updates throughout delivery process.",
    },
    {
        icon: Globe,
        title: "Multi-satellite Network",
        description: "Global coverage with redundancy.",
    },
    {
        icon: Puzzle,
        title: "SDK Integration",
        description: "Easy integration with existing systems.",
    },
    {
        icon: AreaChart,
        title: "Analytics Dashboard",
        description: "Comprehensive delivery insights.",
    },
    {
        icon: Camera,
        title: "Proof of Delivery",
        description: "Photo confirmation and digital signatures.",
    },
];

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
        // eslint-disable-next-line react-hooks/exhaustive-deps
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section id="solution" ref={sectionRef} className="w-full py-12">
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

          <div className={cn("mt-12 transition-all duration-700 ease-out transform", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}
            style={{ transitionDelay: '500ms' }}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1">
                <div className="sticky top-28">
                  <p className="font-headline text-primary font-semibold tracking-wide uppercase">Why Keiros?</p>
                  <h3 className="font-headline text-3xl font-bold mt-2">Precision & Reliability</h3>
                  <p className="mt-4 text-muted-foreground">We've built a comprehensive solution to tackle the most complex aspects of last-mile delivery.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:col-span-2 gap-6">
                {enterpriseFeatures.map((feature, index) => (
                    <Card 
                      key={index} 
                      className={cn(
                        "bg-secondary/50 transition-all duration-700 ease-out transform",
                        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                      )}
                      style={{ transitionDelay: `${(index + 4) * 100}ms` }}
                    >
                        <CardHeader className="flex flex-row items-center gap-4">
                            <feature.icon className="h-8 w-8 text-primary" />
                            <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{feature.description}</p>
                        </CardContent>
                    </Card>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
