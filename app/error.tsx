"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error("Application error:", error);
    }, [error]);

    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground items-center justify-center p-6">
            <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-destructive/10 via-background to-background pointer-events-none -z-10" />

            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="glass-card max-w-md w-full p-10 rounded-2xl flex flex-col items-center text-center"
            >
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.15, type: "spring", stiffness: 260, damping: 20 }}
                    className="w-20 h-20 rounded-full bg-destructive/20 text-destructive flex items-center justify-center mb-6 ring-1 ring-destructive/40"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                </motion.div>

                <h1 className="text-2xl font-bold mb-3">Something went wrong</h1>
                <p className="text-muted-foreground mb-8 leading-relaxed text-sm">
                    An unexpected error occurred. Don&apos;t worry — your cart is safe. Try again or head back to the menu.
                </p>

                <div className="flex gap-3 w-full">
                    <button
                        onClick={reset}
                        className="flex-1 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
                    >
                        Try Again
                    </button>
                    <Link
                        href="/"
                        className="flex-1 py-3 rounded-xl bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/80 transition-colors text-center"
                    >
                        Go Home
                    </Link>
                </div>

                {error.digest && (
                    <p className="mt-6 text-xs text-muted-foreground/50 font-mono">
                        Error ID: {error.digest}
                    </p>
                )}
            </motion.div>
        </div>
    );
}
