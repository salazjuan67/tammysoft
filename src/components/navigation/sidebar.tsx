"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { LogOut, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import type { Rol } from "@/types";
import { isNavActive, navItems } from "./nav-items";
import { BottomNav } from "./bottom-nav";

interface SidebarProps {
  userRol: Rol;
  userName: string;
}

export function Sidebar({ userRol, userName }: SidebarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const filteredNav = navItems.filter((item) => item.roles.includes(userRol));

  const NavContent = () => (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between gap-3 px-6 py-5 border-b border-pink-700">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center text-lg shrink-0">
            🍰
          </div>
          <div className="min-w-0">
            <p className="font-bold text-white text-sm leading-tight">Postres Tammy</p>
            <p className="text-pink-200 text-xs">Light</p>
          </div>
        </div>
        <button
          type="button"
          className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 min-h-11 min-w-11 flex items-center justify-center"
          onClick={() => setOpen(false)}
          aria-label="Cerrar menú"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {filteredNav.map((item) => {
          const active = isNavActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors min-h-11",
                active
                  ? "bg-white/20 text-white"
                  : "text-pink-100 hover:bg-white/10 hover:text-white"
              )}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="px-3 py-4 border-t border-pink-700 space-y-2">
        <div className="px-3 py-2">
          <p className="text-white text-sm font-medium truncate">{userName}</p>
          <p className="text-pink-200 text-xs">{userRol.toLowerCase()}</p>
        </div>
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 min-h-11 text-pink-100 hover:bg-white/10 hover:text-white"
          onClick={() => signOut({ callbackUrl: "/auth/login" })}
        >
          <LogOut className="h-4 w-4" />
          Cerrar sesión
        </Button>
      </div>
    </div>
  );

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-pink-600 transition-transform duration-300 md:hidden",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <NavContent />
      </aside>

      <aside
        data-sidebar="desktop"
        className="hidden md:flex md:flex-col w-64 bg-pink-600 min-h-screen flex-shrink-0"
      >
        <NavContent />
      </aside>

      <BottomNav userRol={userRol} onMore={() => setOpen(true)} />
    </>
  );
}
