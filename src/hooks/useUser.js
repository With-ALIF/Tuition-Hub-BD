import { useState, useEffect } from "react";
import { supabase } from "@/src/lib/supabase";
export const useUser = () => {
    const [userProfile, setUserProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchProfile = async () => {
            const { data: { user }, } = await supabase.auth.getUser();
            if (!user) {
                setLoading(false);
                return;
            }
            const [userRes, telegramRes] = await Promise.all([
                supabase.from("users").select("*").eq("id", user.id).maybeSingle(),
                supabase.from("user_telegram").select("telegram_chat_id").eq("user_id", user.id).maybeSingle(),
            ]);
            const meta = user.user_metadata || {};
            const fallbackName = meta.full_name || meta.name || user.email?.split("@")[0] || "Tutor";
            const fallbackAvatar = meta.avatar_url || meta.picture || null;
            setUserProfile({
                id: user.id,
                full_name: userRes.data?.full_name || fallbackName,
                email: userRes.data?.email || user.email || null,
                avatar_url: userRes.data?.avatar_url || fallbackAvatar,
                phone_number: userRes.data?.phone_number || null,
                telegram_chat_id: telegramRes.data?.telegram_chat_id
                    ? telegramRes.data.telegram_chat_id.toString()
                    : null,
            });
            setLoading(false);
        };
        fetchProfile();
    }, []);
    return { userProfile, loading };
};
