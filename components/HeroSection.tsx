"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";

export default function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image with overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/hero.jpg"
                    alt="lumiere.coffee hero"
                    fill
                    priority
                    className="object-cover"
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-brown-deeper/60 via-brown-dark/50 to-brown-deeper/80" />
            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="mb-4"
                >
                    <span className="inline-block px-4 py-1.5 border border-gold/60 text-gold text-xs tracking-[0.3em] uppercase rounded-full backdrop-blur-sm">
                        Est. 2024 · Jakarta, Indonesia
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="font-playfair text-5xl sm:text-6xl md:text-8xl font-bold text-cream leading-tight mb-2"
                >
                    lumiere
                    <span className="text-gold">.</span>coffee
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="text-cream/70 text-lg sm:text-xl md:text-2xl font-light tracking-wide mb-10 max-w-2xl mx-auto"
                >
                    Where every cup tells a story.{" "}
                    <span className="italic text-gold/80">Light in every sip.</span>
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                    <Link
                        href="/menu"
                        className="px-8 py-4 bg-gold hover:bg-gold-light text-brown-deeper font-semibold tracking-widest uppercase text-sm rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-gold/30 hover:-translate-y-1"
                    >
                        Explore Menu
                    </Link>
                    <Link
                        href="/about"
                        className="px-8 py-4 border border-cream/50 text-cream hover:bg-cream/10 hover:border-cream font-medium tracking-widest uppercase text-sm rounded-full transition-all duration-300 backdrop-blur-sm"
                    >
                        Our Story
                    </Link>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 0.8 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
            >
                <span className="text-cream/50 text-xs tracking-[0.2em] uppercase">Scroll</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                >
                    <ArrowDown className="w-4 h-4 text-cream/50" />
                </motion.div>
            </motion.div>
        </section>
    );
}
