import { useState, useEffect } from "react";
import { supabase } from "../../../lib/supabase";
export const useAttendanceHistory = (studentId, activeTab) => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(false);
    useEffect(() => {
        if (!studentId)
            return;
        if (activeTab && activeTab !== 'history')
            return;
        const fetchHistory = async () => {
            setLoading(true);
            try {
                const { data: { user } } = await supabase.auth.getUser();
                if (!user)
                    return;
                const { data, error } = await supabase
                    .from("tution_attendance")
                    .select("*")
                    .eq("user_id", user.id)
                    .eq("student_id", studentId)
                    .order("date", { ascending: false });
                if (error)
                    throw error;
                setHistory(data);
            }
            catch (err) {
                console.error("Error fetching student history:", err);
            }
            finally {
                setLoading(false);
            }
        };
        fetchHistory();
    }, [studentId, activeTab]);
    return { history, loading };
};
