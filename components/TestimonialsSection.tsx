"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
    {
        id: 1,
        name: "Anisa Rahma",
        role: "Coffee Enthusiast",
        rating: 5,
        review:
            "The Lumiere Latte is absolutely divine. I've been a regular since day one — the atmosphere is cozy, the coffee is exceptional, and the team always makes you feel at home.",
        avatar: "AR",
        color: "bg-brown-light",
    },
    {
        id: 2,
        name: "Bima Santoso",
        role: "Freelance Designer",
        rating: 5,
        review:
            "My go-to place for a productive work session. The espresso keeps me focused, and the aesthetic is so Instagram-worthy. Highly recommend the Signature Espresso!",
        avatar: "BS",
        color: "bg-gold",
    },
    {
        id: 3,
        name: "Dewi Kusuma",
        role: "University Student",
        rating: 5,
        review:
            "Best matcha latte in Jakarta, hands down. The quality is consistently great and the prices are reasonable for a specialty cafe. I always leave happier than when I arrived.",
        avatar: "DK",
        color: "bg-brown",
    },
];

export default function TestimonialsSection() {
    return (
        <section id="testimonials" className="section-padding bg-brown-dark relative overflow-hidden">
            {/* Decorative */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 right-0 w-96 h-96 bg-gold rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-brown-light rounded-full blur-3xl" />
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-14"
                >
                    <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">Voices</span>
                    <h2 className="font-playfair text-4xl md:text-5xl font-bold text-cream mt-3 mb-4">
                        What Our Guests Say
                    </h2>
                    <p className="text-cream/50 max-w-lg mx-auto">
                        Real stories from the people who make lumiere.coffee worth waking up for.
                    </p>
                </motion.div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={t.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.15, duration: 0.6 }}
                            className="bg-cream/5 backdrop-blur-sm border border-cream/10 rounded-2xl p-8 relative group hover:bg-cream/10 transition-all duration-300 hover:-translate-y-1"
                        >
                            <Quote className="w-8 h-8 text-gold/30 mb-4 group-hover:text-gold/50 transition-colors" />
                            <p className="text-cream/70 text-sm leading-relaxed mb-6 italic">
                                &ldquo;{t.review}&rdquo;
                            </p>
                            <div className="flex items-center gap-1 mb-4">
                                {Array.from({ length: t.rating }).map((_, j) => (
                                    <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                                ))}
                            </div>
                            <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-cream text-sm font-bold`}>
                                    {t.avatar}
                                </div>
                                <div>
                                    <div className="text-cream font-semibold text-sm">{t.name}</div>
                                    <div className="text-cream/40 text-xs">{t.role}</div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
