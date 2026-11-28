import React from "react";
import { RoutineDayColumn } from "./RoutineDayColumn";
const days = ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
export const RoutineCalendar = ({ routines, students, onEdit, onDelete }) => {
    const groupedRoutines = routines.reduce((acc, r) => {
        const dayKey = (r.day.charAt(0).toUpperCase() + r.day.slice(1).toLowerCase());
        if (!acc[dayKey])
            acc[dayKey] = [];
        acc[dayKey].push(r);
        acc[dayKey].sort((a, b) => a.startTime.localeCompare(b.startTime));
        return acc;
    }, {});
    return (<div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-4 sm:gap-8">
      {days.map(day => (<RoutineDayColumn key={day} day={day} routines={groupedRoutines[day] || []} students={students} onEdit={onEdit} onDelete={onDelete}/>))}
    </div>);
};
