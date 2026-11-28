import React, { useState } from "react";
import { Eye, EyeOff, Lock, Mail, User } from "lucide-react";
export const LoginForm = ({ email, setEmail, fullName, setFullName, password, setPassword, isSignUp, onSubmit, loading, disabled, }) => {
    const [showPassword, setShowPassword] = useState(false);
    return (<form onSubmit={onSubmit} className="space-y-4">
      {isSignUp && (<div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5 text-left">
            Full Name
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"/>
            <input type="text" placeholder="Enter your full name" className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-slate-900 placeholder:text-slate-400" value={fullName} onChange={(e) => setFullName(e.target.value)} required={isSignUp}/>
          </div>
        </div>)}

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1.5 text-left">
          Email Address
        </label>
        <div className="relative">
          <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"/>
          <input type="email" placeholder="name@example.com" className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-slate-900 placeholder:text-slate-400" value={email} onChange={(e) => setEmail(e.target.value)} required/>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1.5 text-left">
          Password
        </label>
        <div className="relative">
          <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"/>
          <input type={showPassword ? "text" : "password"} placeholder="Enter your password" className="w-full pl-10 pr-11 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-slate-900 placeholder:text-slate-400" value={password} onChange={(e) => setPassword(e.target.value)} required/>
          <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
            {showPassword ? <EyeOff className="w-4 h-4"/> : <Eye className="w-4 h-4"/>}
          </button>
        </div>
      </div>

      <button type="submit" disabled={loading || disabled} className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-white text-sm font-semibold rounded-xl shadow-lg shadow-indigo-600/20 transition-all mt-1 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer">
        {loading ? "Processing..." : isSignUp ? "Create Account" : "Sign In"}
      </button>
    </form>);
};
