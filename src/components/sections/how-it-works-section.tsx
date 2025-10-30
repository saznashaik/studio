
"use client";

import React from "react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const steps = [
  {
    id: "customer-ordering-2",
    title: "Customer Orders",
    desc: "Online order placed",
  },
  {
    id: "iot-device-2",
    title: "Keiros Device",
    desc: "Smart tracking activated",
  },
  {
    id: "satellite-view-2",
    title: "Satellite Location",
    desc: "Area identified from space",
  },
  {
    id: "driver-navigation",
    title: "Driver Navigation",
    desc: "Route optimization",
  },
  {
    id: "indoor-pinpoint",
    title: "Indoor Pinpoint",
    desc: "Floor 10, Apt 1003",
  },
  {
    id: "proof-and-sync-2",
    title: "Proof & Sync",
    desc: "Photo & dashboard update",
  },
];

export function HowItWorksSection() {

  return (
    <section id="how-it-works" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-12 md:mb-24">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
            How It Works
          </h2>
          <p className="max-w-2xl mx-auto mt-4 text-muted-foreground md:text-xl/relaxed">
            A seamless journey from order to doorstep in six elegant steps
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute top-10 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
            {steps.map((step, index) => {
              const imageData = PlaceHolderImages.find(p => p.id === step.id);
              return (
                <div
                  key={index}
                  className="text-center group relative flex flex-col items-center"
                >
                  <div className="mb-8 flex justify-center relative z-10">
                    <div className="w-20 h-20 bg-gradient-to-br from-primary/10 to-primary/20 border border-border group-hover:border-primary/50 rounded-full flex items-center justify-center group-hover:shadow-lg group-hover:shadow-primary/20 transition-all overflow-hidden">
                      {imageData && (
                        <Image
                          src={imageData.imageUrl}
                          alt={step.title}
                          width={80}
                          height={80}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      )}
                    </div>
                  </div>

                  <div className="bg-card/50 group-hover:bg-card p-6 rounded-2xl border border-border group-hover:border-primary/30 transition-all backdrop-blur-sm w-full">
                    <h3 className="font-semibold text-lg text-foreground mb-2 tracking-wide">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-sm font-light">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
