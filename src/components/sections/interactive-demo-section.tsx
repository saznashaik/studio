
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
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const { current } = containerRef;
      if (!current) return;

      const scrollY = window.scrollY;
      const top = current.offsetTop;
      const height = current.offsetHeight;
      
      const scrollPercent = Math.max(0, Math.min(1, (scrollY - top) / (height - window.innerHeight)));
      const step = Math.floor(scrollPercent * (demoSteps.length - 0.001)) + 1;
      
      setActiveStep(step);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={containerRef} className="relative w-full" style={{ height: `${demoSteps.length * 100}vh` }}>
      <div className="sticky top-0 h-screen w-full flex flex-col lg:flex-row overflow-hidden">
        {/* Left side: Text content */}
        <div className="w-full lg:w-1/2 h-1/2 lg:h-full flex flex-col justify-center p-8 lg:p-12 relative">
           <div className="space-y-4 max-w-md mx-auto lg:mx-0">
             {demoSteps.map(step => (
                <div key={step.id} className={cn("transition-opacity duration-500", activeStep === step.id ? 'opacity-100' : 'opacity-20')}>
                    <span className="font-headline text-primary font-semibold">Step {step.id}</span>
                    <h3 className="font-headline text-3xl font-bold mt-1">{step.title}</h3>
                    <p className="text-muted-foreground mt-2 text-lg">{step.description}</p>
                </div>
             ))}
           </div>
        </div>

        {/* Right side: Image */}
        <div className="w-full lg:w-1/2 h-1/2 lg:h-full bg-secondary/50 flex items-center justify-center p-8">
            <Card className="w-full h-full aspect-video lg:aspect-auto overflow-hidden shadow-xl relative">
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
                                activeStep === step.id ? "opacity-100" : "opacity-0"
                            )}
                        />
                    );
                 })}
            </Card>
        </div>
      </div>
      
      {/* Final Results Overlay */}
      <div className={cn(
        "absolute bottom-0 left-0 right-0 h-screen flex items-center justify-center transition-opacity duration-500 pointer-events-none",
        activeStep === demoSteps.length ? 'opacity-100' : 'opacity-0'
      )}>
        <Card className="p-8 lg:p-12 bg-background/80 backdrop-blur-md shadow-2xl pointer-events-auto">
            <div className="text-center space-y-4">
                <BarChart className="mx-auto h-12 w-12 text-primary" />
                <h3 className="font-headline text-3xl lg:text-4xl font-bold">The Results Are In</h3>
                <p className="text-lg text-muted-foreground font-semibold">
                    ↓ 40% lost deliveries • ↑ customer satisfaction • ↓ support costs
                </p>
                <p className="font-headline text-2xl font-bold text-foreground pt-4">
                    Fewer lost packages. Happier customers.
                </p>
            </div>
        </Card>
      </div>
    </div>
  );
}
