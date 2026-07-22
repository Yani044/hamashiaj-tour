import { Heart, Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const NAV_LINKS = [
  { href: "/alojamientos", label: "Alojamientos" },
  { href: "/excursiones", label: "Excursiones" },
  { href: "/viajes-grupales", label: "Viajes grupales" },
  { href: "/paquetes", label: "Paquetes" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/logo-icon.png"
            alt="Hamashiaj Tour"
            width={40}
            height={40}
            className="size-10 shrink-0 rounded-full object-cover"
            priority
          />
          <span className="font-display text-xl font-bold tracking-tight text-primary">Hamashiaj Tour</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/favoritos"
            aria-label="Favoritos"
            className={buttonVariants({ variant: "ghost", size: "icon", className: "hidden sm:inline-flex" })}
          >
            <Heart className="size-5" />
          </Link>

          <Sheet>
            <SheetTrigger
              render={<Button variant="ghost" size="icon" className="md:hidden" aria-label="Abrir menú" />}
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right">
              <SheetTitle>Menú</SheetTitle>
              <nav className="mt-6 flex flex-col gap-4 px-4">
                {NAV_LINKS.map((link) => (
                  <Link key={link.href} href={link.href} className="text-base font-medium">
                    {link.label}
                  </Link>
                ))}
                <Link href="/favoritos" className="text-base font-medium">
                  Favoritos
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
