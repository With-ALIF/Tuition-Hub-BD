"use client";
import React from "react";
import { AlertCircle } from "lucide-react";
import { motion } from "motion/react";
import { useAuth } from "@/src/features/auth/hooks/useAuth";
import { LoginHeader } from "@/src/features/auth/components/LoginHeader";
import { LoginForm } from "@/src/features/auth/components/LoginForm";
export const Login = () => {
    const { email, setEmail, fullName, setFullName, password, setPassword, isSignUp, setIsSignUp, error, handleEmailAuth, handleGoogleAuth, loading, googleLoading, } = useAuth();
    return (<div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 relative overflow-hidden">

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-500/15 rounded-full blur-[120px]"/>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]"/>
      </div>

      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="max-w-[420px] w-full bg-white rounded-3xl shadow-2xl border border-slate-200/80 overflow-hidden relative z-10">
        <LoginHeader isSignUp={isSignUp}/>

        <div className="px-8 pb-8">
          {error && (<div className="flex items-start gap-2.5 p-3 mb-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-medium">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5"/>
              <span>{error}</span>
            </div>)}

          <LoginForm email={email} setEmail={setEmail} fullName={fullName} setFullName={setFullName} password={password} setPassword={setPassword} isSignUp={isSignUp} onSubmit={handleEmailAuth} loading={loading} disabled={googleLoading}/>

          <div className="relative my-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200"/>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-3 bg-white text-slate-400 font-medium">
                or
              </span>
            </div>
          </div>

          <button type="button" onClick={handleGoogleAuth} disabled={googleLoading || loading} className="w-full flex items-center justify-center gap-3 py-2.5 px-4 bg-white hover:bg-slate-50 active:scale-[0.99] text-slate-700 text-sm font-semibold rounded-xl border border-slate-200 shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer">
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.54-5.17 3.54-8.97z"/>
              <path fill="#34A853" d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96h-3.98v3.14C3.515 21.3 7.565 24 12.255 24z"/>
              <path fill="#FBBC05" d="M5.535 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62h-3.98a11.78 11.78 0 0 0 0 10.76l3.98-3.14z"/>
              <path fill="#EA4335" d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0 7.565 0 3.515 2.7 1.555 6.62l3.98 3.14c.95-2.85 3.6-4.96 6.72-4.96z"/>
            </svg>
            <span>{googleLoading ? "Connecting to Google..." : "Continue with Google"}</span>
          </button>

          <p className="mt-6 text-center text-xs text-slate-500">
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
            <button type="button" onClick={() => setIsSignUp(!isSignUp)} className="font-semibold text-indigo-600 hover:text-indigo-500 transition-colors cursor-pointer">
              {isSignUp ? "Sign In" : "Sign Up"}
            </button>
          </p>
        </div>
      </motion.div>
    </div>);
};
export default Login;
