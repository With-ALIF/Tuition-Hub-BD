"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginWithEmail, loginWithGoogle, signUpWithEmail } from "../services/authService";
export const useAuth = () => {
    const [email, setEmail] = useState("");
    const [fullName, setFullName] = useState("");
    const [password, setPassword] = useState("");
    const [isSignUp, setIsSignUp] = useState(false);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);
    const router = useRouter();
    const handleEmailAuth = async (e) => {
        e.preventDefault();
        setError(null);
        setLoading(true);
        try {
            if (isSignUp) {
                await signUpWithEmail(email, password, fullName);
            }
            else {
                await loginWithEmail(email, password);
            }
            router.push("/dashboard");
        }
        catch (err) {
            setError(err.message || "Authentication failed");
        }
        finally {
            setLoading(false);
        }
    };
    const handleGoogleAuth = async () => {
        setError(null);
        setGoogleLoading(true);
        try {
            await loginWithGoogle();
        }
        catch (err) {
            setError(err.message || "Google sign-in failed");
            setGoogleLoading(false);
        }
    };
    return {
        email,
        setEmail,
        fullName,
        setFullName,
        password,
        setPassword,
        isSignUp,
        setIsSignUp,
        error,
        handleEmailAuth,
        handleGoogleAuth,
        loading,
        googleLoading,
    };
};
