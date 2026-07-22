"use client";

import {
  Building2,
  CalendarRange,
  LayoutDashboard,
  LogOut,
  MapPin,
  MessagesSquare,
  Package,
  Settings,
  Star,
  Tag,
  Ticket,
  Compass,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { logout } from "@/lib/api/auth";
import { useAuthStore } from "@/store/authStore";

const NAV_ITEMS = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/alojamientos", label: "Alojamientos", icon: Building2 },
  { href: "/admin/excursiones", label: "Excursiones", icon: Compass },
  { href: "/admin/viajes-grupales", label: "Viajes grupales", icon: CalendarRange },
  { href: "/admin/paquetes", label: "Paquetes", icon: Package },
  { href: "/admin/destinos", label: "Destinos", icon: MapPin },
  { href: "/admin/categorias", label: "Categorías", icon: Tag },
  { href: "/admin/promociones", label: "Promociones", icon: Ticket },
  { href: "/admin/opiniones", label: "Opiniones", icon: Star },
  { href: "/admin/consultas", label: "Consultas", icon: MessagesSquare },
  { href: "/admin/configuracion", label: "Configuración", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const clear = useAuthStore((state) => state.clear);

  async function handleLogout() {
    await logout().catch(() => {});
    clear();
    router.replace("/admin/login");
  }

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex items-center gap-2.5 border-b border-sidebar-border p-4">
        <Image
          src="/logo-icon.png"
          alt="Hamashiaj Tour"
          width={32}
          height={32}
          className="size-8 shrink-0 rounded-full object-cover"
        />
        <div>
          <p className="font-display font-bold text-white">Hamashiaj Tour</p>
          <p className="text-xs text-sidebar-foreground/70">Panel administrador</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground/75 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              )}
            >
              <Icon className="size-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <Button
          variant="ghost"
          className="w-full justify-start gap-2 text-sidebar-foreground/75 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          onClick={handleLogout}
        >
          <LogOut className="size-4" />
          Cerrar sesión
        </Button>
      </div>
    </aside>
  );
}
