
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingCart, ToyBrick, Satellite, Route, ScanSearch, PackageCheck, ArrowRight, ArrowDown } from "lucide-react";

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
        <div className="relative mx-auto max-w-7xl pt-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
            {steps.map((step, index) => (
              <div key={index} className="relative flex flex-col items-center">
                 {/* Desktop Arrows */}
                 {index > 0 && index < 3 && (
                    <ArrowRight className="absolute top-1/2 -left-4 -translate-y-1/2 w-8 h-8 text-primary/50 hidden md:block" />
                  )}
                  {index > 3 && (
                    <ArrowRight className="absolute top-1/2 -left-4 -translate-y-1/2 w-8 h-8 text-primary/50 hidden md:block" />
                  )}
                  {index === 2 && (
                    <div className="absolute top-full left-full -translate-x-1/2 mt-4 hidden md:block">
                        <svg width="100" height="60" viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1 1 C 1 30, 99 30, 99 59" stroke="hsl(var(--primary) / 0.5)" strokeWidth="2" strokeDasharray="4 4" fill="none" />
                            <path d="M95 55 L99 59 L95 63" stroke="hsl(var(--primary) / 0.5)" strokeWidth="2" fill="none" />
                        </svg>
                    </div>
                  )}

                  {/* Mobile Arrows */}
                  {index < steps.length - 1 && (
                    <ArrowDown className="absolute top-full -mt-2 w-8 h-8 text-primary/50 md:hidden" />
                  )}

                <Card className="bg-card text-left transform transition-all hover:-translate-y-1 hover:shadow-lg w-full">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-md">
                      <step.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-lg">{step.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{step.description}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

