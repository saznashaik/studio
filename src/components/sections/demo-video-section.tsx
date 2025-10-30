import { Card, CardContent } from "@/components/ui/card";

export function DemoVideoSection() {
  return (
    <section id="demo" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">See Keiros in Action</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              From satellite to doorstep, watch how our technology transforms the delivery experience. This is the end of lost packages.
            </p>
          </div>
        </div>
        <div className="mt-12">
            <Card className="overflow-hidden shadow-2xl shadow-primary/20">
                <CardContent className="p-0">
                  <div className="relative aspect-video">
                    <iframe 
                      className="absolute top-0 left-0 w-full h-full"
                      src="https://drive.google.com/file/d/1VLiSrZBJMK6FgcGBZkBTt1LUw0kdjxO4/preview" 
                      allow="autoplay"
                      >
                    </iframe>
                  </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </section>
  );
}
