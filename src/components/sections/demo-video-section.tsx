import { CheckCircle } from "lucide-react";

const howItWorksSteps = [
  { text: "Customer places an order and our system gets an initial fix on the delivery zone." },
  { text: "A small Keiros IoT device on the package activates." },
  { text: "Satellite and cellular networks provide a precise location of the delivery area." },
  { text: "Driver is routed to the building address with standard GPS." },
  { text: "Keiros SDK provides hyper-accurate indoor mapping to the exact unit." },
  { text: "Package is delivered with photo proof, and data syncs to your dashboard." },
];

export function DemoVideoSection() {
  return (
    <section id="demo" className="w-full py-12 md:py-24 lg:py-32 relative">
      <div className="absolute inset-0 h-full w-full overflow-hidden">
        <iframe 
          className="absolute top-1/2 left-1/2 w-full h-full min-w-full min-h-full -translate-x-1/2 -translate-y-1/2 scale-[1.2]"
          src="https://drive.google.com/file/d/1VLiSrZBJMK6FgcGBZkBTt1LUw0kdjxO4/preview" 
          allow="autoplay; muted"
          frameBorder="0"
          >
        </iframe>
        <div className="absolute inset-0 bg-black/70"></div>
      </div>
      
      <div className="container px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-4">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl text-white">How It Works</h2>
            <p className="max-w-[900px] text-gray-300 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              From satellite to doorstep, watch how our technology transforms the delivery experience. This is the end of lost packages.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
            <div className="flex flex-col justify-center space-y-4">
                <ul className="grid gap-6">
                    {howItWorksSteps.map((step, index) => (
                        <li key={index}>
                            <div className="grid gap-1">
                                <div className="flex items-center gap-3">
                                    <CheckCircle className="h-6 w-6 text-primary" />
                                    <p className="text-lg font-medium text-white">{step.text}</p>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="w-full h-full min-h-[300px] rounded-xl overflow-hidden">
               {/* This space is intentionally left for the video background to show through */}
            </div>
        </div>
      </div>
    </section>
  );
}
