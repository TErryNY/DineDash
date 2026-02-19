"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCartStore, OrderRecord } from "../store/cartStore";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { formatPrice } from "../utils/currency";

export default function OrdersPage() {
    const getOrders = useCartStore((state) => state.getOrders);
    const router = useRouter();
    const [orders, setOrders] = useState<OrderRecord[]>([]);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        setOrders(getOrders());
    }, [getOrders]);

    if (!mounted) return null;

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
                        <h1 className="text-lg font-bold leading-none">Order History</h1>
                        <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest mt-0.5">
                            {orders.length} {orders.length === 1 ? "order" : "orders"}
                        </p>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-6 flex-1">
                {orders.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex flex-col items-center justify-center py-24 text-center"
                    >
                        <div className="w-20 h-20 rounded-full bg-secondary/50 flex items-center justify-center mb-4 text-4xl">
                            📦
                        </div>
                        <h2 className="text-xl font-bold mb-2">No orders yet</h2>
                        <p className="text-muted-foreground mb-6 text-sm max-w-xs">
                            Your order history will appear here after your first order.
                        </p>
                        <button
                            onClick={() => router.push("/")}
                            className="px-6 py-2.5 rounded-full bg-primary text-white font-semibold text-sm hover:bg-primary/90 transition-colors"
                        >
                            Browse Menu
                        </button>
                    </motion.div>
                ) : (
                    <div className="space-y-4 max-w-lg mx-auto">
                        <AnimatePresence>
                            {orders.map((order, index) => (
                                <motion.div
                                    key={order.id}
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="p-5 rounded-2xl bg-card/30 backdrop-blur-md border border-white/5 hover:border-primary/20 transition-colors"
                                >
                                    {/* Order header */}
                                    <div className="flex items-center justify-between mb-3">
                                        <div>
                                            <span className="font-mono text-xs text-primary font-bold">{order.id}</span>
                                            <p className="text-xs text-muted-foreground mt-0.5">
                                                {new Date(order.timestamp).toLocaleDateString("en-US", {
                                                    month: "short",
                                                    day: "numeric",
                                                    year: "numeric",
                                                    hour: "2-digit",
                                                    minute: "2-digit",
                                                })}
                                            </p>
                                        </div>
                                        <div className="px-3 py-1 rounded-full bg-green-500/15 text-green-500 text-xs font-bold border border-green-500/20">
                                            Completed
                                        </div>
                                    </div>

                                    {/* Items */}
                                    <div className="space-y-1.5 mb-3">
                                        {order.items.map((item) => (
                                            <div key={item.id} className="flex justify-between text-sm">
                                                <span className="text-muted-foreground">
                                                    <span className="text-foreground font-medium">{item.quantity}×</span> {item.name}
                                                </span>
                                                <span className="font-medium tabular-nums">{formatPrice(item.price * item.quantity)}</span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Totals */}
                                    <div className="pt-2 border-t border-white/5 flex justify-between items-center">
                                        <span className="text-xs text-muted-foreground">
                                            {order.items.reduce((sum, i) => sum + i.quantity, 0)} items · incl. {formatPrice(order.deliveryFee)} delivery + {formatPrice(order.serviceFee ?? 0)} fee
                                        </span>
                                        <span className="font-bold text-primary">{formatPrice(order.total)}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                )}
            </main>
        </div>
    );
}
