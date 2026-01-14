import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../../data/mockData';

export const BentoGrid = () => {
    // We want to highlight AD Jewellery (index 1) differently or specific layout
    // Layout: 
    // [ Large Square (AD) ] [ Tall Rect (Gold) ]
    // [ Wide Rect (Antique) ] [ Square (Pearl) ]

    // Mapping categories to grid areas for a custom bento layout


    return (
        <section className="py-16 md:py-24 bg-premium-cream">
            <div className="container mx-auto px-4">
                <div className="flex flex-col items-center text-center mb-12 md:mb-16">
                    <span className="text-premium-gold uppercase tracking-[0.3em] text-xs font-semibold mb-4">Discover</span>
                    <h2 className="text-3xl md:text-5xl font-serif text-premium-dark mb-6">Curated Collections</h2>
                    <div className="w-24 h-[1px] bg-premium-gold/30" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px] md:auto-rows-[300px]">
                    {CATEGORIES.map((category, index) => {
                        // Customizing grid position based on ID for better control is safer than index
                        let className = "relative group overflow-hidden cursor-pointer";
                        if (category.id === 'ad-jewellery') className += " md:col-span-2 md:row-span-2";
                        else if (category.id === 'one-gram-gold') className += " md:col-span-1 md:row-span-2";
                        else className += " md:col-span-1 md:row-span-1";

                        return (
                            <motion.div
                                key={category.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.6 }}
                                className={className}
                            >
                                <Link to={`/shop?category=${category.id}`} className="block w-full h-full">
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500 z-10" />
                                    <img
                                        src={category.image}
                                        alt={category.name}
                                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out"
                                    />

                                    {/* Border Overlay on Hover */}
                                    <div className="absolute inset-4 border border-white/0 group-hover:border-white/50 transition-all duration-700 z-20 scale-95 group-hover:scale-100" />

                                    <div className="absolute inset-0 z-20 flex flex-col justify-end p-8">
                                        <h3 className="text-white font-serif text-2xl md:text-3xl mb-2 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                                            {category.name}
                                        </h3>
                                        <div className="flex items-center text-premium-gold-light text-xs uppercase tracking-widest font-medium transform opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                                            <span className="mr-2">View Collection</span>
                                            <ArrowRight size={14} />
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
