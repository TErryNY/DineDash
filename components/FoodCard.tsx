"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';
import { MenuItem, getRestaurant } from '../app/data/menu';
import { useCartStore } from '../app/store/cartStore';
import { toast } from 'sonner';
import { formatPrice } from '../app/utils/currency';

interface FoodCardProps {
    item: MenuItem;
    index?: number;
    onViewDetail?: (item: MenuItem) => void;
}

export default function FoodCard({ item, index = 0, onViewDetail }: FoodCardProps) {
    const addToCart = useCartStore((state) => state.addToCart);
    const restaurant = getRestaurant(item.restaurantId);

    const handleAdd = (e: React.MouseEvent) => {
        e.stopPropagation();
        addToCart(item);
        toast.success(`Added ${item.name} to cart`);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            viewport={{ once: true }}
            onClick={() => onViewDetail?.(item)}
            className="group relative bg-card/30 backdrop-blur-md rounded-3xl overflow-hidden border border-white/5 hover:border-primary/30 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 flex flex-col h-full cursor-pointer"
        >
            <div className="relative h-56 overflow-hidden">
                <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 flex items-center gap-1">
                    <span className="text-yellow-400 text-xs">★</span>
                    <span className="text-white text-xs font-medium">{item.rating}</span>
                </div>

                {/* Tags */}
                {item.tags.includes("popular") && (
                    <div className="absolute top-4 left-4 bg-primary/80 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-primary/30">
                        <span className="text-white text-[10px] font-bold uppercase tracking-wider">Popular</span>
                    </div>
                )}
                {item.tags.includes("new") && (
                    <div className="absolute top-4 left-4 bg-green-500/80 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-green-400/30">
                        <span className="text-white text-[10px] font-bold uppercase tracking-wider">New</span>
                    </div>
                )}

                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <div>
                        <h3 className="text-white font-bold text-lg leading-tight mb-1 group-hover:text-primary transition-colors">
                            {item.name}
                        </h3>
                        <p className="text-white/60 text-xs line-clamp-1">{item.category} • {item.prepTime}</p>
                    </div>
                    <div className="bg-primary/90 backdrop-blur-sm text-primary-foreground font-bold px-3 py-1.5 rounded-lg text-sm shadow-lg">
                        {formatPrice(item.price)}
                    </div>
                </div>
            </div>

            <div className="p-5 flex flex-col flex-1 gap-3">
                {/* Restaurant info */}
                {restaurant && (
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{restaurant.logo}</span>
                        <span className="font-medium text-foreground/80">{restaurant.name}</span>
                        <span className="text-white/20">•</span>
                        <span>{restaurant.location}</span>
                    </div>
                )}

                <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed flex-1">
                    {item.description}
                </p>

                <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={handleAdd}
                    className="w-full py-3 rounded-xl bg-secondary/50 hover:bg-primary text-foreground hover:text-white font-semibold transition-all duration-300 border border-transparent hover:shadow-lg hover:shadow-primary/25 flex items-center justify-center gap-2 group/btn"
                >
                    <span className="group-hover/btn:translate-x-1 transition-transform">Add to Order</span>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-5 h-5 opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all duration-300"
                    >
                        <path fillRule="evenodd" d="M12 3.75a.75.75 0 01.75.75v6.75h6.75a.75.75 0 010 1.5h-6.75v6.75a.75.75 0 01-1.5 0v-6.75H4.5a.75.75 0 010-1.5h6.75V4.5a.75.75 0 01.75-.75z" clipRule="evenodd" />
                    </svg>
                </motion.button>
            </div>
        </motion.div>
    );
}
