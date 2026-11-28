import React from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { motion } from "motion/react";
import { FeeItem } from "./FeeItem";
export const DueFees = ({ fees }) => (<motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden h-full flex flex-col">
    <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between shrink-0">
      <h2 className="text-sm font-bold text-slate-900">Due fees</h2>
      <Link href="/fees" className="text-xs font-semibold text-indigo-600 hover:text-indigo-700">
        Manage fees
      </Link>
    </div>
    <div className="p-4 flex-1 overflow-y-auto flex flex-col justify-center">
      {fees.length ? (<div className="space-y-3 my-auto">
          {fees.map((fee, idx) => (<FeeItem key={idx} fee={fee}/>))}
        </div>) : (<div className="py-4 flex flex-col items-center justify-center text-center">
          <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-2.5">
            <Check className="w-4 h-4 stroke-[2.5]"/>
          </div>
          <p className="text-xs font-medium text-slate-500">No pending fees</p>
        </div>)}
    </div>
  </motion.div>);
