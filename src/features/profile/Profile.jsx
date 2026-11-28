import React, { useContext, useState } from "react";
import { Lock, LogOut, Send } from "lucide-react";
import { supabase } from "@/src/lib/supabase";
import { useProfile } from "@/src/features/profile/hooks/useProfile";
import { useUser } from "@/src/hooks/useUser";
import { ProfileHeader } from "./components/ProfileHeader";
import { MessageAlert } from "./components/MessageAlert";
import { UpdatePasswordForm } from "./components/UpdatePasswordForm";
import { UpdateTelegramForm } from "./components/UpdateTelegramForm";
import { ToastContext } from "../../context/ToastContext";
export const Profile = () => {
    const { newPassword, setNewPassword, currentPassword, setCurrentPassword, message, loading, handleUpdatePassword, } = useProfile();
    const { userProfile } = useUser();
    const { showToast } = useContext(ToastContext);
    const [telegramConnected, setTelegramConnected] = useState(false);
    const displayName = userProfile?.full_name || "Tutor";
    const displayEmail = userProfile?.email || "";
    const avatarUrl = userProfile?.avatar_url || null;
    const initial = displayName.charAt(0).toUpperCase();
    const [loggingOut, setLoggingOut] = useState(false);

    const handleLogOut = async () => {
      setLoggingOut(true);
      try {
        await supabase.auth.signOut();
      } catch (error) {
        console.error("Error signing out:", error);
        setLoggingOut(false);
      }
    };
    return (<div className="space-y-4 lg:h-[calc(100vh-3rem)] lg:flex lg:flex-col lg:overflow-hidden">
      <div className="shrink-0">
        <ProfileHeader />
      </div>

      <MessageAlert message={message}/>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch shrink-0">
        <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
          <div className="h-16 bg-gradient-to-r from-indigo-600 via-indigo-500 to-blue-500 shrink-0"/>
          <div className="px-5 pb-5 text-center flex-1 flex flex-col justify-between">
            <div>
              <div className="-mt-8 mx-auto w-16 h-16 rounded-2xl bg-white p-1 shadow-md border border-slate-100">
                {avatarUrl ? (<img src={avatarUrl} alt={displayName} className="w-full h-full rounded-xl object-cover" referrerPolicy="no-referrer"/>) : (<div className="w-full h-full rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-xl font-bold">
                    {initial}
                  </div>)}
              </div>

              <h2 className="text-base font-bold text-slate-900 mt-2.5 truncate">{displayName}</h2>
              {displayEmail && (<p className="text-xs text-slate-500 truncate mt-0.5">{displayEmail}</p>)}
              <span className="inline-block mt-1.5 px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-600 text-[11px] font-semibold">
                Tutor
              </span>
            </div>

            <div className="mt-4 space-y-2 text-left">
              <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50/80 border border-slate-100">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                    <Send className="w-3.5 h-3.5"/>
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] text-slate-400 font-medium leading-tight">Telegram</p>
                    <p className="text-xs font-semibold text-slate-800 truncate">Notifications</p>
                  </div>
                </div>
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold shrink-0 ${telegramConnected
            ? "bg-emerald-50 text-emerald-600"
            : "bg-slate-100 text-slate-500"}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${telegramConnected ? "bg-emerald-500" : "bg-slate-400"}`}/>
                  {telegramConnected ? "Connected" : "Not set"}
                </span>
              </div>

              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-50/80 border border-slate-100">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Lock className="w-3.5 h-3.5"/>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-medium leading-tight">Password</p>
                  <p className="text-xs font-semibold text-slate-800">Protected</p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleLogOut}
                disabled={loggingOut}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-xs font-semibold transition-all border border-red-100 active:scale-95 disabled:opacity-50 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>{loggingOut ? "Logging out..." : "Log Out"}</span>
              </button>
            </div>
          </div>
        </aside>

        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <UpdateTelegramForm showToast={showToast} onStatusChange={setTelegramConnected}/>
        </div>
      </div>

      <div className="w-full bg-white rounded-2xl border border-slate-100 shadow-sm p-5 shrink-0">
        <UpdatePasswordForm newPassword={newPassword} setNewPassword={setNewPassword} currentPassword={currentPassword} setCurrentPassword={setCurrentPassword} onSubmit={handleUpdatePassword} loading={loading}/>
      </div>
    </div>);
};
export default Profile;
