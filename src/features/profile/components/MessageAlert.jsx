import React from "react";
import { CheckCircle, AlertCircle } from "lucide-react";
export const MessageAlert = ({ message }) => {
    if (!message)
        return null;
    return (<div className={`flex items-center gap-3 px-4 py-3 rounded-xl border ${message.type === 'success' ? 'bg-emerald-50 border-emerald-100 text-emerald-800' : 'bg-red-50 border-red-100 text-red-800'}`}>
      {message.type === 'success' ? <CheckCircle className="w-5 h-5"/> : <AlertCircle className="w-5 h-5"/>}
      <p className="text-sm font-semibold">{message.text}</p>
    </div>);
};
