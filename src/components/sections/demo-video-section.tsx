
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";

export function DemoVideoSection() {
  const videoPlaceholder = PlaceHolderImages.find(p => p.id === 'demo-video-placeholder');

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
                    {videoPlaceholder && (
                      <div className="relative aspect-video">
                          <Image 
                            src={videoPlaceholder.imageUrl} 
                            alt={videoPlaceholder.description}
                            data-ai-hint={videoPlaceholder.imageHint}
                            fill
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                            <div className="w-20 h-20 rounded-full bg-primary/80 flex items-center justify-center cursor-pointer hover:bg-primary transition-all backdrop-blur-sm">
                                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-foreground"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                            </div>
                          </div>
                      </div>
                    )}
                </CardContent>
            </Card>
        </div>
      </div>
    </section>
  );
}
