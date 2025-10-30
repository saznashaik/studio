import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Code } from "lucide-react";

export default function FirmwarePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="space-y-4 text-center">
              <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                Firmware
              </h1>
              <p className="max-w-[600px] mx-auto text-muted-foreground md:text-xl">
                Discover our OTA logic, diagnostic stack, and protocol overview.
              </p>
              <Button size="lg">
                <Code className="mr-2 h-5 w-5" />
                View Code Snippet
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
