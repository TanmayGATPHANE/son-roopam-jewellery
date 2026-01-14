import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export const Hero = () => {
    return (
        <div className="relative h-screen w-full overflow-hidden bg-premium-dark">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0">
                <img
                    src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=2070"
                    alt="Luxury Jewellery"
                    className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/60" />
            </div>

            {/* Ornamental Frame Border */}
            <div className="absolute inset-4 md:inset-8 border border-white/20 z-10 pointer-events-none" />

            {/* Content */}
            <div className="relative z-20 h-full flex flex-col items-center justify-center text-center text-white px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex items-center space-x-4 mb-6"
                >
                    <div className="h-[1px] w-8 bg-premium-gold" />
                    <span className="text-premium-gold tracking-[0.3em] uppercase text-xs md:text-sm font-medium">Est. 1995</span>
                    <div className="h-[1px] w-8 bg-premium-gold" />
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="font-serif text-4xl md:text-7xl lg:text-9xl mb-6 md:mb-8 tracking-tight leading-none"
                >
                    Timeless <span className="italic text-premium-gold-light font-light">Elegance</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="max-w-xl text-gray-200 text-lg md:text-xl font-light mb-10 leading-relaxed font-sans"
                >
                    Discover our exquisite collection of handcrafted jewellery, certified for purity and designed for grace.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="flex flex-col items-center space-y-8"
                >
                    <Link
                        to="/shop"
                        className="group relative px-10 py-4 bg-transparent border border-premium-gold/50 text-white overflow-hidden transition-all hover:border-premium-gold hover:scale-105 duration-300"
                    >
                        <span className="relative z-10 text-sm tracking-[0.2em] uppercase font-medium group-hover:text-premium-dark transition-colors">Explore Collection</span>
                        <div className="absolute inset-0 bg-premium-gold transform -translate-x-full transition-transform duration-500 ease-out group-hover:translate-x-0" />
                    </Link>

                    {/* Trust Badges */}
                    <div className="flex items-center space-x-8 text-white/60 text-xs tracking-widest uppercase">
                        <span>BIS Hallmarked</span>
                        <span className="w-1 h-1 bg-premium-gold rounded-full" />
                        <span>IGI Certified</span>
                        <span className="w-1 h-1 bg-premium-gold rounded-full" />
                        <span>Lifetime Warranty</span>
                    </div>
                </motion.div>
            </div>


        </div>
    );
};
