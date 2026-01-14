import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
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

            {/* Content Area */}
            <div className="relative min-h-screen">
                <BackgroundPattern />

                {/* Professional Tab Filter Bar */}
                <div className="sticky top-20 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 mb-12 shadow-sm">
                    <div className="container mx-auto px-4">
                        <div className="flex flex-col md:flex-row items-center justify-center py-4">
                            {/* Desktop: Centered Tabs, Mobile: Scrollable */}
                            <div className="w-full flex md:justify-center overflow-x-auto md:overflow-visible pb-2 md:pb-0 gap-8 hide-scrollbar">
                                <CategoryTab
                                    label="All Collection"
                                    isActive={selectedCategory === 'all'}
                                    onClick={() => handleCategoryChange('all')}
                                />
                                {CATEGORIES.map(cat => (
                                    <CategoryTab
                                        key={cat.id}
                                        label={cat.name}
                                        isActive={selectedCategory === cat.id}
                                        onClick={() => handleCategoryChange(cat.id)}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="flex flex-col">
                        {/* No Sidebar - Full Width Grid */}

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

        </div>
    );
};

const CategoryTab = ({ label, isActive, onClick }: { label: string, isActive: boolean, onClick: () => void }) => (
    <button
        onClick={onClick}
        className={`whitespace-nowrap uppercase tracking-widest text-xs font-bold transition-colors relative py-2 px-1 flex-shrink-0
        ${isActive ? 'text-premium-dark' : 'text-gray-400 hover:text-premium-purple'}`}
    >
        {label}
        {isActive && (
            <motion.div
                layoutId="activeCat"
                className="absolute -bottom-px left-0 right-0 h-0.5 bg-premium-gold"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
        )}
    </button>
);

