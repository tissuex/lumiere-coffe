"use client";

import Link from "next/link";
import { Coffee, Instagram, Facebook, Twitter, Mail, Phone, MapPin } from "lucide-react";

const socialLinks = [
    { href: "https://instagram.com/lumiere.coffee", icon: Instagram, label: "Instagram" },
    { href: "https://facebook.com/lumiere.coffee", icon: Facebook, label: "Facebook" },
    { href: "https://twitter.com/lumiere_coffee", icon: Twitter, label: "Twitter" },
];

const navLinks = [
    { href: "/about", label: "About Us" },
    { href: "/menu", label: "Our Menu" },
    { href: "/#location", label: "Location" },
    { href: "/testimonials", label: "Testimonials" },
];

export default function Footer() {
    return (
        <footer className="bg-brown-deeper text-cream/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4 group">
                            <div className="w-9 h-9 bg-gold/20 border border-gold/40 rounded-full flex items-center justify-center">
                                <Coffee className="w-4 h-4 text-gold" />
                            </div>
                            <span className="font-playfair text-xl font-bold text-cream">
                                lumiere<span className="text-gold">.coffee</span>
                            </span>
                        </Link>
                        <p className="text-sm text-cream/60 leading-relaxed mb-6">
                            Where every cup tells a story. Crafting moments of warmth, one brew at a time.
                        </p>
                        <div className="flex gap-3">
                            {socialLinks.map(({ href, icon: Icon, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    className="w-9 h-9 rounded-full bg-cream/10 hover:bg-gold/20 flex items-center justify-center transition-all duration-300 hover:scale-110"
                                >
                                    <Icon className="w-4 h-4 text-cream/70 hover:text-gold" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h4 className="font-playfair text-cream text-base font-semibold mb-5">Navigate</h4>
                        <ul className="space-y-3">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-cream/60 hover:text-gold transition-colors duration-200"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-playfair text-cream text-base font-semibold mb-5">Contact</h4>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                                <span className="text-sm text-cream/60">
                                    Jl. Kebon Sirih No. 12<br />Jakarta Pusat, 10110
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-4 h-4 text-gold shrink-0" />
                                <a href="tel:+6281234567890" className="text-sm text-cream/60 hover:text-gold transition-colors">
                                    +62 812-3456-7890
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-4 h-4 text-gold shrink-0" />
                                <a href="mailto:hello@lumiere.coffee" className="text-sm text-cream/60 hover:text-gold transition-colors">
                                    hello@lumiere.coffee
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Hours */}
                    <div>
                        <h4 className="font-playfair text-cream text-base font-semibold mb-5">Hours</h4>
                        <ul className="space-y-2">
                            <li className="flex justify-between text-sm">
                                <span className="text-cream/60">Mon – Fri</span>
                                <span className="text-cream/80">07:00 – 22:00</span>
                            </li>
                            <li className="flex justify-between text-sm">
                                <span className="text-cream/60">Saturday</span>
                                <span className="text-cream/80">08:00 – 23:00</span>
                            </li>
                            <li className="flex justify-between text-sm">
                                <span className="text-cream/60">Sunday</span>
                                <span className="text-cream/80">09:00 – 21:00</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-cream/10 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-cream/40">
                        © {new Date().getFullYear()} lumiere.coffee. All rights reserved.
                    </p>
                    <p className="text-xs text-cream/40">
                        Crafted with ♥ for coffee lovers
                    </p>
                </div>
            </div>
        </footer>
    );
}
