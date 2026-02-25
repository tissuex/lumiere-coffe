"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MenuCard from "@/components/MenuCard";

const categories = ["All", "Coffee", "Non-Coffee", "Snacks"] as const;
type Category = typeof categories[number];

const menuItems = [
    // Coffee
    { id: 1, category: "Coffee", name: "Signature Espresso", description: "Rich single-origin espresso with dark chocolate and caramel notes, served in a classic demitasse.", price: "Rp 35.000", image: "/images/menu-espresso.jpg", tag: "Best Seller" },
    { id: 2, category: "Coffee", name: "Lumiere Latte", description: "Velvety steamed milk over double espresso with a touch of vanilla. Our house signature.", price: "Rp 45.000", image: "/images/menu-latte.jpg", tag: "Signature" },
    { id: 3, category: "Coffee", name: "Honey Flat White", description: "Smooth microfoam milk with espresso and a swirl of local Gunung Halimun honey.", price: "Rp 48.000", image: "/images/menu-flatwhite.jpg" },
    { id: 4, category: "Coffee", name: "Cold Brew Tonic", description: "16-hour cold-steeped Flores coffee topped with elderflower tonic. Refreshingly complex.", price: "Rp 52.000", image: "/images/menu-coldbrew.jpg" },
    { id: 5, category: "Coffee", name: "Caramel Macchiato", description: "Layers of steamed milk, espresso, and house-made caramel drizzle served hot or iced.", price: "Rp 50.000", image: "/images/menu-macchiato.jpg" },
    { id: 6, category: "Coffee", name: "Piccolo Latte", description: "A small, strong ratio of ristretto to milk — intense yet perfectly balanced.", price: "Rp 38.000", image: "/images/menu-piccolo.jpg" },
    // Non-Coffee
    { id: 7, category: "Non-Coffee", name: "Iced Matcha Latte", description: "Ceremonial grade matcha from Uji blended with oat milk, served over clear ice.", price: "Rp 48.000", image: "/images/menu-matcha.jpg", tag: "Staff Pick" },
    { id: 8, category: "Non-Coffee", name: "Taro Milk", description: "Creamy taro root blended with fresh milk and a hint of coconut. Naturally purple, naturally delicious.", price: "Rp 45.000", image: "/images/menu-taro.jpg" },
    { id: 9, category: "Non-Coffee", name: "Lychee Tea", description: "Premium loose-leaf jasmine green tea with fresh lychee syrup and lychee jelly topping.", price: "Rp 42.000", image: "/images/menu-lyche.jpg" },
    // Snacks
    { id: 10, category: "Snacks", name: "Croissant au Beurre", description: "Freshly baked butter croissant with 72 layers of flaky, golden pastry. Best paired with espresso.", price: "Rp 32.000", image: "/images/menu-croissant.jpg", tag: "Fresh Daily" },
    { id: 11, category: "Snacks", name: "Avocado Toast", description: "Thick sourdough toast topped with smashed avocado, chili flakes, microgreens, and poached egg.", price: "Rp 55.000", image: "/images/menu-avotoast.jpg" },
    { id: 12, category: "Snacks", name: "Chocolate Banana Cake", description: "Moist house-made banana bread with Belgian chocolate chunks and a dusting of cacao powder.", price: "Rp 38.000", image: "/images/menu-cake.jpg" },
];

export default function MenuPage() {
    const [active, setActive] = useState<Category>("All");

    const filtered = active === "All" ? menuItems : menuItems.filter((i) => i.category === active);

    return (
        <div className="min-h-screen bg-cream pt-24 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-14">
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-gold text-xs tracking-[0.3em] uppercase font-medium"
                    >
                        What We Offer
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1, duration: 0.6 }}
                        className="font-playfair text-5xl md:text-6xl font-bold text-brown-dark mt-3 mb-4"
                    >
                        Our Menu
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-charcoal/60 max-w-lg mx-auto"
                    >
                        Thoughtfully crafted drinks and bites for every moment of your day.
                    </motion.p>
                </div>

                {/* Tabs */}
                <div className="flex flex-wrap justify-center gap-3 mb-12">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActive(cat)}
                            className={`px-6 py-2.5 rounded-full text-sm font-medium tracking-widest uppercase transition-all duration-300 ${active === cat
                                    ? "bg-brown text-cream shadow-lg shadow-brown/25"
                                    : "bg-beige text-brown hover:bg-beige-dark"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={active}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.35 }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {filtered.map((item) => (
                            <MenuCard
                                key={item.id}
                                name={item.name}
                                description={item.description}
                                price={item.price}
                                image={item.image}
                                tag={item.tag}
                            />
                        ))}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
