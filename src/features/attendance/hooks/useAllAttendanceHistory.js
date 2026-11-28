import { useState, useEffect } from "react";
import { supabase } from "../../../lib/supabase";
export const useAllAttendanceHistory = (activeTab) => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(false);
    useEffect(() => {
        if (activeTab && activeTab !== 'calendar')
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
                    .order("date", { ascending: false });
                if (error)
                    throw error;
                setHistory(data);
            }
            catch (err) {
                console.error("Error fetching all attendance history:", err);
            }
            finally {
                setLoading(false);
            }
        };
        fetchHistory();
    }, [activeTab]);
    return { history, loading };
};
