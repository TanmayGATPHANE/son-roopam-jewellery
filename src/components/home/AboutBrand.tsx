
import { motion } from 'framer-motion';

export const AboutBrand = () => {
    return (
        <section className="py-16 md:py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
                    {/* Image Side */}
                    <div className="w-full md:w-1/2 relative">
                        <div className="aspect-[4/5] overflow-hidden relative z-10">
                            <img
                                src="https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?auto=format&fit=crop&q=80&w=1000"
                                alt="Gold Forming Craftsmanship"
                                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                            />
                        </div>
                        {/* Decorative Background Element */}
                        <div className="absolute -top-6 -left-6 w-full h-full border border-premium-gold/30 z-0 hidden md:block" />
                    </div>

                    {/* Text Side */}
                    <div className="w-full md:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="text-premium-gold uppercase tracking-[0.2em] text-xs font-semibold mb-4 block">Our Legacy</span>
                            <h2 className="text-3xl md:text-5xl font-serif text-premium-dark mb-8 leading-tight">
                                25+ Years of <br />
                                <span className="italic text-premium-purple">Excellence</span>
                            </h2>
                            <p className="text-gray-500 leading-relaxed mb-6 font-light text-lg">
                                With over 25 years of manufacturing expertise and 15+ years of successfully running a retail chain across India, Son Roopam is your trusted destination for exquisite jewellery.
                            </p>
                            <p className="text-gray-500 leading-relaxed mb-8 font-light text-lg">
                                We specialize in all types of <strong className="text-premium-dark font-medium">Imitation, Gold Forming, Diamond, and Kundan Jewellery</strong>, bringing you the finest craftsmanship at the lowest possible prices. Experience the royalty of tradition today.
                            </p>
                            <button className="px-10 py-4 border border-premium-dark text-premium-dark uppercase tracking-widest text-sm font-medium hover:bg-premium-dark hover:text-white transition-all duration-300">
                                Read Our Story
                            </button>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};
