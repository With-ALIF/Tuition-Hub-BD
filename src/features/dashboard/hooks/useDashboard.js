import { useState, useEffect, useContext } from "react";
import { ToastContext } from "../../../context/ToastContext";
import { fetchDashboardData } from "../services/dashboardService";
import { supabase } from "../../../lib/supabase";
export const useDashboard = () => {
    const { showToast } = useContext(ToastContext);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        let isActive = true;
        let loadedUserId = null;
        const loadStats = async (userId) => {
            if (!isActive || loadedUserId === userId)
                return;
            loadedUserId = userId;
            setLoading(true);
            try {
                const data = await fetchDashboardData();
                if (isActive)
                    setStats(data);
            }
            catch (error) {
                console.error("Error fetching stats:", error);
            }
            finally {
                if (isActive)
                    setLoading(false);
            }
        };
        const { data: { subscription: authListener } } = supabase.auth.onAuthStateChange((event, session) => {
            if (event === "TOKEN_REFRESHED")
                return;
            if (session?.user && isActive) {
                loadStats(session.user.id);
            }
            else if (!session && isActive) {
                loadedUserId = null;
                setStats(null);
                setLoading(false);
            }
        });
        supabase.auth.getSession().then(({ data: { session } }) => {
            if (session?.user && isActive) {
                loadStats(session.user.id);
            }
            else if (!session && isActive) {
                setLoading(false);
            }
        });
        return () => {
            isActive = false;
            authListener.unsubscribe();
        };
    }, []);
    return { stats, loading };
};
