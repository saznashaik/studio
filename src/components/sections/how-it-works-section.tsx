
"use client";

import React from "react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const steps = [
  {
    image: PlaceHolderImages.find((p) => p.id === "customer-ordering-2")?.imageUrl ?? "",
    title: "Customer Orders",
    desc: "Online order placed",
  },
  {
    image: PlaceHolderImages.find((p) => p.id === "iot-device-2")?.imageUrl ?? "",
    title: "Keiros Device",
    desc: "Smart tracking activated",
  },
  {
    image: PlaceHolderImages.find((p) => p.id === "satellite-view-2")?.imageUrl ?? "",
    title: "Satellite Location",
    desc: "Area identified from space",
  },
  {
    image: PlaceHolderImages.find((p) => p.id === "driver-navigation")?.imageUrl ?? "",
    title: "Driver Navigation",
    desc: "Route optimization",
  },
  {
    image: PlaceHolderImages.find((p) => p.id === "indoor-pinpoint")?.imageUrl ?? "",
    title: "Indoor Pinpoint",
    desc: "Floor 10, Apt 1003",
  },
  {
    image: PlaceHolderImages.find((p) => p.id === "proof-and-sync")?.imageUrl ?? "",
    title: "Proof & Sync",
    desc: "Photo & dashboard update",
  },
];

export function HowItWorksSection() {

  return (
    <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-12 md:mb-24">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
            How It Works
          </h2>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-light">
            A seamless journey from order to doorstep in six elegant steps
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute top-10 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="text-center group relative flex flex-col items-center"
              >
                <div className="mb-12 flex justify-center relative z-10">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary/10 to-primary/20 border border-border group-hover:border-primary/50 rounded-full flex items-center justify-center group-hover:shadow-lg group-hover:shadow-primary/20 transition-all overflow-hidden">
                    <Image
                      src={step.image}
                      alt={step.title}
                      width={80}
                      height={80}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </div>

                <div className="bg-card/50 group-hover:bg-card p-8 rounded-2xl border border-border group-hover:border-primary/30 transition-all backdrop-blur-sm w-full">
                  <h3 className="font-semibold text-lg text-foreground mb-2 tracking-wide">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm font-light">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
