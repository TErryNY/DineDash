"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { MenuItem, getRestaurant } from "../app/data/menu";
import { useCartStore } from "../app/store/cartStore";
import { toast } from "sonner";
import { formatPrice } from "../app/utils/currency";

interface ItemDetailModalProps {
    item: MenuItem | null;
    isOpen: boolean;
    onClose: () => void;
}

export default function ItemDetailModal({ item, isOpen, onClose }: ItemDetailModalProps) {
    const addToCart = useCartStore((state) => state.addToCart);
    const [quantity, setQuantity] = useState(1);

    // Reset quantity when item changes
    const handleClose = () => {
        setQuantity(1);
        onClose();
    };

    if (!item) return null;

    const restaurant = getRestaurant(item.restaurantId);

    const handleAdd = () => {
        addToCart(item, quantity);
        toast.success(`Added ${quantity}× ${item.name} to cart`);
        setQuantity(1);
    };

    const handleAddAndClose = () => {
        handleAdd();
        handleClose();
    };

    const incrementQty = () => setQuantity((q) => Math.min(q + 1, 10));
    const decrementQty = () => setQuantity((q) => Math.max(q - 1, 1));

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleClose}
                        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[80]"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, y: "100%" }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: "100%" }}
                        transition={{ type: "spring", damping: 28, stiffness: 300 }}
                        className="fixed inset-x-0 bottom-0 z-[90] max-h-[90vh] bg-background rounded-t-3xl overflow-hidden flex flex-col"
                    >
                        {/* Drag handle */}
                        <div className="flex justify-center pt-3 pb-1">
                            <div className="w-10 h-1 rounded-full bg-white/20" />
                        </div>

                        {/* Image Section */}
                        <div className="relative h-64 sm:h-80 shrink-0">
                            <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                className="object-cover"
                                sizes="100vw"
                                priority
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

                            {/* Close button */}
                            <button
                                onClick={handleClose}
                                className="absolute top-4 right-4 p-2.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-black/60 transition-colors"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M18 6 6 18" /><path d="m6 6 12 12" />
                                </svg>
                            </button>

                            {/* Rating badge */}
                            <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-1.5">
                                <span className="text-yellow-400 text-sm">★</span>
                                <span className="text-white text-sm font-semibold">{item.rating}</span>
                            </div>

                            {/* Price badge */}
                            <div className="absolute bottom-6 left-6 bg-primary/90 backdrop-blur-sm text-primary-foreground font-bold px-4 py-2 rounded-xl text-xl shadow-lg">
                                {formatPrice(item.price)}
                            </div>
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-5">
                            <div>
                                <h2 className="text-2xl font-bold mb-1">{item.name}</h2>
                                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                    <span className="flex items-center gap-1">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                                        </svg>
                                        {item.prepTime}
                                    </span>
                                    <span>•</span>
                                    <span>{item.category}</span>
                                </div>
                            </div>

                            {/* Restaurant info */}
                            {restaurant && (
                                <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-lg">
                                        {restaurant.logo}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-sm">{restaurant.name}</p>
                                        <p className="text-xs text-muted-foreground">{restaurant.location}</p>
                                    </div>
                                    <div className="ml-auto flex items-center gap-1 text-xs text-muted-foreground">
                                        <span className="text-yellow-400">★</span>
                                        <span>{restaurant.rating}</span>
                                    </div>
                                </div>
                            )}

                            <p className="text-muted-foreground leading-relaxed">
                                {item.description}
                            </p>

                            {/* Tags */}
                            {item.tags.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                    {item.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold capitalize border border-primary/20"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            )}

                            {/* Info grid */}
                            <div className="grid grid-cols-3 gap-3">
                                <div className="bg-secondary/30 rounded-2xl p-4 text-center border border-white/5">
                                    <p className="text-2xl mb-1">🔥</p>
                                    <p className="text-xs text-muted-foreground">Calories</p>
                                    <p className="font-bold text-sm">{Math.floor(item.price * 2 + 100)}</p>
                                </div>
                                <div className="bg-secondary/30 rounded-2xl p-4 text-center border border-white/5">
                                    <p className="text-2xl mb-1">⏱️</p>
                                    <p className="text-xs text-muted-foreground">Prep Time</p>
                                    <p className="font-bold text-sm">{item.prepTime}</p>
                                </div>
                                <div className="bg-secondary/30 rounded-2xl p-4 text-center border border-white/5">
                                    <p className="text-2xl mb-1">⭐</p>
                                    <p className="text-xs text-muted-foreground">Rating</p>
                                    <p className="font-bold text-sm">{item.rating}/5</p>
                                </div>
                            </div>
                        </div>

                        {/* Bottom action bar with quantity selector */}
                        <div className="p-6 pt-4 border-t border-white/5 bg-background/90 backdrop-blur-xl">
                            {/* Quantity selector */}
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-sm font-semibold text-muted-foreground">Quantity</span>
                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={decrementQty}
                                        disabled={quantity <= 1}
                                        className="w-9 h-9 flex items-center justify-center rounded-xl bg-secondary hover:bg-secondary/80 text-foreground font-bold transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                                    >
                                        −
                                    </button>
                                    <span className="text-lg font-bold w-6 text-center tabular-nums">{quantity}</span>
                                    <button
                                        onClick={incrementQty}
                                        disabled={quantity >= 10}
                                        className="w-9 h-9 flex items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <motion.button
                                    whileTap={{ scale: 0.97 }}
                                    onClick={handleAdd}
                                    className="flex-1 py-3.5 rounded-xl bg-secondary/50 hover:bg-secondary text-foreground font-semibold transition-all border border-white/5"
                                >
                                    Add to Cart — {formatPrice(item.price * quantity)}
                                </motion.button>
                                <motion.button
                                    whileTap={{ scale: 0.97 }}
                                    onClick={handleAddAndClose}
                                    className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-primary to-purple-600 text-white font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all flex items-center justify-center gap-2"
                                >
                                    <span>Order Now</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                                    </svg>
                                </motion.button>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
