"use client";

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useCartStore, DELIVERY_FEE, SERVICE_FEE_RATE } from '../app/store/cartStore';
import { useRouter } from 'next/navigation';
import { formatPrice } from '../app/utils/currency';

export default function CartDrawer() {
    const {
        items,
        isOpen,
        isConfirming,
        toggleCart,
        closeCart,
        removeFromCart,
        addToCart,
        getCartTotal,
        setConfirming,
        saveOrder,
    } = useCartStore();
    const router = useRouter();

    const deliveryFee = items.length > 0 ? DELIVERY_FEE : 0;
    const subtotal = getCartTotal();
    const serviceFee = Math.round(subtotal * SERVICE_FEE_RATE * 100) / 100;
    const total = subtotal + deliveryFee + serviceFee;

    const handleCheckout = () => {
        setConfirming(true);
    };

    const handleConfirmOrder = () => {
        saveOrder();
        closeCart();
        router.push('/success');
    };

    const handleBackToCart = () => {
        setConfirming(false);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={toggleCart}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
                    />
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed top-0 right-0 h-full w-full max-w-md bg-background/95 backdrop-blur-xl border-l border-white/10 z-[70] shadow-2xl flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/5">
                            <div className="flex items-center gap-3">
                                {isConfirming ? (
                                    <button
                                        onClick={handleBackToCart}
                                        className="p-2 hover:bg-white/10 rounded-full transition-colors text-muted-foreground hover:text-foreground"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></svg>
                                    </button>
                                ) : (
                                    <div className="p-2 bg-primary/20 rounded-lg text-primary">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>
                                    </div>
                                )}
                                <div>
                                    <h2 className="text-xl font-bold">
                                        {isConfirming ? "Confirm Order" : "Your Order"}
                                    </h2>
                                    <p className="text-xs text-muted-foreground">
                                        {isConfirming
                                            ? "Review before placing"
                                            : `${items.length} ${items.length === 1 ? 'item' : 'items'}`
                                        }
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={toggleCart}
                                className="p-2 hover:bg-white/10 rounded-full transition-colors text-muted-foreground hover:text-foreground"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                            </button>
                        </div>

                        {/* Cart Items */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-4">
                            {items.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-4">
                                    <div className="w-20 h-20 rounded-full bg-secondary/50 flex items-center justify-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-50"><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>
                                    </div>
                                    <p className="text-lg font-medium">Your cart is empty</p>
                                    <p className="text-sm">Add some tasty items to get started!</p>
                                </div>
                            ) : (
                                items.map((item) => (
                                    <motion.div
                                        layout
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        key={item.id}
                                        className="flex gap-4 p-3 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/20 transition-colors"
                                    >
                                        <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 relative">
                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                fill
                                                className="object-cover"
                                                sizes="80px"
                                            />
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between">
                                            <div>
                                                <h4 className="font-bold text-sm leading-tight mb-1">{item.name}</h4>
                                                <p className="text-primary font-bold text-sm">{formatPrice(item.price * item.quantity)}</p>
                                            </div>

                                            {!isConfirming ? (
                                                <div className="flex items-center gap-2 self-end">
                                                    <button
                                                        onClick={() => removeFromCart(item.id)}
                                                        className="w-8 h-8 flex items-center justify-center rounded-lg bg-secondary hover:bg-secondary/80 text-foreground transition-colors"
                                                    >
                                                        −
                                                    </button>
                                                    <span className="text-sm font-bold w-6 text-center tabular-nums">{item.quantity}</span>
                                                    <button
                                                        onClick={() => addToCart(item)}
                                                        className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            ) : (
                                                <p className="text-xs text-muted-foreground self-end tabular-nums">
                                                    {item.quantity} × {formatPrice(item.price)}
                                                </p>
                                            )}
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        <div className="p-6 border-t border-white/10 bg-black/20 backdrop-blur-xl">
                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between items-center text-sm text-muted-foreground">
                                    <span>Subtotal</span>
                                    <span>{formatPrice(subtotal)}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm text-muted-foreground">
                                    <span>Delivery Fee</span>
                                    <span>{formatPrice(deliveryFee)}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm text-muted-foreground">
                                    <span>Service Fee (5%)</span>
                                    <span>{formatPrice(serviceFee)}</span>
                                </div>
                                <div className="flex justify-between items-center text-xl font-bold pt-3 border-t border-white/10">
                                    <span>Total</span>
                                    <span className="text-primary">{formatPrice(total)}</span>
                                </div>
                            </div>

                            {isConfirming ? (
                                <motion.button
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    onClick={handleConfirmOrder}
                                    className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-green-500/25 hover:shadow-green-500/40 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 13l4 4L19 7" /></svg>
                                    <span>Confirm & Place Order</span>
                                </motion.button>
                            ) : (
                                <button
                                    disabled={items.length === 0}
                                    onClick={handleCheckout}
                                    className="w-full bg-gradient-to-r from-primary to-purple-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none flex items-center justify-center gap-2"
                                >
                                    <span>Checkout</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                                </button>
                            )}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
