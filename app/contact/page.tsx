"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";

interface FormFields {
    name: string;
    email: string;
    message: string;
}

interface FormErrors {
    name?: string;
    email?: string;
    message?: string;
}

export default function ContactPage() {
    const [formData, setFormData] = useState<FormFields>({ name: "", email: "", message: "" });
    const [errors, setErrors] = useState<FormErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const validateEmail = (email: string): boolean => {
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return emailRegex.test(email);
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        const newErrors: FormErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Name field is required. Please enter your name.";
        }
        if (!formData.email.trim()) {
            newErrors.email = "Email field is required. Please provide an email address.";
        } else if (!validateEmail(formData.email)) {
            newErrors.email = "Invalid email format! Please use a valid format (e.g., abcd@domain.ext).";
        }
        if (!formData.message.trim()) {
            newErrors.message = "Message field cannot be empty. Please type your message.";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setErrors({});
        setIsSubmitting(true);

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setIsSuccess(true);
                setFormData({ name: "", email: "", message: "" });
            } else {
                alert("Something went wrong on the server. Please try again later.");
            }
        } catch (error) {
            console.error("Submission error:", error);
            alert("Network error. Failed to send message.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className="min-h-[calc(100vh-4rem)] w-full relative flex items-center justify-center p-4 overflow-hidden bg-[#fafafa] dark:bg-[#09090b] text-gray-900 dark:text-gray-100 transition-colors duration-300">

            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes pulseGlow {
                    0%, 100% { transform: translate(0px, 0px) scale(1); }
                    33% { transform: translate(40px, -60px) scale(1.15); }
                    66% { transform: translate(-30px, 40px) scale(0.9); }
                }
                .animate-glow-1 { animation: pulseGlow 12s infinite ease-in-out; }
                .animate-glow-2 { animation: pulseGlow 16s infinite ease-in-out reverse; }
                `
            }} />

            <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-400/20 dark:bg-blue-600/10 rounded-full blur-[100px] animate-glow-1 pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-400/20 dark:bg-purple-600/10 rounded-full blur-[100px] animate-glow-2 pointer-events-none" />

            <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

            <div className="w-full max-w-xl bg-white/60 dark:bg-[#121214]/60 backdrop-blur-xl border border-gray-200/80 dark:border-gray-800/80 p-6 md:p-10 rounded-3xl shadow-2xl relative z-10 transition-all duration-300">

                {!isSuccess ? (
                    <>
                        <div className="mb-8 text-center md:text-left">
                            <h1 className="text-3xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-600 to-gray-900 dark:from-white dark:via-blue-400 dark:to-white">
                                Let's Build Something Great
                            </h1>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 font-medium">
                                Have an idea or project? Drop a message, and I'll get back to you shortly.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                            <div className="flex flex-col gap-1.5 relative">
                                <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className={`w-full px-4 py-3 bg-white/50 dark:bg-[#18181b]/50 border rounded-xl text-sm font-medium focus:outline-none transition-all duration-300 ${errors.name
                                            ? "border-red-500 focus:border-red-500 ring-1 ring-red-500/20"
                                            : "border-gray-200 dark:border-gray-800 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10"
                                        }`}
                                    placeholder="Enter your name"
                                />
                                {errors.name && (
                                    <span className="text-xs text-red-500 font-semibold animate-fade-in mt-0.5">
                                        {errors.name}
                                    </span>
                                )}
                            </div>

                            <div className="flex flex-col gap-1.5 relative">
                                <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className={`w-full px-4 py-3 bg-white/50 dark:bg-[#18181b]/50 border rounded-xl text-sm font-medium focus:outline-none transition-all duration-300 ${errors.email
                                            ? "border-red-500 focus:border-red-500 ring-1 ring-red-500/20"
                                            : "border-gray-200 dark:border-gray-800 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10"
                                        }`}
                                    placeholder="yourname@domain.com"
                                />
                                {errors.email && (
                                    <span className="text-xs text-red-500 font-semibold animate-fade-in mt-0.5">
                                        {errors.email}
                                    </span>
                                )}
                            </div>

                            <div className="flex flex-col gap-1.5 relative">
                                <label className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                    Your Message
                                </label>
                                <textarea
                                    rows={4}
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className={`w-full px-4 py-3 bg-white/50 dark:bg-[#18181b]/50 border rounded-xl text-sm font-medium focus:outline-none transition-all duration-300 resize-none ${errors.message
                                            ? "border-red-500 focus:border-red-500 ring-1 ring-red-500/20"
                                            : "border-gray-200 dark:border-gray-800 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10"
                                        }`}
                                    placeholder="Tell me about your project or inquiry..."
                                />
                                {errors.message && (
                                    <span className="text-xs text-red-500 font-semibold animate-fade-in mt-0.5">
                                        {errors.message}
                                    </span>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full mt-2 py-3.5 bg-blue-600 text-white font-semibold rounded-xl text-sm hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-500/20 disabled:bg-blue-600/70 disabled:cursor-not-allowed hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2"
                            >
                                {isSubmitting ? (
                                    <>
                                        <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                        <span>Transmitting Data...</span>
                                    </>
                                ) : (
                                    "Send Message"
                                )}
                            </button>
                        </form>
                    </>
                ) : (
                    <div className="flex flex-col items-center text-center py-6 animate-fade-in">
                        <div className="w-16 h-16 bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-emerald-500/10 scale-110 transition-transform duration-500">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-black tracking-tight text-gray-900 dark:text-white">
                            Message Transmitted Successfully!
                        </h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm mt-3 font-medium leading-relaxed">
                            Thank you for reaching out! Your dispatch has bypassed routing filters and landed directly in my core inbox at <span className="text-blue-500 font-semibold">suhaibq55@gmail.com</span>.
                        </p>
                        <button
                            onClick={() => setIsSuccess(false)}
                            className="mt-8 px-6 py-2.5 bg-gray-100 hover:bg-gray-200 dark:bg-[#1c1c1f] dark:hover:bg-[#27272a] text-gray-700 dark:text-gray-300 font-semibold text-xs uppercase tracking-wider rounded-xl transition-all"
                        >
                            Send Another Message
                        </button>
                    </div>
                )}
            </div>
        </main>
    );
}