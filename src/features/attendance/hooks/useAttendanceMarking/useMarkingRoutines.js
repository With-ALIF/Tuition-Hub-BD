import { useState, useEffect, useMemo } from "react";
import { format, parseISO } from "date-fns";
import { fetchStudents } from "../../services/studentService";
import { buildRoutinesFromStudents } from "../../../../utils/studentRoutines";

export const useMarkingRoutines = (date) => {
    const [routines, setRoutines] = useState([]);
    useEffect(() => {
        let isActive = true;
        fetchStudents()
            .then((students) => {
            if (isActive) {
                setRoutines(buildRoutinesFromStudents(students));
            }
        })
            .catch((err) => console.error("Error deriving routines from students:", err));
        return () => {
            isActive = false;
        };
    }, []);
    const dayOfWeek = useMemo(() => {
        try {
            return format(parseISO(date), "EEEE");
        }
        catch {
            return "Sunday";
        }
    }, [date]);
    const activeRoutines = useMemo(() => {
        return routines
            .filter(r => r.day === dayOfWeek)
            .sort((a, b) => {
            const timeA = a.startTime || "00:00";
            const timeB = b.startTime || "00:00";
            return timeA.localeCompare(timeB);
        });
    }, [routines, dayOfWeek]);
    return { routines, activeRoutines, setRoutines };
};
