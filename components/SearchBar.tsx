"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
    resultCount: number;
}

export default function SearchBar({ value, onChange, resultCount }: SearchBarProps) {
    const [isFocused, setIsFocused] = useState(false);
    const [debouncedShowing, setDebouncedShowing] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (value.length > 0) {
            setDebouncedShowing(true);
        } else {
            const timer = setTimeout(() => setDebouncedShowing(false), 200);
            return () => clearTimeout(timer);
        }
    }, [value]);

    return (
        <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative mb-6"
        >
            <div
                className={`relative flex items-center gap-3 px-4 py-3.5 rounded-2xl border transition-all duration-300 ${isFocused
                        ? "bg-white/10 border-primary/40 shadow-lg shadow-primary/10"
                        : "bg-secondary/30 border-white/5 hover:border-white/10"
                    }`}
            >
                {/* Search Icon */}
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`shrink-0 transition-colors duration-200 ${isFocused ? "text-primary" : "text-muted-foreground"
                        }`}
                >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                </svg>

                <input
                    ref={inputRef}
                    type="text"
                    placeholder="Search for dishes..."
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground text-sm font-medium"
                />

                {/* Clear button */}
                <AnimatePresence>
                    {value.length > 0 && (
                        <motion.button
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            onClick={() => {
                                onChange("");
                                inputRef.current?.focus();
                            }}
                            className="p-1 rounded-full hover:bg-white/10 transition-colors text-muted-foreground hover:text-foreground"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M18 6 6 18" />
                                <path d="m6 6 12 12" />
                            </svg>
                        </motion.button>
                    )}
                </AnimatePresence>
            </div>

            {/* Result count */}
            <AnimatePresence>
                {debouncedShowing && value.length > 0 && (
                    <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="text-xs text-muted-foreground mt-2 ml-1"
                    >
                        {resultCount} {resultCount === 1 ? "result" : "results"} found
                    </motion.p>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
