
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Package2 } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-auto flex items-center gap-2">
          <Link href="#" className="flex items-center gap-2 font-headline text-lg font-semibold">
            <Package2 className="h-6 w-6 text-primary" />
            <span>Keiros</span>
          </Link>
        </div>
        <nav className="hidden items-center gap-4 text-sm font-medium md:flex">
          <Button variant="ghost" asChild>
            <Link href="#features">Features</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="#solution">Solution</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="#demo">Demo</Link>
          </Button>
        </nav>
        <Button asChild className="ml-4">
          <Link href="#connect">Connect</Link>
        </Button>
      </div>
    </header>
  );
}
