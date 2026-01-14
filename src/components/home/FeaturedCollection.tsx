
import { motion } from 'framer-motion';
import { ShoppingBag, Eye } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const PRODUCTS = [
    {
        id: '1',
        name: "Royal Polki Necklace",
        price: 12500,
        image: "https://images.unsplash.com/photo-1599643478518-17488fbbcd75?auto=format&fit=crop&q=80&w=800",
        category: "Gold"
    },
    {
        id: '2',
        name: "Diamond Solitaire Ring",
        price: 45000,
        image: "https://images.unsplash.com/photo-1605100804763-eb2fc76dce10?auto=format&fit=crop&q=80&w=800",
        category: "Diamond"
    },
    {
        id: '3',
        name: "Antique Temple Jhumka",
        price: 8900,
        image: "https://images.unsplash.com/photo-1617038220319-88af15999540?auto=format&fit=crop&q=80&w=800",
        category: "Antique"
    },
    {
        id: '4',
        name: "Pearl Choker Set",
        price: 5500,
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800",
        category: "Pearl"
    }
];

export const FeaturedCollection = () => {
    const { addToCart } = useCart();
    const navigate = useNavigate();

    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="flex flex-col items-center text-center mb-12 md:mb-16">
                    <span className="text-premium-gold uppercase tracking-[0.3em] text-xs font-semibold mb-4">New Arrivals</span>
                    <h2 className="text-3xl md:text-5xl font-serif text-premium-dark mb-6">Trending This Season</h2>
                    <div className="w-24 h-[1px] bg-premium-gold/30" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                    {PRODUCTS.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            className="group"
                        >
                            <div className="relative overflow-hidden mb-4 aspect-[3/4]">
                                {/* Image */}
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    onError={(e) => {
                                        const target = e.target as HTMLImageElement;
                                        target.src = "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600";
                                    }}
                                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                                />

                                {/* Overlay Actions */}
                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                                    <button
                                        onClick={() => addToCart(product as any)}
                                        className="p-3 bg-white text-premium-dark rounded-full hover:bg-premium-purple hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75 shadow-lg"
                                        title="Add to Cart"
                                    >
                                        <ShoppingBag size={18} />
                                    </button>
                                    <button
                                        onClick={() => navigate(`/product/${product.id}`)}
                                        className="p-3 bg-white text-premium-dark rounded-full hover:bg-premium-purple hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 delay-100 shadow-lg"
                                        title="View Details"
                                    >
                                        <Eye size={18} />
                                    </button>
                                </div>

                                {/* Badges */}
                                <div className="absolute top-4 left-4">
                                    <span className="px-3 py-1 bg-white/90 text-[10px] uppercase tracking-widest font-medium text-premium-dark backdrop-blur-sm">
                                        New
                                    </span>
                                </div>
                            </div>

                            {/* Info */}
                            <div className="text-center">
                                <span className="text-xs text-gray-400 uppercase tracking-widest block mb-2">{product.category}</span>
                                <h3
                                    onClick={() => navigate(`/product/${product.id}`)}
                                    className="font-serif text-lg text-premium-dark mb-2 group-hover:text-premium-purple transition-colors cursor-pointer"
                                >
                                    {product.name}
                                </h3>
                                <p className="text-premium-gold font-medium">₹{product.price.toLocaleString()}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mt-16">
                    <Link
                        to="/shop"
                        className="inline-block px-10 py-4 border border-premium-dark text-premium-dark uppercase tracking-widest text-sm font-medium hover:bg-premium-dark hover:text-white transition-all duration-300"
                    >
                        View All Products
                    </Link>
                </div>
            </div>
        </section>
    );
};
