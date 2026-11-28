import React, { useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { cn } from "../../../lib/utils";
export const UpdatePasswordForm = ({ newPassword, setNewPassword, currentPassword, setCurrentPassword, onSubmit, loading, }) => {
    const [showNew, setShowNew] = useState(false);
    const [showCurrent, setShowCurrent] = useState(false);
    const hasMinLength = newPassword.length >= 8;
    const hasNumber = /\d/.test(newPassword);
    const hasSymbol = /[^A-Za-z0-9]/.test(newPassword);
    const hasUpperOrLower = /[a-z]/.test(newPassword) && /[A-Z]/.test(newPassword);
    const score = (newPassword.length > 0 ? 1 : 0) +
        (hasMinLength ? 1 : 0) +
        (hasNumber ? 1 : 0) +
        (hasSymbol || hasUpperOrLower ? 1 : 0);
    const strengthLabel = score <= 1 ? "Weak" : score === 2 ? "Fair" : score === 3 ? "Good" : "Strong";
    const barColor = score <= 1
        ? "bg-red-500"
        : score === 2
            ? "bg-amber-500"
            : score === 3
                ? "bg-indigo-500"
                : "bg-emerald-500";
    const labelColor = score <= 1
        ? "text-red-500"
        : score === 2
            ? "text-amber-600"
            : score === 3
                ? "text-indigo-600"
                : "text-emerald-600";
    return (<form onSubmit={onSubmit} className="space-y-3">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
            <Lock className="w-4 h-4"/>
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900">Change password</h2>
            <p className="text-xs text-slate-400">Use a strong password you don&apos;t use elsewhere.</p>
          </div>
        </div>

        <button type="submit" disabled={loading} className="px-5 py-2 bg-emerald-600 text-white text-xs font-semibold rounded-xl hover:bg-emerald-700 transition-all disabled:opacity-50 shadow-xs cursor-pointer">
          {loading ? "Updating..." : "Update Password"}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-700 block">New Password</label>
          <div className="relative">
            <input type={showNew ? "text" : "password"} placeholder="Enter new password" className="w-full pl-3.5 pr-10 py-2.5 text-sm bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-800 transition-all" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required minLength={6}/>
            <button type="button" onClick={() => setShowNew(!showNew)} aria-label={showNew ? "Hide new password" : "Show new password"} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer">
              {showNew ? <EyeOff className="w-4 h-4"/> : <Eye className="w-4 h-4"/>}
            </button>
          </div>

          <div className="space-y-1.5 pt-1">
            <div className="grid grid-cols-4 gap-1.5">
              {[1, 2, 3, 4].map((step) => (<div key={step} className={cn("h-1 rounded-full transition-colors", newPassword.length > 0 && score >= step ? barColor : "bg-slate-200")}/>))}
            </div>
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-slate-400">Password strength</span>
              {newPassword.length > 0 && (<span className={cn("font-semibold", labelColor)}>{strengthLabel}</span>)}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-700 block">Current Password</label>
          <div className="relative">
            <input type={showCurrent ? "text" : "password"} placeholder="Required to confirm changes" className="w-full pl-3.5 pr-10 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-800 transition-all" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} required/>
            <button type="button" onClick={() => setShowCurrent(!showCurrent)} aria-label={showCurrent ? "Hide current password" : "Show current password"} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer">
              {showCurrent ? <EyeOff className="w-4 h-4"/> : <Eye className="w-4 h-4"/>}
            </button>
          </div>
        </div>
      </div>
    </form>);
};
