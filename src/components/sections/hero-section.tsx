
import { Button } from "@/components/ui/button";
import { HeroGraphic } from "@/components/hero-graphic";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-4">
              <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                Precision Delivery, Redefined.
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                Keiros navigates the final fifty feet. Our AI-powered SDK ensures every package reaches its exact indoor destination, from a high-rise apartment to a specific office cubicle.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button asChild size="lg">
                <Link href="#demo">
                  See it in Action
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#connect">
                  Request a Demo
                </Link>
              </Button>
            </div>
          </div>
          <HeroGraphic />
        </div>
      </div>
    </section>
  );
}
