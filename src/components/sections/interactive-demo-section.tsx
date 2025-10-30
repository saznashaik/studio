
"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import { BarChart } from 'lucide-react';

const demoSteps = [
  {
    id: 1,
    title: 'Customer places an order online',
    description: 'A customer places an order. Our system, integrated with satellite tech, gets an initial fix on the delivery zone.',
    imageId: 'customer-ordering'
  },
  {
    id: 2,
    title: 'Keiros device activates automatically',
    description: 'A small Keiros IoT device lights up or activates with blue signals.',
    imageId: 'iot-device'
  },
  {
    id: 3,
    title: 'Satellite locates the delivery area',
    description: 'Satellite orbiting Earth, beam connecting to a highlighted location.',
    imageId: 'satellite-view'
  },
  {
    id: 4,
    title: 'Delivery driver navigates to the destination',
    description: 'The delivery driver is routed to the building address using standard GPS navigation.',
    imageId: 'city-map'
  },
  {
    id: 5,
    title: 'Keiros.ai SDK pinpoints the exact indoor location',
    description: 'At the building, the Keiros SDK activates, providing hyper-accurate indoor mapping to the driver to the 10th floor, Apartment 1003.',
    imageId: 'apartment-building'
  },
  {
    id: 6,
    title: 'Package is delivered with proof',
    description: 'The driver is guided to the exact apartment, office, or drop-off point, and a photo confirms the delivery.',
    imageId: 'doorstep-delivery'
  },
  {
    id: 7,
    title: 'Data syncs to the operations dashboard',
    description: 'All data is instantly synced to the operations dashboard for full visibility.',
    imageId: 'operations-dashboard'
  }
];

export function InteractiveDemoSection() {
  const [activeStep, setActiveStep] = useState(1);
  const sectionRef = useRef<HTMLDivElement>(null);
  
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const { current: section } = sectionRef;
      if (!section) return;

      const { top, height } = section.getBoundingClientRect();
      const scrollY = window.scrollY;
      
      const scrollableHeight = height - window.innerHeight;
      if (scrollableHeight <= 0) return;

      const sectionTop = top + scrollY;
      
      const scrollPercent = Math.max(0, Math.min(1, (scrollY - sectionTop) / scrollableHeight));
      
      setProgress(scrollPercent);
      
      const stepIndex = Math.floor(scrollPercent * demoSteps.length);
      const currentStep = demoSteps[Math.min(stepIndex, demoSteps.length - 1)].id;
      setActiveStep(currentStep);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const finalImage = PlaceHolderImages.find(p => p.id === 'operations-dashboard');

  return (
    <section>
        <div className="container text-center mb-12">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">The Keiros Way: A Step-by-Step Journey</h2>
            <p className="max-w-[900px] mx-auto text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed mt-4">
              Follow a package from order to verified delivery, and see how our technology ensures precision at every turn.
            </p>
        </div>
        
        <div ref={sectionRef} className="relative" style={{ height: `${demoSteps.length * 100}vh` }}>
            <div className="container sticky top-0 h-screen flex flex-col items-center justify-center">
                <div className="w-full h-[60vh] lg:h-[70vh] flex flex-col lg:flex-row gap-8 items-center">
                    {/* Left side: Text content */}
                    <div className="w-full lg:w-1/2 h-full flex flex-col justify-center relative">
                        <div className="absolute top-0 bottom-0 left-4 w-0.5 bg-border -z-10">
                            <div className="absolute top-0 left-0 w-full bg-primary transition-all duration-200" style={{ height: `${progress * 100}%` }}></div>
                        </div>

                        <div className="space-y-8">
                        {demoSteps.map(step => (
                            <div key={step.id} className={cn("transition-opacity duration-300 pl-8 relative", activeStep === step.id ? 'opacity-100' : 'opacity-40')}>
                                <div className={cn(
                                    "absolute top-1/2 -translate-y-1/2 -left-[calc(0.5rem+1px)] h-4 w-4 rounded-full border-2 bg-background transition-colors duration-300",
                                    activeStep >= step.id ? "border-primary" : "border-border"
                                )}>
                                    <div className={cn("h-full w-full rounded-full transition-transform scale-0", activeStep >= step.id && "scale-100 bg-primary")}></div>
                                </div>
                                <span className="font-headline text-primary font-semibold">Step {step.id}</span>
                                <h3 className="font-headline text-2xl font-bold mt-1">{step.title}</h3>
                                <p className="text-muted-foreground mt-2">{step.description}</p>
                            </div>
                        ))}
                        </div>
                    </div>

                    {/* Right side: Image */}
                    <div className="w-full lg:w-1/2 h-full flex items-center justify-center relative">
                        <Card className="w-full h-full overflow-hidden shadow-2xl shadow-primary/10 relative">
                            {demoSteps.map((step) => {
                                const image = PlaceHolderImages.find(p => p.id === step.imageId);
                                if (!image) return null;
                                return (
                                    <Image
                                        key={step.id}
                                        src={image.imageUrl}
                                        alt={image.description}
                                        data-ai-hint={image.imageHint}
                                        fill
                                        className={cn(
                                            "object-cover transition-opacity duration-700 ease-in-out",
                                            activeStep === step.id ? "opacity-100 scale-100" : "opacity-0 scale-105"
                                        )}
                                    />
                                );
                            })}

                            <div className={cn(
                              "absolute inset-0 bg-background/90 backdrop-blur-md flex items-center justify-center transition-opacity duration-1000 delay-300 p-8",
                              activeStep === demoSteps.length ? "opacity-100" : "opacity-0 pointer-events-none"
                            )}>
                              {finalImage && <Image src={finalImage.imageUrl} alt={finalImage.description} fill className="object-cover opacity-10" />}
                              <div className="text-center space-y-4 relative z-10">
                                  <BarChart className="mx-auto h-12 w-12 text-primary" />
                                  <h3 className="font-headline text-3xl lg:text-4xl font-bold">Full Transparency, Actionable Results</h3>
                                  <p className="text-lg text-muted-foreground font-semibold max-w-md">
                                      ↓ 40% lost deliveries • ↑ customer satisfaction • ↓ support costs
                                  </p>
                                  <p className="font-headline text-2xl font-bold text-foreground pt-4">
                                      Fewer lost packages. Happier customers.
                                  </p>
                              </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
