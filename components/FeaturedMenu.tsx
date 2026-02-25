"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const featuredItems = [
    {
        id: 1,
        name: "Signature Espresso",
        description: "Rich, bold single-origin espresso with notes of dark chocolate and toasted caramel.",
        price: "Rp 35.000",
        image: "/images/menu-espresso.jpg",
        tag: "Best Seller",
        tagColor: "bg-gold text-brown-deeper",
    },
    {
        id: 2,
        name: "Lumiere Latte",
        description: "Our house latte — velvety steamed milk over double espresso with a hint of vanilla.",
        price: "Rp 45.000",
        image: "/images/menu-latte.jpg",
        tag: "Signature",
        tagColor: "bg-brown text-cream",
    },
    {
        id: 3,
        name: "Iced Matcha Latte",
        description: "Ceremonial grade matcha blended with oat milk, served over perfectly clear ice.",
        price: "Rp 48.000",
        image: "/images/menu-matcha.jpg",
        tag: "Staff Pick",
        tagColor: "bg-beige-dark text-brown-dark",
    },
];

const staggerContainer: Variants = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const cardVariant: Variants = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
};

export default function FeaturedMenu() {
    return (
        <section id="menu" className="section-padding bg-warm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-14"
                >
                    <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">What We Brew</span>
                    <h2 className="font-playfair text-4xl md:text-5xl font-bold text-brown-dark mt-3 mb-4">
                        Featured Selections
                    </h2>
                    <p className="text-charcoal/60 max-w-lg mx-auto">
                        Hand-picked favourites crafted with care, precision, and exceptionally sourced ingredients.
                    </p>
                </motion.div>

                {/* Cards */}
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    {featuredItems.map((item) => (
                        <motion.div
                            key={item.id}
                            variants={cardVariant}
                            className="group bg-cream rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:shadow-brown/15 transition-all duration-500 cursor-pointer"
                        >
                            <div className="relative aspect-[4/3] overflow-hidden">
                                <Image
                                    src={item.image}
                                    alt={item.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-brown-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold ${item.tagColor}`}>
                                    {item.tag}
                                </span>
                            </div>
                            <div className="p-6">
                                <div className="flex items-start justify-between gap-3 mb-2">
                                    <h3 className="font-playfair text-xl font-semibold text-brown-dark group-hover:text-brown transition-colors">
                                        {item.name}
                                    </h3>
                                    <span className="font-semibold text-gold whitespace-nowrap">{item.price}</span>
                                </div>
                                <p className="text-sm text-charcoal/60 leading-relaxed">{item.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="text-center mt-12"
                >
                    <Link
                        href="/menu"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-brown text-cream font-medium tracking-widest uppercase text-sm rounded-full hover:bg-brown-dark transition-all duration-300 hover:shadow-lg hover:shadow-brown/25 group"
                    >
                        View Full Menu
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
