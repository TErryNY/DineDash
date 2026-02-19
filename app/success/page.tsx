"use client";

import { useComposeCast } from '@coinbase/onchainkit/minikit';
import { minikitConfig } from "../../minikit.config";
import { motion } from 'framer-motion';
import { useCartStore, OrderRecord } from "../store/cartStore";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { formatPrice } from '../utils/currency';

export default function Success() {
  const { orders } = useCartStore();
  const { composeCastAsync } = useComposeCast();
  const router = useRouter();
  const [latestOrder, setLatestOrder] = useState<OrderRecord | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // The most recent order is always first (prepended in saveOrder)
    if (orders.length > 0) {
      setLatestOrder(orders[0]);
    }
  }, [orders]);

  if (!mounted) return null;

  const handleShare = async () => {
    try {
      const itemCount = latestOrder?.items.length ?? 0;
      const text = `I just ordered ${itemCount} ${itemCount === 1 ? 'dish' : 'dishes'} from ${minikitConfig.miniapp.name.toUpperCase()}! 🍽️🇿🇲✨`;

      const result = await composeCastAsync({
        text: text,
        embeds: [process.env.NEXT_PUBLIC_URL || ""]
      });

      if (result?.cast) {
        console.log("Cast created successfully:", result.cast.hash);
      }
    } catch (error) {
      console.error("Error sharing cast:", error);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* Background decorations */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      <div className="fixed top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none animate-pulse" />

      <div className="flex flex-col items-center justify-center flex-1 p-6 z-10 w-full">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="glass-card max-w-md w-full p-10 rounded-2xl flex flex-col items-center text-center shadow-2xl"
        >
          <div className="mb-8 relative">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 260, damping: 20 }}
              className="w-24 h-24 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center ring-1 ring-green-500/50"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </motion.div>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-br from-foreground to-muted-foreground bg-clip-text text-transparent">
            Order Confirmed!
          </h1>

          {latestOrder && (
            <p className="text-xs font-mono text-primary mb-4">{latestOrder.id}</p>
          )}

          <p className="text-muted-foreground mb-6 leading-relaxed">
            Your order is being prepared. Estimated arrival: <span className="font-mono text-foreground">15 mins</span>.
          </p>

          {/* Order Summary */}
          {latestOrder && latestOrder.items.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="w-full mb-8 p-4 rounded-xl bg-white/5 border border-white/10 text-left"
            >
              <h3 className="text-sm font-bold mb-3 text-muted-foreground uppercase tracking-wider">Order Summary</h3>
              <div className="space-y-2 mb-3">
                {latestOrder.items.map((item) => (
                  <div key={item.id} className="flex justify-between items-center text-sm">
                    <span className="truncate flex-1 mr-2">
                      <span className="text-muted-foreground">{item.quantity}×</span> {item.name}
                    </span>
                    <span className="font-medium shrink-0 tabular-nums">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between items-center text-xs text-muted-foreground pt-2 border-t border-white/10">
                <span>Delivery Fee</span>
                <span>{formatPrice(latestOrder.deliveryFee)}</span>
              </div>
              <div className="flex justify-between items-center text-xs text-muted-foreground pt-1">
                <span>Service Fee</span>
                <span>{formatPrice(latestOrder.serviceFee)}</span>
              </div>
              <div className="flex justify-between items-center font-bold pt-2 mt-2 border-t border-white/10">
                <span>Total</span>
                <span className="text-primary">{formatPrice(latestOrder.total)}</span>
              </div>
            </motion.div>
          )}

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleShare}
            className="w-full bg-[#f7d954] hover:bg-[#ffe045] text-black font-bold py-3.5 px-6 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="opacity-90"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
            Share Order
          </motion.button>

          <div className="flex gap-4 mt-6">
            <motion.button
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              whileHover={{ scale: 1.05 }}
              onClick={() => router.push('/orders')}
            >
              View History
            </motion.button>
            <span className="text-muted-foreground/30">|</span>
            <motion.button
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              whileHover={{ scale: 1.05 }}
              onClick={() => router.push('/')}
            >
              ← Back to Menu
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
