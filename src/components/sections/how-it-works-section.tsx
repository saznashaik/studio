import React from "react";
import Image from "next/image";

const steps = [
  {
    image:
      "https://raw.createusercontent.com/8792c89b-0bf2-4225-b3ad-008b2b9fb3d1/",
    title: "Customer Orders",
    desc: "Online order placed",
  },
  {
    image:
      "https://raw.createusercontent.com/4deefa16-765f-4301-8403-6283538e3a72/",
    title: "Keiros Device",
    desc: "Smart tracking activated",
  },
  {
    image:
      "https://raw.createusercontent.com/8792c89b-0bf2-4225-b3ad-008b2b9fb3d1/",
    title: "Satellite Location",
    desc: "Area identified from space",
  },
  {
    image:
      "https://raw.createusercontent.com/abdfccf7-6ef1-446c-a43a-28bd7bef0727/",
    title: "Driver Navigation",
    desc: "Route optimization",
  },
  {
    image:
      "https://raw.createusercontent.com/9fde1a1f-004c-4744-b25d-0464d6d5a725/",
    title: "Indoor Pinpoint",
    desc: "Floor 10, Apt 1003",
  },
  {
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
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
            {steps.map((step, index) => (
              <div
                key={index}
                className="text-center group relative flex flex-col items-center"
              >
                <div className="mb-8 flex justify-center relative z-10">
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

                <div className="bg-card/50 group-hover:bg-card p-6 rounded-2xl border border-border group-hover:border-primary/30 transition-all backdrop-blur-sm w-full">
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
