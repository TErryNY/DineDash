"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

interface FormData {
    restaurantName: string;
    ownerName: string;
    phone: string;
    email: string;
    location: string;
    cuisineType: string;
    description: string;
}

const initialForm: FormData = {
    restaurantName: "",
    ownerName: "",
    phone: "",
    email: "",
    location: "",
    cuisineType: "",
    description: "",
};

const cuisineOptions = [
    "Traditional Zambian",
    "Grills & BBQ",
    "Seafood",
    "Fast Food",
    "Café & Bakery",
    "International",
    "Fusion",
    "Other",
];

export default function RegisterPage() {
    const router = useRouter();
    const [form, setForm] = useState<FormData>(initialForm);
    const [submitted, setSubmitted] = useState(false);
    const [errors, setErrors] = useState<Partial<FormData>>({});

    const handleChange = (field: keyof FormData, value: string) => {
        setForm((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: undefined }));
        }
    };

    const validate = (): boolean => {
        const newErrors: Partial<FormData> = {};
        if (!form.restaurantName.trim()) newErrors.restaurantName = "Required";
        if (!form.ownerName.trim()) newErrors.ownerName = "Required";
        if (!form.phone.trim()) newErrors.phone = "Required";
        if (!form.email.trim()) {
            newErrors.email = "Required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            newErrors.email = "Invalid email";
        }
        if (!form.location.trim()) newErrors.location = "Required";
        if (!form.cuisineType) newErrors.cuisineType = "Required";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;

        // In production this would POST to an API
        console.log("Restaurant registration:", form);
        setSubmitted(true);
        toast.success("Application submitted successfully!");
    };

    if (submitted) {
        return (
            <div className="flex flex-col min-h-screen bg-background text-foreground relative overflow-hidden">
                <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none -z-10" />
                <div className="flex flex-col items-center justify-center flex-1 p-6">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="glass-card max-w-md w-full p-10 rounded-2xl flex flex-col items-center text-center shadow-2xl"
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2, type: "spring" }}
                            className="w-20 h-20 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mb-6 ring-1 ring-green-500/50"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                        </motion.div>
                        <h1 className="text-2xl font-bold mb-2">Application Received!</h1>
                        <p className="text-muted-foreground mb-6 leading-relaxed">
                            Thank you, <span className="font-semibold text-foreground">{form.ownerName}</span>. We&apos;ve received the application for <span className="font-semibold text-primary">{form.restaurantName}</span>. Our team will review it and get back to you within 48 hours.
                        </p>
                        <button
                            onClick={() => router.push("/")}
                            className="px-6 py-2.5 rounded-full bg-primary text-white font-semibold text-sm hover:bg-primary/90 transition-colors"
                        >
                            ← Back to Menu
                        </button>
                    </motion.div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground relative">
            <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none -z-10" />

            {/* Header */}
            <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-xl border-b border-white/5 py-4">
                <div className="container mx-auto px-5 flex items-center gap-4">
                    <button
                        onClick={() => router.push("/")}
                        className="p-2 rounded-full hover:bg-white/10 transition-colors text-muted-foreground hover:text-foreground"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m12 19-7-7 7-7" /><path d="M19 12H5" />
                        </svg>
                    </button>
                    <div>
                        <h1 className="text-lg font-bold leading-none">Add Your Restaurant</h1>
                        <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest mt-0.5">
                            Partner With Us
                        </p>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-6 flex-1 max-w-lg">
                {/* Intro */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8 p-5 rounded-2xl bg-primary/5 border border-primary/10"
                >
                    <h2 className="text-lg font-bold mb-2">Join DineDash 🇿🇲</h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                        Get your restaurant on Zambia&apos;s food delivery platform. We handle the tech, you handle the food. Simple 5% service fee on each order.
                    </p>
                </motion.div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                    <InputField
                        label="Restaurant Name"
                        value={form.restaurantName}
                        onChange={(v) => handleChange("restaurantName", v)}
                        error={errors.restaurantName}
                        placeholder="e.g. Mama's Kitchen"
                    />
                    <InputField
                        label="Owner / Manager Name"
                        value={form.ownerName}
                        onChange={(v) => handleChange("ownerName", v)}
                        error={errors.ownerName}
                        placeholder="Full name"
                    />

                    <div className="grid grid-cols-2 gap-4">
                        <InputField
                            label="Phone Number"
                            value={form.phone}
                            onChange={(v) => handleChange("phone", v)}
                            error={errors.phone}
                            placeholder="+260 97..."
                            type="tel"
                        />
                        <InputField
                            label="Email"
                            value={form.email}
                            onChange={(v) => handleChange("email", v)}
                            error={errors.email}
                            placeholder="you@email.com"
                            type="email"
                        />
                    </div>

                    <InputField
                        label="Location / Address"
                        value={form.location}
                        onChange={(v) => handleChange("location", v)}
                        error={errors.location}
                        placeholder="e.g. Cairo Road, Lusaka"
                    />

                    {/* Cuisine Type */}
                    <div>
                        <label className="block text-sm font-semibold mb-2">
                            Cuisine Type
                        </label>
                        <div className="flex flex-wrap gap-2">
                            {cuisineOptions.map((option) => (
                                <button
                                    key={option}
                                    type="button"
                                    onClick={() => handleChange("cuisineType", option)}
                                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all border ${form.cuisineType === option
                                        ? "bg-primary text-white border-primary shadow-lg shadow-primary/20"
                                        : "bg-secondary/50 text-foreground border-white/5 hover:border-primary/30"
                                        }`}
                                >
                                    {option}
                                </button>
                            ))}
                        </div>
                        {errors.cuisineType && (
                            <p className="text-red-400 text-xs mt-1.5">{errors.cuisineType}</p>
                        )}
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-semibold mb-2">
                            Tell us about your restaurant <span className="text-muted-foreground font-normal">(optional)</span>
                        </label>
                        <textarea
                            value={form.description}
                            onChange={(e) => handleChange("description", e.target.value)}
                            rows={3}
                            placeholder="Specialties, hours of operation, etc."
                            className="w-full px-4 py-3 rounded-xl bg-secondary/30 border border-white/5 focus:border-primary/40 focus:ring-1 focus:ring-primary/20 outline-none text-sm transition-all resize-none placeholder:text-muted-foreground/50"
                        />
                    </div>

                    {/* Submit */}
                    <motion.button
                        type="submit"
                        whileTap={{ scale: 0.98 }}
                        className="w-full bg-gradient-to-r from-primary to-purple-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all mt-4"
                    >
                        Submit Application
                    </motion.button>

                    <p className="text-xs text-center text-muted-foreground mt-3">
                        By submitting, you agree to our terms of service. We&apos;ll review your application within 48 hours.
                    </p>
                </form>
            </main>
        </div>
    );
}

/* ── Reusable Input Component ──────────────────────────── */
function InputField({
    label,
    value,
    onChange,
    error,
    placeholder,
    type = "text",
}: {
    label: string;
    value: string;
    onChange: (v: string) => void;
    error?: string;
    placeholder?: string;
    type?: string;
}) {
    return (
        <div>
            <label className="block text-sm font-semibold mb-2">{label}</label>
            <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className={`w-full px-4 py-3 rounded-xl bg-secondary/30 border outline-none text-sm transition-all placeholder:text-muted-foreground/50 ${error
                    ? "border-red-400/50 focus:border-red-400 focus:ring-1 focus:ring-red-400/20"
                    : "border-white/5 focus:border-primary/40 focus:ring-1 focus:ring-primary/20"
                    }`}
            />
            {error && <p className="text-red-400 text-xs mt-1.5">{error}</p>}
        </div>
    );
}
