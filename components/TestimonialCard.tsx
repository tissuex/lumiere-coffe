"use client";

import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

interface TestimonialCardProps {
    name: string;
    role: string;
    rating: number;
    review: string;
    avatar: string;
    color?: string;
    index?: number;
}

export default function TestimonialCard({
    name,
    role,
    rating,
    review,
    avatar,
    color = "bg-brown",
    index = 0,
}: TestimonialCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            className="bg-warm border border-beige rounded-2xl p-8 relative group hover:shadow-lg hover:shadow-brown/10 transition-all duration-300 hover:-translate-y-1"
        >
            <Quote className="w-8 h-8 text-gold/30 mb-4 group-hover:text-gold/60 transition-colors" />
            <p className="text-charcoal/70 text-sm leading-relaxed mb-6 italic">
                &ldquo;{review}&rdquo;
            </p>
            <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                ))}
            </div>
            <div className="flex items-center gap-3">
                <div
                    className={`w-10 h-10 rounded-full ${color} flex items-center justify-center text-cream text-sm font-bold shrink-0`}
                >
                    {avatar}
                </div>
                <div>
                    <div className="font-semibold text-brown-dark text-sm">{name}</div>
                    <div className="text-charcoal/40 text-xs">{role}</div>
                </div>
            </div>
        </motion.div>
    );
}
