import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Download } from "lucide-react";

export default function ResourcesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6 text-center">
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
              Resources
            </h1>
            <p className="max-w-[600px] mx-auto text-muted-foreground md:text-xl mt-4">
              Read our case studies and whitepapers to learn more about our impact.
            </p>
            <Button size="lg" className="mt-6">
              <Download className="mr-2 h-5 w-5" />
              Download Report
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
