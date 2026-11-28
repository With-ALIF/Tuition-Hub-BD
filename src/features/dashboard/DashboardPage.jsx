import React from "react";
import { useDashboard } from "@/src/features/dashboard/hooks/useDashboard";
import { StatsCards } from "./components/StatsCards";
import { RecentAttendance } from "./components/RecentAttendance";
import { DueFees } from "./components/DueFees";
import { UpcomingClasses } from "../routine/components/UpcomingClasses";
export default function DashboardPage() {
    const { stats, loading } = useDashboard();
    if (loading) {
        return (<div className="animate-pulse space-y-4">
        <div className="h-14 bg-slate-200 rounded-2xl w-full"/>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (<div key={i} className="h-20 bg-slate-200 rounded-2xl"/>))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-5 h-72 bg-slate-200 rounded-2xl"/>
          <div className="lg:col-span-7 h-72 bg-slate-200 rounded-2xl"/>
        </div>
      </div>);
    }
    return (<div className="space-y-4 lg:h-[calc(100vh-3rem)] lg:flex lg:flex-col lg:overflow-hidden">
      <header className="shrink-0">
        <h1 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
          Dashboard Overview
        </h1>
        <p className="text-slate-500 mt-0.5 text-xs md:text-sm">
          Welcome back! Here&apos;s a quick summary of what&apos;s happening in your tuition center today.
        </p>
      </header>

      <div className="shrink-0">
        <StatsCards stats={stats}/>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:flex-1 lg:min-h-0">
        <div className="lg:col-span-5 flex flex-col gap-4 lg:h-full lg:min-h-0">
          <div className="lg:flex-1 lg:min-h-0">
            <UpcomingClasses />
          </div>
          <div className="lg:flex-1 lg:min-h-0">
            <DueFees fees={stats?.upcomingFees || []}/>
          </div>
        </div>
        <div className="lg:col-span-7 lg:h-full lg:min-h-0">
          <RecentAttendance activity={stats?.recentActivity || []}/>
        </div>
      </div>
    </div>);
}
