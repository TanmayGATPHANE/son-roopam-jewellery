import { motion } from 'framer-motion';
import { ShoppingBag, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import type { Product } from '../../data/mockData';

export const ProductCard = ({ product }: { product: Product }) => {
    const { addToCart } = useCart();
    const navigate = useNavigate();

    return (
        <motion.div
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="group relative cursor-pointer"
            onClick={() => navigate(`/product/${product.id}`)}
        >
            <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 border border-transparent group-hover:border-premium-gold/30 transition-all duration-500">
                <motion.img
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    src={product.image}
                    alt={product.name}
                    onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600";
                    }}
                    className="w-full h-full object-cover"
                />

                {/* Overlay Actions */}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            addToCart(product);
                        }}
                        className="w-10 h-10 bg-white text-premium-dark rounded-full flex items-center justify-center transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-premium-gold hover:text-white shadow-lg"
                        title="Add to Cart"
                    >
                        <ShoppingBag size={18} strokeWidth={1.5} />
                    </button>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/product/${product.id}`);
                        }}
                        className="w-10 h-10 bg-white text-premium-dark rounded-full flex items-center justify-center transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75 hover:bg-premium-gold hover:text-white shadow-lg"
                        title="View Details"
                    >
                        <Eye size={18} strokeWidth={1.5} />
                    </button>
                </div>

                {/* New Label */}
                {Math.random() > 0.7 && (
                    <span className="absolute top-3 left-3 bg-white/95 text-[10px] uppercase tracking-[0.2em] font-medium px-3 py-1 shadow-sm text-premium-dark">
                        New
                    </span>
                )}
            </div>

            <div className="mt-3 md:mt-5 text-center px-1 md:px-2">
                <h3 className="text-sm md:text-base font-serif mb-1 group-hover:text-premium-purple transition-colors duration-300 tracking-wide line-clamp-1">{product.name}</h3>
                <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] mb-1 md:mb-2 line-clamp-1">{product.category.replace(/-/g, ' ')}</p>
                <div className="flex items-center justify-center space-x-2">
                    <span className="text-premium-dark font-medium">₹{product.price.toLocaleString()}</span>
                </div>
            </div>
        </motion.div>
    );
};
