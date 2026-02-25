"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function OurStory() {
    return (
        <section id="about" className="section-padding bg-cream">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl shadow-brown/20">
                            <Image
                                src="/images/story.jpg"
                                alt="Our coffee story"
                                fill
                                className="object-cover"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-brown-dark/30 to-transparent" />
                        </div>
                        {/* Floating badge */}
                        <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold rounded-full flex flex-col items-center justify-center text-brown-deeper shadow-lg shadow-gold/30">
                            <span className="font-playfair text-2xl font-bold">Est.</span>
                            <span className="font-playfair text-2xl font-bold">2024</span>
                        </div>
                    </motion.div>

                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">Our Story</span>
                        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-brown-dark mt-3 mb-6 leading-tight">
                            Born From a Passion{" "}
                            <span className="italic text-brown">For Perfect Coffee</span>
                        </h2>
                        <div className="space-y-4 text-charcoal/70 leading-relaxed">
                            <p>
                                lumiere.coffee was born in 2024 from a simple yet profound belief — that every cup of coffee is a moment of illumination. The name <em>lumière</em>, French for &ldquo;light,&rdquo; reflects our commitment to brightening your everyday moments.
                            </p>
                            <p>
                                We source only the finest single-origin beans from the highlands of Aceh, Flores, and Toraja, partnering directly with local farmers to ensure sustainability and exceptional quality in every harvest.
                            </p>
                            <p>
                                Our baristas are craftspeople — trained in the art of precision and brewing, turning each cup into a small, perfect masterpiece. From the first grind to the final pour, every detail matters.
                            </p>
                        </div>

                        {/* Stats */}
                        <div className="mt-10 grid grid-cols-3 gap-6">
                            {[
                                { value: "12+", label: "Bean Origins" },
                                { value: "5K+", label: "Happy Customers" },
                                { value: "4.9★", label: "Average Rating" },
                            ].map((stat) => (
                                <div key={stat.label} className="text-center">
                                    <div className="font-playfair text-3xl font-bold text-brown">{stat.value}</div>
                                    <div className="text-xs text-charcoal/50 mt-1 uppercase tracking-widest">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
