"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface MenuCardProps {
    name: string;
    description: string;
    price: string;
    image: string;
    tag?: string;
}

export default function MenuCard({ name, description, price, image, tag }: MenuCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group bg-cream rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-brown/15 transition-all duration-500"
        >
            <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                    src={image}
                    alt={name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {tag && (
                    <span className="absolute top-3 left-3 px-3 py-1 bg-gold text-brown-deeper text-xs font-semibold rounded-full">
                        {tag}
                    </span>
                )}
            </div>
            <div className="p-5">
                <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-playfair text-lg font-semibold text-brown-dark group-hover:text-brown transition-colors">
                        {name}
                    </h3>
                    <span className="text-gold font-bold text-sm whitespace-nowrap">{price}</span>
                </div>
                <p className="text-sm text-charcoal/60 leading-relaxed">{description}</p>
            </div>
        </motion.div>
    );
}
