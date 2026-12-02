"use client";
import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";

/**
 * Tracks the current Supabase auth session and provides a sign-out handler.
 */
export function useAuthSession() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
            setUser(session?.user ?? null);
        });
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
        });
        return () => subscription.unsubscribe();
    }, []);

    const handleSignOut = async () => {
        try {
            await supabase.auth.signOut();
        }
        catch (error) {
            console.error("Error signing out:", error);
        }
    };

    return { user, isAuthenticated: !!user, handleSignOut };
}
