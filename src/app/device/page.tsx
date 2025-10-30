import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Download } from "lucide-react";

export default function DevicePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-4">
                  <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    Keiros Device
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Explore the hardware architecture, components, and reliability metrics of our state-of-the-art device.
                  </p>
                </div>
                <Button size="lg">
                  <Download className="mr-2 h-5 w-5" />
                  Download Datasheet
                </Button>
              </div>
              <div className="flex items-center justify-center">
                 {/* Placeholder for 3D model viewer */}
                <div className="w-full h-96 rounded-lg bg-secondary flex items-center justify-center">
                  <p className="text-muted-foreground">3D Model Exploded View</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
