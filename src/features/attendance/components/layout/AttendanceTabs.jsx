import React from "react";
import { UserCheck, History, BarChart3, CalendarDays } from "lucide-react";
import { cn } from "../../../../lib/utils";
export const AttendanceTabs = ({ activeTab, setActiveTab }) => {
    const tabs = [
        { id: 'mark', label: 'Mark Attendance', icon: UserCheck },
        { id: 'history', label: 'History', icon: History },
        { id: 'calendar', label: 'Monthly Calendar', icon: CalendarDays },
        { id: 'report', label: 'Summary Report', icon: BarChart3 },
    ];
    return (<div className="flex items-center gap-2 p-1.5 bg-slate-100/50 rounded-3xl w-fit border border-slate-200/40">
      {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (<button key={tab.id} onClick={() => setActiveTab(tab.id)} className={cn("flex items-center gap-3 px-4 py-3 sm:px-6 rounded-2xl text-xs font-bold transition-all", isActive
                    ? "bg-white text-slate-900 shadow-sm border border-slate-200/60"
                    : "text-slate-400 hover:text-slate-600")}>
            <Icon className={cn("w-4 h-4", isActive ? "text-indigo-600" : "text-slate-400")}/>
            <span className="hidden sm:inline">{tab.label}</span>
          </button>);
        })}
    </div>);
};
