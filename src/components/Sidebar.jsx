"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, CalendarCheck, CreditCard, User as UserIcon, LogOut, LogIn, CalendarDays, } from "lucide-react";
import { cn } from "../lib/utils";
import { supabase } from "../lib/supabase";
import Logo from "./Logo";
import { motion } from "motion/react";
export const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", shortLabel: "Home", path: "/dashboard" },
    { icon: Users, label: "Students", shortLabel: "Students", path: "/students" },
    { icon: CalendarCheck, label: "Attendance", shortLabel: "Attend", path: "/attendance" },
    { icon: CalendarDays, label: "Routine", shortLabel: "Routine", path: "/routine" },
    { icon: CreditCard, label: "Tuition Fees", shortLabel: "Fees", path: "/fees" },
    { icon: UserIcon, label: "Profile", shortLabel: "Profile", path: "/profile" },
];
export default function Sidebar() {
    const [user, setUser] = useState(null);
    const pathname = usePathname();
    const isAuthenticated = !!user;
    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
            setUser(session?.user ?? null);
        });
        const { data: { subscription }, } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
        });
        return () => subscription.unsubscribe();
    }, []);
    const handleSignOut = async () => {
        try {
            await supabase.auth.signOut();
        }
        catch (error) {
            console.error("Error signing out:", error);
        }
    };
    return (<aside className="w-64 bg-white text-slate-900 h-full flex flex-col border-r border-slate-200">
      <div className="p-6 flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center gap-2 overflow-hidden">
          <Logo />
        </Link>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
            const isActive = pathname === item.path || pathname.startsWith(`${item.path}/`);
            return (<Link key={item.path} href={item.path} className={cn("flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 group relative", isActive
                    ? "bg-indigo-500/10 text-indigo-600 font-semibold"
                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-900")}>
              {isActive && (<motion.div layoutId="activeNav" className="absolute left-0 w-1 h-6 bg-indigo-500 rounded-r-full"/>)}
              <item.icon className={cn("w-5 h-5 transition-colors", isActive ? "text-indigo-600" : "group-hover:text-slate-900")}/>
              <span className="text-sm">{item.label}</span>
            </Link>);
        })}
      </nav>

      <div className="p-4">
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 backdrop-blur-sm">
          {isAuthenticated && (<div className="mb-3">
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">
                Account
              </p>
              <p className="text-xs text-slate-700 truncate font-medium">
                {user?.email || "User"}
              </p>
            </div>)}

          {isAuthenticated ? (<button onClick={handleSignOut} className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-slate-100 text-slate-600 hover:bg-red-500 hover:text-white text-xs font-bold rounded-xl transition-all border border-slate-200 cursor-pointer">
              <LogOut className="w-4 h-4"/>
              <span>Sign Out</span>
            </button>) : (<Link href="/login" className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-xl transition-all shadow-lg shadow-indigo-600/20 hover:bg-indigo-700">
              <LogIn className="w-4 h-4"/>
              <span>Log In</span>
            </Link>)}
        </div>
      </div>
    </aside>);
}
