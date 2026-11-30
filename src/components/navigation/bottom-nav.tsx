"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Rol } from "@/types";
import { getBottomNavHrefs, isNavActive, navItems } from "./nav-items";

interface BottomNavProps {
  userRol: Rol;
  onMore: () => void;
}

export function BottomNav({ userRol, onMore }: BottomNavProps) {
  const pathname = usePathname();
  const hrefs = getBottomNavHrefs(userRol);
  const items = hrefs
    .map((href) => navItems.find((n) => n.href === href))
    .filter(Boolean);

  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-40 md:hidden border-t border-pink-700 bg-pink-600 safe-bottom"
      aria-label="Navegación principal"
    >
      <div className="flex items-stretch justify-around min-h-[56px]">
        {items.map((item) => {
          if (!item) return null;
          const active = isNavActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-1 flex-col items-center justify-center gap-0.5 py-2 px-1 text-[11px] font-medium min-h-[56px]",
                active ? "bg-white/20 text-white" : "text-pink-100"
              )}
            >
              <span className="[&>svg]:h-5 [&>svg]:w-5">{item.icon}</span>
              <span className="truncate max-w-full">{item.shortLabel ?? item.label}</span>
            </Link>
          );
        })}
        <button
          type="button"
          onClick={onMore}
          className="flex flex-1 flex-col items-center justify-center gap-0.5 py-2 px-1 text-[11px] font-medium min-h-[56px] text-pink-100"
        >
          <MoreHorizontal className="h-5 w-5" />
          <span>Más</span>
        </button>
      </div>
    </nav>
  );
}
