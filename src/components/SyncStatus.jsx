import React, { useState, useEffect } from 'react';
import { WifiOff, RefreshCw, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';
export default function SyncStatus() {
    const [isOnline, setIsOnline] = useState(navigator.onLine);
    const [showSyncSuccess, setShowSyncSuccess] = useState(false);
    useEffect(() => {
        const handleOnline = () => {
            setIsOnline(true);
            setShowSyncSuccess(true);
            setTimeout(() => setShowSyncSuccess(false), 5000);
        };
        const handleOffline = () => {
            setIsOnline(false);
            setShowSyncSuccess(false);
        };
        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);
        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);
    if (isOnline && !showSyncSuccess)
        return null;
    return (<div className={cn("fixed top-4 left-1/2 -translate-x-1/2 z-[100] px-4 py-2 rounded-full shadow-lg border flex items-center gap-3 transition-all duration-500 animate-in fade-in slide-in-from-top-4", isOnline
            ? "bg-emerald-50 border-emerald-100 text-emerald-700"
            : "bg-amber-50 border-amber-100 text-amber-700")}>
      {isOnline ? (<>
          <CheckCircle2 className="w-4 h-4 animate-bounce"/>
          <span className="text-xs font-bold uppercase tracking-wider">Back Online • Data Synced</span>
        </>) : (<>
          <WifiOff className="w-4 h-4 animate-pulse"/>
          <span className="text-xs font-bold uppercase tracking-wider">Offline Mode • Working Offline</span>
          <RefreshCw className="w-3.5 h-3.5 opacity-50"/>
        </>)}
    </div>);
}
