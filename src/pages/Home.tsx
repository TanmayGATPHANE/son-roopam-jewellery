import React from 'react';
import { Hero } from '../components/home/Hero';
import { BentoGrid } from '../components/home/BentoGrid';
import { FeaturedCollection } from '../components/home/FeaturedCollection';
import { Testimonials } from '../components/home/Testimonials';
import { InstagramFeed } from '../components/home/InstagramFeed';
import { AboutBrand } from '../components/home/AboutBrand';
import { Truck, ShieldCheck, Star } from 'lucide-react';

export const Home: React.FC = () => {
    return (
        <div className="bg-white min-h-screen">
            <Hero />

            {/* Features Stripe - Redesigned to be more subtle */}
            <section className="py-8 bg-premium-cream border-b border-premium-gold/10">
                <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="flex items-center justify-center space-x-3 text-premium-dark">
                        <Star className="text-premium-gold" size={20} strokeWidth={1.5} />
                        <div className="text-left">
                            <h4 className="font-serif text-base tracking-wide">Gold Forming Experts</h4>
                            <p className="text-xs text-gray-500 uppercase tracking-widest">25+ Years of Trust</p>
                        </div>
                    </div>
                    <div className="flex items-center justify-center space-x-3 text-premium-dark">
                        <ShieldCheck className="text-premium-gold" size={20} strokeWidth={1.5} />
                        <div className="text-left">
                            <h4 className="font-serif text-base tracking-wide">Premium Imitation</h4>
                            <p className="text-xs text-gray-500 uppercase tracking-widest">Kundan & Diamond</p>
                        </div>
                    </div>
                    <div className="flex items-center justify-center space-x-3 text-premium-dark">
                        <Truck className="text-premium-gold" size={20} strokeWidth={1.5} />
                        <div className="text-left">
                            <h4 className="font-serif text-base tracking-wide">Pan-India Retail</h4>
                            <p className="text-xs text-gray-500 uppercase tracking-widest">Best Quality & Price</p>
                        </div>
                    </div>
                </div>
            </section>

            <AboutBrand />

            <FeaturedCollection />

            <BentoGrid />

            <Testimonials />

            {/* Wholesale Banner */}
            <section className="py-24 bg-premium-dark text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <img
                        src="https://images.unsplash.com/photo-1620760460305-64bc14ae0193?auto=format&fit=crop&q=80&w=2000"
                        alt="Background"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h2 className="text-4xl md:text-5xl font-serif mb-6">Partner With Us</h2>
                    <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-10 font-light">
                        Join our network of successful retailers. We provide premium quality jewellery at wholesale prices with complete business support.
                    </p>
                    <button className="px-12 py-4 bg-white text-premium-dark uppercase tracking-[0.2em] text-sm font-medium hover:bg-premium-gold hover:text-white transition-all duration-300">
                        Become a Reseller
                    </button>
                </div>
            </section>

            <InstagramFeed />
        </div>
    );
};
