
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { HeroSection } from '@/components/sections/hero-section';
import { ProblemSolutionSection } from '@/components/sections/problem-solution-section';
import { DemoVideoSection } from '@/components/sections/demo-video-section';
import { FeaturesSection } from '@/components/sections/features-section';
import { ConnectSection } from '@/components/sections/connect-section';
import { HowItWorksSection } from '@/components/sections/how-it-works-section';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ProblemSolutionSection />
        <DemoVideoSection />
        <HowItWorksSection />
        <FeaturesSection />
        <ConnectSection />
      </main>
      <Footer />
    </div>
  );
}
