import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
    title: "About | Our Story",
    description:
        "Discover the story behind lumiere.coffee — born from a passion for specialty coffee and a love for creating warm, unforgettable moments.",
};

const values = [
    {
        title: "Quality First",
        description:
            "We source only the finest single-origin beans, traceable to the farms of Aceh, Flores, and Toraja. Every harvest is hand-selected for peak flavor profile.",
        icon: "☕",
    },
    {
        title: "Sustainability",
        description:
            "We partner directly with local farmers using fair-trade practices, reducing our carbon footprint while empowering Indonesian coffee communities.",
        icon: "🌱",
    },
    {
        title: "Craftsmanship",
        description:
            "Our baristas undergo 200+ hours of training in latte art, extraction science, and sensory calibration. Every cup is a deliberate act of precision.",
        icon: "🎨",
    },
    {
        title: "Community",
        description:
            "lumiere.coffee is more than a cafe — it's a gathering space. We host cuppings, workshops, and community events to celebrate coffee culture together.",
        icon: "🤝",
    },
];

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-cream pt-24 pb-20">
            {/* Hero */}
            <section className="relative h-72 md:h-96 overflow-hidden mb-20">
                <Image
                    src="/images/about.jpg"
                    alt="About lumiere.coffee"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-brown-dark/60 flex items-center justify-center text-center px-4">
                    <div>
                        <span className="text-gold text-xs tracking-[0.3em] uppercase">Our Identity</span>
                        <h1 className="font-playfair text-5xl md:text-6xl font-bold text-cream mt-3">
                            About lumiere
                        </h1>
                    </div>
                </div>
            </section>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Philosophy */}
                <section className="mb-20">
                    <h2 className="font-playfair text-3xl md:text-4xl font-bold text-brown-dark mb-6">
                        Our Philosophy
                    </h2>
                    <div className="prose prose-lg text-charcoal/70 space-y-4 leading-relaxed">
                        <p>
                            The word <em>lumière</em> — French for &ldquo;light&rdquo; — is at the heart of everything we do. We believe coffee at its finest is transformative: it illuminates your morning, sparks conversation, and creates quiet moments of joy in an otherwise noisy world.
                        </p>
                        <p>
                            We reject the notion that great coffee needs to be complicated or intimidating. At lumiere.coffee, we have created a space where quality and comfort coexist — where you can explore the extraordinary complexity of a natural-processed Ethiopian coffee or simply enjoy a perfectly pulled espresso, no pretension required.
                        </p>
                        <p>
                            Every decision we make — from the beans we buy to the music we play — is guided by one question: <strong>Does this make the experience warmer?</strong>
                        </p>
                    </div>
                </section>

                {/* Vision & Mission */}
                <section className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-brown-dark rounded-2xl p-8 text-cream">
                        <div className="text-3xl mb-4">🔭</div>
                        <h3 className="font-playfair text-2xl font-bold mb-4">Our Vision</h3>
                        <p className="text-cream/70 leading-relaxed">
                            To become Indonesia&apos;s most beloved specialty coffee brand — a beacon of quality, warmth, and intentional hospitality that elevates everyday coffee into an extraordinary ritual.
                        </p>
                    </div>
                    <div className="bg-gold rounded-2xl p-8 text-brown-deeper">
                        <div className="text-3xl mb-4">🎯</div>
                        <h3 className="font-playfair text-2xl font-bold mb-4">Our Mission</h3>
                        <p className="text-brown-deeper/80 leading-relaxed">
                            To honor the farmers, the craft, and our community by serving coffees of exceptional quality in spaces designed to make every guest feel genuinely seen and welcomed.
                        </p>
                    </div>
                </section>

                {/* Values */}
                <section className="mb-20">
                    <h2 className="font-playfair text-3xl md:text-4xl font-bold text-brown-dark mb-10 text-center">
                        Our Core Values
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {values.map((v) => (
                            <div
                                key={v.title}
                                className="bg-warm border border-beige rounded-2xl p-7 hover:shadow-lg hover:shadow-brown/10 transition-all duration-300 hover:-translate-y-1"
                            >
                                <div className="text-4xl mb-4">{v.icon}</div>
                                <h4 className="font-playfair text-xl font-semibold text-brown-dark mb-3">
                                    {v.title}
                                </h4>
                                <p className="text-sm text-charcoal/65 leading-relaxed">{v.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Story */}
                <section>
                    <h2 className="font-playfair text-3xl md:text-4xl font-bold text-brown-dark mb-6">
                        The Story Behind lumiere
                    </h2>
                    <div className="space-y-4 text-charcoal/70 leading-relaxed">
                        <p>
                            lumiere.coffee was founded in early 2024 by Arya, a self-taught barista who spent three years travelling through coffee-growing regions of Indonesia, learning the language of the bean from the farmers themselves.
                        </p>
                        <p>
                            After working at specialty cafes in Melbourne and Tokyo, Arya returned to Jakarta with a clear vision: to create a cafe that honoured Indonesian coffee heritage while embracing global specialty standards. The result was lumiere — a name that captures both the warmth of the sun over Gayo highlands and the spark of inspiration that coffee ignites.
                        </p>
                        <p>
                            Today, lumiere.coffee serves hundreds of guests each day in a space designed to feel like a second home — where baristas remember your order, where strangers become friends over a shared appreciation of a perfectly pulled shot.
                        </p>
                    </div>
                </section>
            </div>
        </div>
    );
}
