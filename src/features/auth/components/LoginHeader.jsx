import React from "react";
import Logo from "../../../components/Logo";
export const LoginHeader = ({ isSignUp }) => {
    return (<div className="px-8 pt-8 pb-5 text-center">
      <div className="inline-flex items-center justify-center px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200/70 mb-5">
        <Logo />
      </div>
      <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
        {isSignUp ? "Create your account" : "Welcome back"}
      </h1>
      <p className="text-sm text-slate-500 mt-1.5">
        {isSignUp
            ? "Start managing your students, attendance, and fees"
            : "Sign in to manage your tuition center"}
      </p>
    </div>);
};
