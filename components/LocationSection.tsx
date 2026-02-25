"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Phone } from "lucide-react";

const infoItems = [
    {
        icon: MapPin,
        title: "Address",
        lines: ["Jl. Kebon Sirih No. 12", "Jakarta Pusat, 10110", "DKI Jakarta, Indonesia"],
    },
    {
        icon: Clock,
        title: "Opening Hours",
        lines: ["Mon – Fri: 07:00 – 22:00", "Saturday: 08:00 – 23:00", "Sunday: 09:00 – 21:00"],
    },
    {
        icon: Phone,
        title: "Contact",
        lines: ["+62 812-3456-7890", "hello@lumiere.coffee"],
    },
];

export default function LocationSection() {
    return (
        <section id="location" className="section-padding bg-beige-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-14"
                >
                    <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">Find Us</span>
                    <h2 className="font-playfair text-4xl md:text-5xl font-bold text-brown-dark mt-3 mb-4">
                        Visit Us in Person
                    </h2>
                    <p className="text-charcoal/60 max-w-lg mx-auto">
                        Come experience the warmth of lumiere.coffee. We are conveniently located in the heart of Jakarta Pusat.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
                    {/* Map */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="rounded-2xl overflow-hidden shadow-xl shadow-brown/10 h-80 lg:h-auto min-h-80"
                    >
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.6652073855744!2d106.82760591476892!3d-6.186896595505636!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5d2e764b12d%3A0x3d2ad6e1e0e9bae8!2sJl.%20Kebon%20Sirih%2C%20Jakarta%20Pusat!5e0!3m2!1sen!2sid!4v1645000000000!5m2!1sen!2sid"
                            width="100%"
                            height="100%"
                            style={{ border: 0, minHeight: "320px" }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="lumiere.coffee location"
                            className="w-full h-full"
                        />
                    </motion.div>

                    {/* Info */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex flex-col gap-6 justify-center"
                    >
                        {infoItems.map(({ icon: Icon, title, lines }) => (
                            <div
                                key={title}
                                className="flex gap-5 p-6 bg-cream rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300"
                            >
                                <div className="w-12 h-12 bg-gold/15 rounded-xl flex items-center justify-center shrink-0">
                                    <Icon className="w-5 h-5 text-gold" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-brown-dark mb-2">{title}</h4>
                                    {lines.map((line, i) => (
                                        <p key={i} className="text-sm text-charcoal/60">
                                            {line}
                                        </p>
                                    ))}
                                </div>
                            </div>
                        ))}

                        <a
                            href="https://maps.google.com/?q=Jl.+Kebon+Sirih+Jakarta+Pusat"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 py-4 bg-brown text-cream font-medium tracking-widest uppercase text-sm rounded-full hover:bg-brown-dark transition-all duration-300 hover:shadow-lg hover:shadow-brown/25"
                        >
                            <MapPin className="w-4 h-4" />
                            Get Directions
                        </a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
