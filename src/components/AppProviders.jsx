"use client";
import React, { useState, useEffect, useCallback, useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ToastContext } from "../context/ToastContext";
import { supabase } from "../lib/supabase";
import { X, CheckCircle2, AlertCircle } from "lucide-react";
const PUBLIC_ROUTES = ["/login"];
export default function AppProviders({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [toast, setToast] = useState(null);
    const pathname = usePathname();
    const router = useRouter();
    const showToast = useCallback((message, type = "success") => {
        setToast({ message, type });
    }, []);
    const toastContextValue = useMemo(() => ({ showToast }), [showToast]);
    useEffect(() => {
        if (typeof window !== "undefined" && "serviceWorker" in navigator) {
            navigator.serviceWorker.getRegistrations().then((regs) => {
                regs.forEach((reg) => reg.unregister());
            });
            if ("caches" in window) {
                caches.keys().then((names) => {
                    names.forEach((name) => caches.delete(name));
                });
            }
        }
    }, []);
    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
            const nextUser = session?.user ?? null;
            setUser((prev) => (prev?.id === nextUser?.id ? prev : nextUser));
            setLoading(false);
        });
        const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
            if (event === "TOKEN_REFRESHED")
                return;
            const nextUser = session?.user ?? null;
            setUser((prev) => (prev?.id === nextUser?.id ? prev : nextUser));
            setLoading(false);
        });
        return () => subscription.unsubscribe();
    }, []);
    useEffect(() => {
        if (loading)
            return;
        const isPublic = PUBLIC_ROUTES.includes(pathname);
        if (!user && !isPublic) {
            router.replace("/login");
        }
        else if (user && pathname === "/login") {
            router.replace("/dashboard");
        }
    }, [user, loading, pathname, router]);
    if (loading) {
        return (<div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
      </div>);
    }
    const isPublic = PUBLIC_ROUTES.includes(pathname);
    if ((!user && !isPublic) || (user && pathname === "/login")) {
        return (<div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
      </div>);
    }
    return (<ToastContext.Provider value={toastContextValue}>
      {children}

      {toast && (<div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4" onClick={() => setToast(null)}>
          <div role="dialog" aria-modal="true" aria-labelledby="app-status-modal-title" className="w-full max-w-sm rounded-3xl bg-white border border-slate-100 shadow-2xl p-6 space-y-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${toast.type === "success"
                ? "bg-emerald-50 text-emerald-600"
                : "bg-red-50 text-red-600"}`}>
                  {toast.type === "success" ? (<CheckCircle2 className="w-6 h-6"/>) : (<AlertCircle className="w-6 h-6"/>)}
                </div>
                <div>
                  <h3 id="app-status-modal-title" className="text-base font-bold text-slate-900">
                    {toast.type === "success" ? "Success" : "Something Went Wrong"}
                  </h3>
                  <p className="text-xs text-slate-400 font-medium">
                    {toast.type === "success" ? "Action completed" : "Please review"}
                  </p>
                </div>
              </div>
              <button type="button" onClick={() => setToast(null)} aria-label="Close modal" className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer">
                <X className="w-4 h-4"/>
              </button>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">{toast.message}</p>

            <div className="flex justify-end pt-1">
              <button type="button" onClick={() => setToast(null)} className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors cursor-pointer">
                Got it
              </button>
            </div>
          </div>
        </div>)}
    </ToastContext.Provider>);
}
