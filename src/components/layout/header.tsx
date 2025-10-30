
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Package2 } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Menu } from 'lucide-react';

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/device", label: "Device" },
  { href: "/firmware", label: "Firmware" },
  { href: "/erp", label: "ERP Platform" },
  { href: "/solutions", label: "Solutions" },
  { href: "/docs", label: "Docs" },
  { href: "/resources", label: "Resources" },
  { href: "/company", label: "Company" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-auto flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2 font-headline text-lg font-semibold">
            <Package2 className="h-6 w-6 text-primary" />
            <span>Keiros</span>
          </Link>
        </div>
        <nav className="hidden items-center gap-1 text-sm font-medium md:flex">
          {navLinks.map(link => (
            <Button variant="ghost" asChild key={link.href}>
              <Link href={link.href}>{link.label}</Link>
            </Button>
          ))}
        </nav>
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="grid gap-4 py-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex w-full items-center py-2 text-lg font-semibold"
                  >
                    {link.label}
                  </Link>
                ))}
                <Button asChild>
                  <Link href="/contact">Contact</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
        <Button asChild className="ml-4 hidden md:flex">
          <Link href="/contact">Contact</Link>
        </Button>
      </div>
    </header>
  );
}
