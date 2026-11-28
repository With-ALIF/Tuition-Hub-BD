import React from "react";
import { AttendanceHeader } from "./AttendanceHeader";
import { AttendanceTabs } from "./AttendanceTabs";
export const AttendanceLayout = ({ activeTab, setActiveTab, children }) => {
    return (<div className="space-y-6">
      <AttendanceHeader />
      <AttendanceTabs activeTab={activeTab} setActiveTab={setActiveTab}/>
      <div className="min-h-[500px]">
        {children}
      </div>
    </div>);
};
