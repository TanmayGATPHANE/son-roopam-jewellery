import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, ChevronDown, Check } from 'lucide-react';
import { ProductCard } from '../components/shop/ProductCard';
import { ShopBanner } from '../components/shop/ShopBanner';
import { PRODUCTS, CATEGORIES } from '../data/mockData';
import type { Product } from '../data/mockData';

// Background Pattern Component
const BackgroundPattern = () => (
    <div className="absolute inset-0 pointer-events-none opacity-[0.03] overflow-hidden">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern id="floral" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                    <path d="M50 0 C60 20 80 20 100 0 C80 20 80 40 100 50 C80 60 80 80 100 100 C80 80 60 80 50 100 C40 80 20 80 0 100 C20 80 20 60 0 50 C20 40 20 20 0 0 C20 20 40 20 50 0 Z" fill="currentColor" />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#floral)" />
        </svg>
    </div>
);

export const Shop: React.FC = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const categoryParam = searchParams.get('category');
    const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

    // State
    const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam || 'all');

    useEffect(() => {
        if (categoryParam) {
            setSelectedCategory(categoryParam);
        } else {
            setSelectedCategory('all');
        }
    }, [categoryParam]);

    const handleCategoryChange = (catId: string) => {
        setSelectedCategory(catId);
        if (catId === 'all') {
            searchParams.delete('category');
        } else {
            searchParams.set('category', catId);
        }
        setSearchParams(searchParams);
        setIsMobileFilterOpen(false);
    };

    const filteredProducts: Product[] = selectedCategory === 'all'
        ? PRODUCTS
        : PRODUCTS.filter(p => p.category === selectedCategory);

    return (
        <div className="bg-white min-h-screen relative">
            {/* Header Banner */}
            <ShopBanner
                title="The Royal Collection"
                subtitle="Curated for Royalty"
                image="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=2075"
                height="medium"
            />

            <div className="container mx-auto px-4 py-16 relative">
                <BackgroundPattern />

                <div className="flex flex-col lg:flex-row gap-12 relative z-10">
                    {/* Mobile Filter Toggle */}
                    <div className="lg:hidden mb-6">
                        <button
                            onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
                            className="w-full flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg shadow-sm"
                        >
                            <span className="font-serif text-lg">Filter Categories</span>
                            <ChevronDown className={`transform transition-transform ${isMobileFilterOpen ? 'rotate-180' : ''}`} />
                        </button>
                    </div>

                    {/* Sidebar Filters - Glassmorphism Style */}
                    <motion.aside
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className={`w-full lg:w-72 flex-shrink-0 lg:block ${isMobileFilterOpen ? 'block' : 'hidden'}`}
                    >
                        <div className="sticky top-24 bg-white/80 backdrop-blur-lg p-6 rounded-2xl border border-white/50 shadow-xl shadow-premium-purple/5">
                            <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
                                <h3 className="text-xl font-serif text-premium-dark">Categories</h3>
                                <Filter size={18} className="text-premium-purple" />
                            </div>

                            <ul className="space-y-2">
                                <li>
                                    <CategoryButton
                                        label="All Jewellery"
                                        active={selectedCategory === 'all'}
                                        onClick={() => handleCategoryChange('all')}
                                    />
                                </li>
                                {CATEGORIES.map(cat => (
                                    <li key={cat.id}>
                                        <CategoryButton
                                            label={cat.name}
                                            active={selectedCategory === cat.id}
                                            onClick={() => handleCategoryChange(cat.id)}
                                        />
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.aside>

                    {/* Product Grid */}
                    <div className="flex-1">
                        <div className="mb-8 flex items-center justify-between">
                            <p className="text-gray-500 font-light">
                                Showing <span className="font-semibold text-premium-dark">{filteredProducts.length}</span> exquisite pieces
                            </p>
                            {/* Sort could go here */}
                        </div>

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={selectedCategory}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                variants={{
                                    hidden: { opacity: 0 },
                                    visible: {
                                        opacity: 1,
                                        transition: { staggerChildren: 0.1 }
                                    },
                                    exit: { opacity: 0 }
                                }}
                                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
                            >
                                {filteredProducts.map((product, index) => {
                                    // Hero product logic: First item spans 2 cols if on large screen and index is 0
                                    const isHero = index === 0;

                                    return (
                                        <React.Fragment key={product.id}>
                                            <motion.div
                                                variants={{
                                                    hidden: { opacity: 0, y: 30 },
                                                    visible: {
                                                        opacity: 1,
                                                        y: 0,
                                                        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
                                                    }
                                                }}
                                                className={`
                                                    ${isHero ? 'sm:col-span-2 lg:col-span-2 row-span-2' : ''}
                                                `}
                                            >
                                                <ProductCard product={product} />
                                            </motion.div>

                                            {/* Promotional Banner Insert - After 6th item */}
                                            {index === 5 && (
                                                <motion.div
                                                    variants={{
                                                        hidden: { opacity: 0 },
                                                        visible: { opacity: 1 }
                                                    }}
                                                    className="col-span-1 sm:col-span-2 lg:col-span-3 py-16"
                                                >
                                                    <ShopBanner
                                                        title="Bridal Perfection"
                                                        subtitle="Featured Collection"
                                                        image="https://images.unsplash.com/photo-1626784215021-2e39ccf971cd?auto=format&fit=crop&q=80&w=2070"
                                                        height="small"
                                                        align="left"
                                                    />
                                                </motion.div>
                                            )}
                                        </React.Fragment>
                                    );
                                })}
                            </motion.div>
                        </AnimatePresence>

                        {filteredProducts.length === 0 && (
                            <div className="py-24 text-center">
                                <h3 className="text-2xl font-serif text-gray-400 mb-4">No treasures found</h3>
                                <p className="text-gray-500">Try selecting a different category.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

const CategoryButton = ({ label, active, onClick }: { label: string, active: boolean, onClick: () => void }) => (
    <button
        onClick={onClick}
        className={`w-full text-left px-4 py-3 rounded-sm transition-all duration-300 flex items-center justify-between group border-l-2
        ${active
                ? 'bg-premium-gold/5 border-premium-gold text-premium-dark font-medium'
                : 'border-transparent text-gray-500 hover:bg-gray-50 hover:text-premium-dark'
            }`}
    >
        <span className="tracking-wide text-sm uppercase">{label}</span>
        {active && <Check size={16} className="text-premium-gold" />}
        {!active && <div className="w-1.5 h-1.5 rounded-full bg-premium-gold/30 opacity-0 group-hover:opacity-100 transition-opacity" />}
    </button>
);
