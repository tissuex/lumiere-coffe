import { Metadata } from "next";
import TestimonialCard from "@/components/TestimonialCard";

export const metadata: Metadata = {
    title: "Testimonials | Guest Reviews",
    description:
        "Read what our guests say about their lumiere.coffee experience — real stories from real coffee lovers.",
};

const testimonials = [
    { id: 1, name: "Anisa Rahma", role: "Coffee Enthusiast", rating: 5, review: "The Lumiere Latte is absolutely divine. I've been a regular since day one — the atmosphere is cozy, the coffee is exceptional, and the team always makes you feel at home. Truly the best cafe in Jakarta.", avatar: "AR", color: "bg-brown-light" },
    { id: 2, name: "Bima Santoso", role: "Freelance Designer", rating: 5, review: "My go-to place for a productive work session. The espresso keeps me focused, and the aesthetic is so Instagram-worthy. Highly recommend the Signature Espresso! The cold brew tonic is also incredible.", avatar: "BS", color: "bg-gold" },
    { id: 3, name: "Dewi Kusuma", role: "University Student", rating: 5, review: "Best matcha latte in Jakarta, hands down. The quality is consistently high and the prices are very reasonable for a specialty cafe. I always leave happier than when I arrived.", avatar: "DK", color: "bg-brown" },
    { id: 4, name: "Fahri Alamsyah", role: "Entrepreneur", rating: 5, review: "I host my client meetings here regularly. The ambiance is professional yet relaxed, the wifi is fast, and the staff are incredibly attentive. The honey flat white is my go-to — perfect every time.", avatar: "FA", color: "bg-brown-dark" },
    { id: 5, name: "Gita Purnama", role: "Photographer", rating: 5, review: "Every corner of lumiere.coffee is a photo opportunity. More importantly, the coffee actually tastes as good as it looks. The croissant paired with piccolo latte is an unbeatable combination.", avatar: "GP", color: "bg-brown-light" },
    { id: 6, name: "Hendra Wijaya", role: "Teacher", rating: 4, review: "I discovered lumiere.coffee in December and nearly didn't leave. The caramel macchiato is rich and perfectly balanced — not too sweet, not too bitter. The books and plants vibe gives it a unique character.", avatar: "HW", color: "bg-gold" },
    { id: 7, name: "Indah Permata", role: "Marketing Manager", rating: 5, review: "Excellent from start to finish. The staff greeted me by name on my third visit. That level of personal touch is rare. The avocado toast is the best breakfast option I've found in the area.", avatar: "IP", color: "bg-brown" },
    { id: 8, name: "Joko Susanto", role: "Software Engineer", rating: 5, review: "I work remotely 3 days a week and lumiere.coffee has become my unofficial office. Great coffee, great music, great people. The cold brew tonic at 3pm is my favorite afternoon ritual.", avatar: "JS", color: "bg-brown-dark" },
    { id: 9, name: "Kartika Sari", role: "Content Creator", rating: 5, review: "I've shot over 50 flat lays here. The staff are always accommodating, the food is always beautiful, and the espresso keeps the creative juices flowing. A gem in the heart of Jakarta.", avatar: "KS", color: "bg-brown-light" },
];

export default function TestimonialsPage() {
    return (
        <div className="min-h-screen bg-cream pt-24 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-14">
                    <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">Voices</span>
                    <h1 className="font-playfair text-5xl md:text-6xl font-bold text-brown-dark mt-3 mb-4">
                        Guest Stories
                    </h1>
                    <p className="text-charcoal/60 max-w-lg mx-auto">
                        Real experiences shared by the people who make lumiere.coffee worth every morning.
                    </p>
                    {/* Overall rating */}
                    <div className="inline-flex items-center gap-3 mt-6 px-6 py-3 bg-warm border border-beige rounded-full">
                        <div className="flex">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <span key={i} className="text-gold text-xl">★</span>
                            ))}
                        </div>
                        <span className="font-semibold text-brown-dark">4.9</span>
                        <span className="text-charcoal/50 text-sm">based on 500+ reviews</span>
                    </div>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {testimonials.map((t, i) => (
                        <TestimonialCard
                            key={t.id}
                            name={t.name}
                            role={t.role}
                            rating={t.rating}
                            review={t.review}
                            avatar={t.avatar}
                            color={t.color}
                            index={i}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
