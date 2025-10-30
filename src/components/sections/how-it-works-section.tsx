import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingCart, ToyBrick, Satellite, Route, ScanSearch, PackageCheck, ChevronsRight } from "lucide-react";

const steps = [
  {
    icon: ShoppingCart,
    title: "Customer places order",
    description: "Our system gets an initial fix on the delivery zone the moment an order is placed online."
  },
  {
    icon: ToyBrick,
    title: "Keiros device activates",
    description: "A small, self-powered Keiros IoT device attached to the package automatically activates."
  },
  {
    icon: Satellite,
    title: "Satellite provides location",
    description: "Satellite and cellular networks provide a hyper-precise location of the broader delivery area."
  },
  {
    icon: Route,
    title: "Driver routed to building",
    description: "The driver is routed to the correct building address using standard GPS navigation."
  },
  {
    icon: ScanSearch,
    title: "Keiros SDK pinpoints unit",
    description: "Our proprietary SDK provides hyper-accurate indoor mapping to the exact unit, floor, and door."
  },
  {
    icon: PackageCheck,
    title: "Package delivered with proof",
    description: "The package is delivered with geo-tagged photo proof, and all data syncs to your dashboard."
  }
];

export function HowItWorksSection() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-3">
            <h2 className="font-headline text-3xl font-bold tracking-tighter md:text-4xl/tight">
              How It Works
            </h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              A seamless journey from checkout to the customer's exact indoor location, powered by precision technology.
            </p>
          </div>
        </div>
        <div className="mt-12">
          <div className="flex flex-col lg:flex-row items-center justify-center gap-8">
            {steps.map((step, index) => (
              <React.Fragment key={index}>
                <Card className="bg-card text-left transform transition-all hover:-translate-y-1 hover:shadow-lg w-full max-w-sm lg:max-w-xs">
                  <CardHeader className="flex flex-row items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-md">
                      <step.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-primary">{`Step ${index + 1}`}</p>
                      <CardTitle className="font-headline text-lg">{step.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{step.description}</p>
                  </CardContent>
                </Card>
                {index < steps.length - 1 && (
                  <ChevronsRight className="h-8 w-8 text-muted-foreground rotate-90 lg:rotate-0 my-4 lg:my-0" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}