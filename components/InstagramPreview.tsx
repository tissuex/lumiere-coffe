"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Instagram } from "lucide-react";

const igPosts = [
    { id: 1, src: "/images/ig-1.jpg", alt: "Coffee art" },
    { id: 2, src: "/images/ig-2.jpg", alt: "Cafe interior" },
    { id: 3, src: "/images/ig-3.jpg", alt: "Latte pour" },
    { id: 4, src: "/images/ig-4.jpg", alt: "Coffee beans" },
    { id: 5, src: "/images/ig-5.jpg", alt: "Signature drink" },
    { id: 6, src: "/images/ig-6.jpg", alt: "Barista" },
];

export default function InstagramPreview() {
    return (
        <section className="section-padding bg-cream">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-12"
                >
                    <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">Follow Along</span>
                    <h2 className="font-playfair text-4xl md:text-5xl font-bold text-brown-dark mt-3 mb-3">
                        @lumiere.coffee
                    </h2>
                    <p className="text-charcoal/60">Share your lumiere moment. Tag us for a feature.</p>
                </motion.div>

                {/* Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                    {igPosts.map((post, i) => (
                        <motion.a
                            key={post.id}
                            href="https://instagram.com/lumiere.coffee"
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.08, duration: 0.5 }}
                            className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer"
                        >
                            <Image
                                src={post.src}
                                alt={post.alt}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                                sizes="(max-width: 768px) 50vw, 33vw"
                            />
                            <div className="absolute inset-0 bg-brown-dark/0 group-hover:bg-brown-dark/50 transition-all duration-400 flex items-center justify-center">
                                <Instagram className="w-8 h-8 text-cream opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-75 group-hover:scale-100 transform" />
                            </div>
                        </motion.a>
                    ))}
                </div>

                {/* Follow button */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="text-center mt-10"
                >
                    <a
                        href="https://instagram.com/lumiere.coffee"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-brown text-brown hover:bg-brown hover:text-cream rounded-full transition-all duration-300 font-medium tracking-widest uppercase text-sm"
                    >
                        <Instagram className="w-4 h-4" />
                        Follow Us
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
