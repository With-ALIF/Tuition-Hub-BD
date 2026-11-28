import React from "react";
export default function Logo({ className = "" }) {
    return (<div className={`flex items-center gap-2.5 ${className}`}>
      <img src="/icon.svg" alt="Tuition BD" className="w-9 h-9 rounded-xl shadow-sm shrink-0"/>
      <span className="text-lg font-black tracking-tight text-slate-900 whitespace-nowrap">
        Tuition <span className="text-indigo-600">BD</span>
      </span>
    </div>);
}
