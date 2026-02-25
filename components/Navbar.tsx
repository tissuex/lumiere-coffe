"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Coffee } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
    { href: "/about", label: "About" },
    { href: "/#menu", label: "Menu" },
    { href: "/#location", label: "Location" },
    { href: "/testimonials", label: "Testimonials" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleNavClick = () => setIsOpen(false);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                    ? "bg-cream/95 backdrop-blur-md shadow-sm border-b border-beige"
                    : "bg-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 md:h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 bg-brown rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
                            <Coffee className="w-4 h-4 text-cream" />
                        </div>
                        <span className="font-playfair text-xl font-bold text-brown-dark tracking-wide">
                            lumiere<span className="text-gold">.coffee</span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`text-sm font-medium tracking-widest uppercase transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:h-px after:bg-gold after:transition-all after:duration-300 ${pathname === link.href
                                        ? "text-brown after:w-full"
                                        : "text-charcoal hover:text-brown after:w-0 hover:after:w-full"
                                    }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <Link
                            href="/menu"
                            className="px-5 py-2 bg-brown text-cream text-sm font-medium tracking-widest uppercase rounded-full hover:bg-brown-dark transition-all duration-300 hover:shadow-lg hover:shadow-brown/20"
                        >
                            Order Now
                        </Link>
                    </nav>

                    {/* Mobile Burger */}
                    <button
                        className="md:hidden p-2 text-brown hover:text-brown-dark transition-colors"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="md:hidden bg-cream/98 backdrop-blur-md border-t border-beige overflow-hidden"
                    >
                        <nav className="flex flex-col px-6 py-6 gap-4">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.href}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.08 }}
                                >
                                    <Link
                                        href={link.href}
                                        onClick={handleNavClick}
                                        className="text-base font-medium text-charcoal hover:text-brown transition-colors duration-200 block py-2 border-b border-beige/50"
                                    >
                                        {link.label}
                                    </Link>
                                </motion.div>
                            ))}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: navLinks.length * 0.08 }}
                            >
                                <Link
                                    href="/menu"
                                    onClick={handleNavClick}
                                    className="mt-2 block text-center py-3 bg-brown text-cream font-medium rounded-full hover:bg-brown-dark transition-colors"
                                >
                                    Order Now
                                </Link>
                            </motion.div>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
