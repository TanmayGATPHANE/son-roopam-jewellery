
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const REVIEWS = [
    {
        id: 1,
        text: "The craftsmanship is simply breathtaking. I bought the antique gold necklace for my wedding, and it was the highlight of my attire. Truly royal!",
        author: "Priya Sharma",
        location: "Mumbai"
    },
    {
        id: 2,
        text: "Exceptional quality and service. The online consultation helped me pick the perfect diamond ring. It looks even better in person. Highly recommended.",
        author: "Anjali Gupta",
        location: "Delhi"
    },
    {
        id: 3,
        text: "I love their commitment to tradition. Every piece feels like it has a soul. The 'Temple Collection' is my absolute favorite. Will shop again!",
        author: "Meera Reddy",
        location: "Hyderabad"
    }
];

export const Testimonials = () => {
    return (
        <section className="py-16 md:py-24 bg-premium-dark text-white relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <pattern id="pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                        <circle cx="2" cy="2" r="1" fill="currentColor" />
                    </pattern>
                    <rect width="100%" height="100%" fill="url(#pattern)" />
                </svg>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col items-center text-center mb-12 md:mb-16">
                    <Quote className="text-premium-gold mb-6 opacity-80" size={48} />
                    <h2 className="text-3xl md:text-5xl font-serif mb-6">Voice of Elegance</h2>
                    <div className="w-24 h-[1px] bg-premium-gold/30" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 max-w-6xl mx-auto">
                    {REVIEWS.map((review, index) => (
                        <motion.div
                            key={review.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                            className="bg-white/5 p-8 border border-white/10 rounded-sm relative group hover:bg-white/10 transition-colors duration-300"
                        >
                            <p className="text-gray-300 text-lg font-light leading-relaxed mb-6 italic">
                                "{review.text}"
                            </p>
                            <div className="flex items-center space-x-4">
                                <div className="w-10 h-[1px] bg-premium-gold" />
                                <div>
                                    <h5 className="font-serif text-lg text-premium-gold">{review.author}</h5>
                                    <span className="text-xs uppercase tracking-widest text-gray-500">{review.location}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
