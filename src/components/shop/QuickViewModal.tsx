import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Star, Check } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import type { Product } from '../../data/mockData';

interface QuickViewModalProps {
    product: Product | null;
    isOpen: boolean;
    onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, isOpen, onClose }) => {
    const { addToCart } = useCart();
    const [isAdded, setIsAdded] = React.useState(false);

    if (!product) return null;

    const handleAddToCart = () => {
        addToCart(product);
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[70] w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-xl shadow-2xl flex flex-col md:flex-row"
                    >
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 z-10 p-2 bg-white/80 rounded-full hover:bg-white text-gray-500 hover:text-black transition-colors"
                        >
                            <X size={24} />
                        </button>

                        {/* Image Section */}
                        <div className="w-full md:w-1/2 bg-gray-50 relative aspect-square md:aspect-auto">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Details Section */}
                        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                            <div className="mb-2">
                                <span className="text-xs font-medium tracking-[0.2em] text-premium-purple uppercase">
                                    {product.category.replace(/-/g, ' ')}
                                </span>
                            </div>

                            <h2 className="text-3xl md:text-4xl font-serif text-premium-dark mb-4 leading-tight">
                                {product.name}
                            </h2>

                            <div className="flex items-center space-x-4 mb-6">
                                <span className="text-2xl font-medium text-premium-dark">
                                    ₹{product.price.toLocaleString()}
                                </span>
                                <div className="flex items-center text-yellow-400 text-sm">
                                    <Star size={16} fill="currentColor" />
                                    <Star size={16} fill="currentColor" />
                                    <Star size={16} fill="currentColor" />
                                    <Star size={16} fill="currentColor" />
                                    <Star size={16} fill="currentColor" className="text-gray-200" />
                                    <span className="ml-2 text-gray-400">(4.0)</span>
                                </div>
                            </div>

                            <p className="text-gray-600 leading-relaxed mb-8">
                                {product.description}
                                <br /><br />
                                Experience the elegance of Son Roopam's finest craftsmanship. This piece is designed to make you stand out with its intricate details and premium finish.
                            </p>

                            <div className="flex items-center space-x-4">
                                <button
                                    onClick={handleAddToCart}
                                    disabled={isAdded}
                                    className={`flex-1 py-4 px-8 rounded-full flex items-center justify-center space-x-2 transition-all duration-300 transform hover:-translate-y-1
                                        ${isAdded
                                            ? 'bg-green-600 text-white shadow-lg'
                                            : 'bg-premium-dark text-white hover:bg-premium-purple shadow-xl hover:shadow-premium-purple/20'
                                        }`}
                                >
                                    {isAdded ? (
                                        <>
                                            <Check size={20} />
                                            <span className="font-medium tracking-wide">ADDED TO CART</span>
                                        </>
                                    ) : (
                                        <>
                                            <ShoppingBag size={20} />
                                            <span className="font-medium tracking-wide">ADD TO CART</span>
                                        </>
                                    )}
                                </button>
                            </div>

                            <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500 uppercase tracking-wider">
                                <span>Free Shipping</span>
                                <span>•</span>
                                <span>Secure Payment</span>
                                <span>•</span>
                                <span>Authentic Design</span>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};
