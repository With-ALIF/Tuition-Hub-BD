import { TELEGRAM_BOT_TOKEN, getTutorSettings } from "./settings";
export const sendTelegramMessage = async (chatId, message, options = {}) => {
    if (!chatId || !chatId.trim())
        return false;
    try {
        const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
        const payload = {
            chat_id: chatId.trim(),
            text: message,
            parse_mode: "HTML"
        };
        if (options?.disableWebPagePreview) {
            payload.disable_web_page_preview = true;
        }
        if (options?.replyMarkup) {
            payload.reply_markup = options.replyMarkup;
        }
        const response = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });
        if (!response.ok) {
            console.error("Telegram Send Error response:", await response.text());
            return false;
        }
        return true;
    }
    catch (err) {
        console.error("Telegram Send Exception:", err);
        return false;
    }
};
/**
 * Helper to dispatch to both Student (if chat ID exists) and Tutor (if settings chat ID exists)
 */
export const dispatchNotification = async (studentTelegramChatId, message, options = {}) => {
    // Always notify student if chat id matches
    if (studentTelegramChatId && studentTelegramChatId.trim()) {
        await sendTelegramMessage(studentTelegramChatId, message, options);
    }
    // Also notify tutor if they have configured their chat ID
    const tutorSettings = await getTutorSettings();
    if (tutorSettings?.telegram_chat_id && tutorSettings.telegram_chat_id.trim() !== studentTelegramChatId?.trim()) {
        await sendTelegramMessage(tutorSettings.telegram_chat_id, message, options);
    }
};
