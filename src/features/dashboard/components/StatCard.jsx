import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { cn } from "../../../lib/utils";
export const StatCard = ({ label, value, icon: Icon, accentBar, iconBg, link, delay, }) => (<motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.3 }}>
    <Link href={link} className="relative flex items-center gap-3.5 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200 transition-all overflow-hidden group">
      <span className={cn("absolute left-0 top-1/2 -translate-y-1/2 w-1 h-9 rounded-r-full", accentBar)}/>
      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105", iconBg)}>
        <Icon className="w-5 h-5"/>
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium text-slate-500 truncate">{label}</p>
        <h3 className="text-xl font-bold text-slate-900 tracking-tight mt-0.5">{value}</h3>
      </div>
    </Link>
  </motion.div>);
