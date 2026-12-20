import { supabase } from "../../lib/supabase";
export const TELEGRAM_BOT_TOKEN = (process.env.TELEGRAM_BOT_TOKEN ||
    process.env.VITE_TELEGRAM_BOT_TOKEN ||
    process.env.NEXT_PUBLIC_TELEGRAM_BOT_TOKEN ||
    "").trim();
export const getTutorSettings = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user)
        return null;
    try {
        const { data, error } = await supabase
            .from("user_telegram")
            .select("user_id, telegram_chat_id")
            .eq("user_id", user.id)
            .maybeSingle();
        if (error)
            return null;
        return {
            id: user.id,
            telegram_chat_id: data?.telegram_chat_id ? data.telegram_chat_id.toString() : ""
        };
    }
    catch (error) {
        console.warn("Error getting tutor settings from user_telegram table:", error);
        return null;
    }
};
export const saveTutorSettings = async (telegramChatId) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user)
        throw new Error("Not authenticated");
    const chatId = telegramChatId.trim();
    const chatIdParsed = parseInt(chatId, 10);
    if (isNaN(chatIdParsed)) {
        throw new Error("Telegram Chat ID must be a valid number.");
    }
    try {
        const { error } = await supabase
            .from("user_telegram")
            .upsert({
            user_id: user.id,
            telegram_chat_id: chatIdParsed,
            updated_at: new Date().toISOString()
        }, {
            onConflict: "user_id"
        });
        if (error)
            throw error;
    }
    catch (error) {
        console.error("Save failure in user_telegram table:", error);
        throw new Error(`Failed to save settings: ${error.message || "Database error"}`);
    }
};
