
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { XCircle, CheckCircle } from "lucide-react";

export function ProblemSolutionSection() {
  return (
    <section id="solution" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">The Challenge</div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">The Last-Mile Labyrinth</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              GPS gets you to the building. But what about the 10th floor, apartment 1003? The final fifty feet are a black hole for logistics, leading to lost packages, frustrated customers, and soaring support costs.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-2 mt-12">
          <Card className="bg-destructive/10 border-destructive/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <XCircle className="h-8 w-8 text-destructive" />
                <span className="font-headline text-2xl text-destructive">The Old Way: Uncertainty</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-destructive/90">
                <p>Deliveries marked 'delivered' but are nowhere to be found.</p>
                <p>Drivers waste precious time searching complex buildings.</p>
                <p>Customer satisfaction plummets with every missing parcel.</p>
                <p>Support lines are overwhelmed with "Where's my order?" calls.</p>
            </CardContent>
          </Card>
          <Card className="bg-primary/10 border-primary/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <CheckCircle className="h-8 w-8 text-primary" />
                <span className="font-headline text-2xl text-primary">The Keiros Way: Pinpoint Precision</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-primary/90">
                <p>Hyper-accurate indoor navigation guides drivers to the exact spot.</p>
                <p>Proof of delivery with photo confirmation at the correct location.</p>
                <p>Customers get their packages faster and with more confidence.</p>
                <p>Operational costs decrease as efficiency and accuracy increase.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
