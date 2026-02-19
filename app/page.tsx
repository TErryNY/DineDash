"use client";

import { useState, useEffect, useMemo } from "react";
import { useMiniKit } from "@coinbase/onchainkit/minikit";
import { minikitConfig } from "../minikit.config";
import { motion, AnimatePresence } from "framer-motion";
import { menuItems, categories, MenuItem } from "./data/menu";
import FoodCard from "../components/FoodCard";
import CartDrawer from "../components/CartDrawer";
import SearchBar from "../components/SearchBar";
import ItemDetailModal from "../components/ItemDetailModal";
import { useCartStore } from "./store/cartStore";
import Link from "next/link";

export default function Home() {
  const { isFrameReady, setFrameReady } = useMiniKit();
  const [activeCategory, setActiveCategory] = useState("All");
  const { toggleCart, getItemCount, orders } = useCartStore();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
    setMounted(true);

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [setFrameReady, isFrameReady]);

  const filteredItems = useMemo(() => {
    let items = activeCategory === "All"
      ? menuItems
      : menuItems.filter(item => item.category === activeCategory);

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      items = items.filter(
        item =>
          item.name.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query) ||
          item.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    return items;
  }, [activeCategory, searchQuery]);

  const cartCount = mounted ? getItemCount() : 0;
  const orderCount = mounted ? orders.length : 0;

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground relative pb-28">
      <CartDrawer />
      <ItemDetailModal
        item={selectedItem}
        isOpen={!!selectedItem}
        onClose={() => setSelectedItem(null)}
      />

      {/* Background Decorations */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none -z-10" />

      {/* Dynamic Header */}
      <header className={`sticky top-0 z-40 w-full transition-all duration-300 ${scrolled ? "bg-background/80 backdrop-blur-xl border-b border-white/5 py-3 shadow-lg" : "bg-transparent py-5"}`}>
        <div className="container mx-auto px-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary/20">
              D
            </div>
            <div className={`flex flex-col transition-opacity duration-300 ${scrolled ? "opacity-100" : "opacity-0 md:opacity-100"}`}>
              <h1 className="text-lg font-bold leading-none">{minikitConfig.miniapp.name}</h1>
              <span className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">Zambia&apos;s Food Hub</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Order History Link */}
            <Link
              href="/orders"
              className="relative p-3 rounded-full bg-secondary/50 hover:bg-secondary transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><rect width="8" height="4" x="8" y="2" rx="1" ry="1" /><path d="M9 14l2 2 4-4" /></svg>
              <AnimatePresence>
                {orderCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 bg-green-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border border-background shadow-sm"
                  >
                    {orderCount > 9 ? "9+" : orderCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            {/* Cart Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={toggleCart}
              className="relative p-3 rounded-full bg-secondary/50 hover:bg-secondary transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></svg>
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 bg-gradient-to-r from-primary to-purple-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border border-background shadow-sm"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-10 rounded-[2rem] bg-gradient-to-b from-primary/20 via-primary/5 to-transparent border border-white/5 p-8 relative overflow-hidden group"
        >
          <div className="relative z-10 max-w-lg">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-primary mb-4 backdrop-blur-sm"
            >
              <span>🇿🇲</span> {menuItems.length} Dishes from Lusaka&apos;s Best
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight leading-tight">
              Taste <span className="text-gradient">Zambia</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              Discover the best of Zambian cuisine. From nshima to T-bone steaks — delivered straight to your door.
            </p>
          </div>

          {/* Abstract blobs */}
          <div className="absolute right-0 top-0 w-64 h-64 bg-primary/30 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/4 group-hover:bg-primary/40 transition-colors duration-700" />
          <div className="absolute left-0 bottom-0 w-48 h-48 bg-purple-500/20 rounded-full blur-[60px] translate-y-1/2 -translate-x-1/4" />
        </motion.div>

        {/* Search Bar */}
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          resultCount={filteredItems.length}
        />

        {/* Sticky Category Nav */}
        <div className="sticky top-20 z-30 mb-8 py-2 -mx-4 px-4 bg-background/80 backdrop-blur-lg border-y border-white/5">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-full whitespace-nowrap text-sm font-semibold transition-all duration-300 ${activeCategory === category
                  ? "bg-primary text-white shadow-lg shadow-primary/25 scale-105"
                  : "bg-secondary hover:bg-secondary/80 text-secondary-foreground"
                  }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <FoodCard
                key={item.id}
                item={item}
                index={index}
                onViewDetail={setSelectedItem}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24 px-4"
          >
            <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
              🍽️
            </div>
            <h3 className="text-xl font-bold mb-2">No items found</h3>
            <p className="text-muted-foreground mb-6">
              {searchQuery ? `No results for "${searchQuery}". Try a different search.` : "Try selecting a different category from the menu above."}
            </p>
            {searchQuery && (
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All");
                }}
                className="px-6 py-2.5 rounded-full bg-primary text-white font-semibold text-sm hover:bg-primary/90 transition-colors"
              >
                Clear Search
              </button>
            )}
          </motion.div>
        )}

        {/* Add Your Restaurant CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 p-6 rounded-2xl bg-gradient-to-r from-primary/10 to-purple-500/10 border border-primary/10 text-center"
        >
          <h3 className="text-lg font-bold mb-2">Own a Restaurant? 🍳</h3>
          <p className="text-sm text-muted-foreground mb-4">
            List your restaurant on DineDash and reach thousands of hungry customers across Zambia.
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary text-white font-semibold text-sm hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14" /><path d="M5 12h14" /></svg>
            Add Your Restaurant
          </Link>
        </motion.div>

        {/* Footer */}
        <footer className="mt-12 mb-4 py-8 border-t border-white/5 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-white font-bold text-sm">
              D
            </div>
            <span className="font-bold">{minikitConfig.miniapp.name}</span>
          </div>
          <p className="text-sm text-muted-foreground mb-2">
            {minikitConfig.miniapp.description}
          </p>
          <p className="text-xs text-muted-foreground/60">
            Built on Farcaster • Serving Zambia 🇿🇲
          </p>
        </footer>
      </main>
    </div>
  );
}
