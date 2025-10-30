
import React from "react";
import Image from "next/image";

const steps = [
  {
    image:
      "https://images.unsplash.com/photo-1567427018141-0584cfcbf1b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxvbmxpbmUlMjBzaG9wcGluZ3xlbnwwfHx8fDE3NjIyMDk2NDd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Customer Orders",
    desc: "Online order placed",
  },
  {
    image:
      "https://images.unsplash.com/photo-1544890225-2fde0e66f352?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxzbWFydCUyMGRldmljZXxlbnwwfHx8fDE3NjIyMDk3MDN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Keiros Device",
    desc: "Smart tracking activated",
  },
  {
    image:
      "https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8ZWFydGglMjBzcGFjZXxlbnwwfHx8fDE3NjE3OTQyODN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Satellite Location",
    desc: "Area identified from space",
  },
  {
    image:
      "https://images.unsplash.com/photo-1730317195705-8a265a59ed1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxjaXR5JTIwbWFwfGVufDB8fHx8MTc2MTgwMTY0N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Driver Navigation",
    desc: "Route optimization",
  },
  {
    image:
      "https://images.unsplash.com/photo-1525953776754-6c4b7ee655ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxhcGFydG1lbnQlMjBidWlsZGluZ3xlbnwwfHx8fDE3NjE3MzQxNTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Indoor Pinpoint",
    desc: "Floor 10, Apt 1003",
  },
  {
    image:
      "https://images.unsplash.com/photo-1758523670564-d1d6a734dc0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxwYWNrYWdlJTIwZG9vcnN0ZXB8ZW58MHx8fHwxNzYxODAyMDYwfDA&ixlib=rb-4.1.0&q=80&w=1080",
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
