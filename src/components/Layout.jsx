"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Sidebar, { navItems } from "./Sidebar";
import Logo from "./Logo";
import SyncStatus from "./SyncStatus";
import { cn } from "../lib/utils";
export default function Layout({ children }) {
    const pathname = usePathname();
    return (<div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      <SyncStatus />

      <header className="md:hidden bg-white text-slate-900 px-4 py-3 flex items-center justify-between sticky top-0 z-30 shadow-xs border-b border-slate-100">
        <Link href="/dashboard" className="flex items-center gap-2 overflow-hidden">
          <Logo />
        </Link>
      </header>

      <div className="hidden md:block fixed inset-y-0 left-0 z-30 w-64">
        <Sidebar />
      </div>

      <main className="flex-1 md:ml-64 p-3 md:p-6 pb-24 md:pb-6 min-w-0 overflow-x-hidden">
        <div className="max-w-7xl mx-auto">{children}</div>
      </main>

      <nav aria-label="Mobile Navigation" className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200 px-1 py-1.5 shadow-[0_-4px_20px_rgba(15,23,42,0.06)]">
        <div className="grid grid-cols-6 gap-0.5">
          {navItems.map((item) => {
            const isActive = pathname === item.path || pathname.startsWith(`${item.path}/`);
            return (<Link key={item.path} href={item.path} className={cn("flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition-colors", isActive
                    ? "text-indigo-600 bg-indigo-50/80 font-semibold"
                    : "text-slate-500 hover:text-slate-900")}>
                <item.icon className={cn("w-5 h-5 mb-0.5", isActive ? "text-indigo-600" : "text-slate-500")}/>
                <span className="text-[10px] leading-none truncate max-w-full">
                  {item.shortLabel}
                </span>
              </Link>);
        })}
        </div>
      </nav>
    </div>);
}
