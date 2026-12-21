import React, { useState, useEffect } from "react";
import { AlertCircle, Check, CheckCircle2, Copy, ExternalLink, MessageSquare, Send, X, } from "lucide-react";
import { getTutorSettings, saveTutorSettings, sendTelegramMessage, } from "@/src/utils/telegramService";
export const UpdateTelegramForm = ({ showToast, onStatusChange, }) => {
    const [chatId, setChatId] = useState("");
    const [loading, setLoading] = useState(false);
    const [testing, setTesting] = useState(false);
    const [copied, setCopied] = useState(false);
    const [testModal, setTestModal] = useState(null);
    useEffect(() => {
        const loadSettings = async () => {
            const settings = await getTutorSettings();
            if (settings?.telegram_chat_id) {
                setChatId(settings.telegram_chat_id);
                onStatusChange?.(true);
            }
            else {
                onStatusChange?.(false);
            }
        };
        loadSettings();
    }, [onStatusChange]);
    const handleCopy = async () => {
        if (!chatId.trim())
            return;
        try {
            await navigator.clipboard.writeText(chatId.trim());
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        }
        catch {
            // ignore clipboard errors
        }
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await saveTutorSettings(chatId);
            onStatusChange?.(true);
            showToast("Telegram Chat ID updated successfully!", "success");
        }
        catch (err) {
            console.error(err);
            showToast("Failed to update Telegram Chat ID", "error");
        }
        finally {
            setLoading(false);
        }
    };
    const handleTestNotification = async () => {
        if (!chatId.trim()) {
            showToast("Please enter a valid Chat ID first", "error");
            return;
        }
        setTesting(true);
        try {
            const testMsg = `
<b>Tuition BD — Notification Connected</b>

Your Telegram account is now linked and ready to receive real-time alerts.

<b>Status:</b> Active
<b>Enabled Alerts:</b>
• Daily class attendance updates
• Missing class reminders (11:59 PM BST)
• Student vacation mode alerts
• Student admission confirmations
• Tuition fee payments &amp; receipts

<i>This is an automated verification message from Tuition BD.</i>
`.trim();
            const success = await sendTelegramMessage(chatId, testMsg);
            if (success) {
                setTestModal({
                    type: "success",
                    title: "Test Notification Sent",
                    description: "Your Telegram notification is working properly. Please check your Telegram app for the verification message from Alif Hub.",
                });
            }
            else {
                setTestModal({
                    type: "error",
                    title: "Unable to Send Notification",
                    description: "Please verify your Chat ID is correct and make sure you have clicked Start in the Alif Hub Telegram bot before testing.",
                });
            }
        }
        catch {
            setTestModal({
                type: "error",
                title: "Notification Test Failed",
                description: "Something went wrong while connecting to Telegram. Please verify your network and try again.",
            });
        }
        finally {
            setTesting(false);
        }
    };
    return (<div className="space-y-3">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
          <MessageSquare className="w-4 h-4"/>
        </div>
        <div>
          <h2 className="text-sm font-bold text-slate-900">Telegram notifications</h2>
          <p className="text-xs text-slate-400">Get alerts on Telegram.</p>
        </div>
      </div>

      <div className="bg-slate-50/80 p-3.5 border border-slate-100 rounded-2xl text-xs text-slate-600 space-y-2">
        <p className="font-bold text-slate-800">How to connect with your Telegram bot</p>
        <ol className="space-y-1.5">
          <li className="flex items-start gap-2.5">
            <span className="w-5 h-5 rounded-full bg-indigo-50 text-indigo-600 font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
              1
            </span>
            <span className="leading-relaxed">
              Go to Telegram and search for{" "}
              <code className="px-1.5 py-0.5 bg-white border border-slate-200 rounded-md font-semibold text-slate-800">
                @userinfobot
              </code>{" "}
              or{" "}
              <code className="px-1.5 py-0.5 bg-white border border-slate-200 rounded-md font-semibold text-slate-800">
                @raw_data_bot
              </code>
              .
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-5 h-5 rounded-full bg-indigo-50 text-indigo-600 font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
              2
            </span>
            <span className="leading-relaxed">
              Message them or use{" "}
              <code className="px-1.5 py-0.5 bg-white border border-slate-200 rounded-md font-semibold text-slate-800">
                /start
              </code>{" "}
              to get your unique <strong className="text-slate-800">Telegram Chat ID</strong> or{" "}
              <strong className="text-slate-800">User ID</strong>.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="w-5 h-5 rounded-full bg-indigo-50 text-indigo-600 font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
              3
            </span>
            <span className="leading-relaxed">
              Then connect with our official notifier bot:{" "}
              <a href="https://t.me/alifhub_bot" target="_blank" rel="noopener noreferrer" className="font-bold text-indigo-600 hover:text-indigo-700 underline underline-offset-2">
                Alif Hub (@alifhub_bot)
              </a>{" "}
              and click{" "}
              <code className="px-1.5 py-0.5 bg-white border border-slate-200 rounded-md font-semibold text-slate-800">
                Start
              </code>
              .
            </span>
          </li>
        </ol>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700">Tutor Telegram Chat ID</label>
          <div className="relative">
            <input type="text" placeholder="e.g. 12345678" className="w-full pl-4 pr-11 py-2.5 text-sm bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-800 transition-all" value={chatId} onChange={(e) => setChatId(e.target.value)} required/>
            <button type="button" onClick={handleCopy} aria-label="Copy Chat ID" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600 transition-colors cursor-pointer">
              {copied ? <Check className="w-4 h-4 text-emerald-600"/> : <Copy className="w-4 h-4"/>}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5">
          <button type="submit" disabled={loading} className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2.5 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-all disabled:opacity-50 text-xs shadow-xs whitespace-nowrap cursor-pointer">
            <Check className="w-3.5 h-3.5 shrink-0"/>
            <span>{loading ? "Saving..." : "Save Chat ID"}</span>
          </button>

          <button type="button" onClick={handleTestNotification} disabled={testing || !chatId.trim()} className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2.5 bg-slate-100 text-slate-700 font-semibold rounded-xl hover:bg-slate-200 transition-all disabled:opacity-50 text-xs whitespace-nowrap cursor-pointer">
            <Send className="w-3.5 h-3.5 shrink-0"/>
            <span className="sm:hidden">{testing ? "Testing..." : "Test message"}</span>
            <span className="hidden sm:inline">{testing ? "Testing..." : "Send test message"}</span>
          </button>
        </div>
      </form>

      {testModal && (<div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4" onClick={() => setTestModal(null)}>
          <div role="dialog" aria-modal="true" aria-labelledby="telegram-test-modal-title" className="w-full max-w-md rounded-3xl bg-white border border-slate-100 shadow-2xl p-6 space-y-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${testModal.type === "success"
                ? "bg-emerald-50 text-emerald-600"
                : "bg-red-50 text-red-600"}`}>
                  {testModal.type === "success" ? (<CheckCircle2 className="w-6 h-6"/>) : (<AlertCircle className="w-6 h-6"/>)}
                </div>
                <div>
                  <h3 id="telegram-test-modal-title" className="text-base font-bold text-slate-900">
                    {testModal.title}
                  </h3>
                  <p className="text-xs text-slate-400 font-medium">Telegram Integration Status</p>
                </div>
              </div>
              <button type="button" onClick={() => setTestModal(null)} aria-label="Close modal" className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer">
                <X className="w-4 h-4"/>
              </button>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">{testModal.description}</p>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              {testModal.type === "error" && (<a href="https://t.me/alifhub_bot" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-50 text-indigo-600 hover:bg-indigo-100 text-xs font-semibold transition-colors">
                  <span>Open Alif Hub Bot</span>
                  <ExternalLink className="w-3.5 h-3.5"/>
                </a>)}
              <button type="button" onClick={() => setTestModal(null)} className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors cursor-pointer">
                Got it
              </button>
            </div>
          </div>
        </div>)}
    </div>);
};
