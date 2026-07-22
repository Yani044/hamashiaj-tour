import Image from "next/image";
import Link from "next/link";

const COLUMNS = [
  {
    title: "Explorar",
    links: [
      { href: "/alojamientos", label: "Alojamientos" },
      { href: "/excursiones", label: "Excursiones" },
      { href: "/viajes-grupales", label: "Viajes grupales" },
      { href: "/paquetes", label: "Paquetes turísticos" },
    ],
  },
  {
    title: "Ayuda",
    links: [
      { href: "/#faq", label: "Preguntas frecuentes" },
      { href: "/favoritos", label: "Mis favoritos" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t-2 border-dashed border-white/20 bg-[var(--brand-navy-dark)] text-white/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/logo-icon.png"
              alt="Hamashiaj Tour"
              width={36}
              height={36}
              className="size-9 shrink-0 rounded-full object-cover"
            />
            <span className="font-display text-lg font-bold tracking-tight text-white">Hamashiaj Tour</span>
          </Link>
          <p className="mt-3 max-w-sm text-sm text-white/60">
            Encontrá alojamientos, excursiones, viajes grupales y paquetes turísticos. Consultá
            disponibilidad y coordiná tu viaje directo por WhatsApp.
          </p>
        </div>

        {COLUMNS.map((column) => (
          <div key={column.title}>
            <p className="font-display text-sm font-semibold tracking-wide text-white">{column.title}</p>
            <ul className="mt-3 space-y-2">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/60 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Hamashiaj Tour. Todos los derechos reservados.
      </div>
    </footer>
  );
}
