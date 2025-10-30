
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LocateFixed, Navigation, ShieldCheck, AreaChart } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: LocateFixed,
    title: "Indoor Pinpointing",
    description: "Our proprietary AI and sensor fusion tech goes beyond GPS to find the exact location inside any building.",
  },
  {
    icon: Navigation,
    title: "Turn-by-Turn Indoor Guidance",
    description: "Guide drivers through complex building layouts with intuitive, on-screen instructions.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Proof of Delivery",
    description: "Capture geo-tagged photo evidence at the precise point of delivery for undeniable confirmation.",
  },
  {
    icon: AreaChart,
    title: "Actionable Analytics",
    description: "Sync all delivery data to a central dashboard to monitor performance, identify bottlenecks, and optimize operations.",
  },
];

export function FeaturesSection() {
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
    <section id="features" ref={sectionRef} className="w-full py-12 md:py-24 lg:py-32">
      <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
        <div className="space-y-3">
          <h2 className="font-headline text-3xl font-bold tracking-tighter md:text-4xl/tight">
            Everything You Need for Flawless Delivery
          </h2>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Our platform is packed with powerful features designed to eliminate errors and boost efficiency.
          </p>
        </div>
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-6 pt-12 sm:grid-cols-2">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className={cn(
                "text-left transition-all duration-500 ease-out transform hover:-translate-y-2 hover:shadow-2xl",
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              )}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 p-3 rounded-md">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
