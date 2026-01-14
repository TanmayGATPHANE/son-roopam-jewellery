import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, Share2, Star, ChevronLeft, ChevronRight, Check, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/mockData';
import type { Product } from '../data/mockData';

export const ProductDetails = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { addToCart } = useCart();

    const [product, setProduct] = useState<Product | null>(null);
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const [isAdded, setIsAdded] = useState(false);

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    useEffect(() => {
        const found = PRODUCTS.find(p => p.id === id);
        if (found) {
            setProduct(found);
        } else {
            // Handle not found
            navigate('/shop');
        }
    }, [id, navigate]);

    if (!product) return null;

    // Mock multiple images if not present (using the main image 4 times for demo)
    const galleryImages = product.images || [product.image, product.image, product.image, product.image];

    const handleAddToCart = () => {
        addToCart(product);
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    const handleBuyNow = () => {
        addToCart(product);
        navigate('/cart'); // Or direct to checkout
    };

    return (
        <div className="min-h-screen bg-white pt-24 pb-16">
            <div className="container mx-auto px-4 md:px-8">
                {/* Breadcrumb / Back */}
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center text-gray-500 hover:text-premium-dark transition-colors mb-8 group"
                >
                    <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="ml-1 uppercase tracking-widest text-xs font-medium">Back to Collection</span>
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                    {/* Left: Image Gallery */}
                    <div className="space-y-4">
                        {/* Main Image */}
                        <div className="relative aspect-[4/5] bg-gray-50 overflow-hidden rounded-sm group">
                            <motion.img
                                key={activeImageIndex}
                                initial={{ opacity: 0, scale: 1.1 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5 }}
                                src={galleryImages[activeImageIndex]}
                                alt={product.name}
                                onError={(e) => {
                                    const target = e.target as HTMLImageElement;
                                    target.src = "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600";
                                }}
                                className="w-full h-full object-cover"
                            />

                            {/* Navigation Arrows (visible on hover) */}
                            <div className="absolute inset-0 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setActiveImageIndex(prev => (prev === 0 ? galleryImages.length - 1 : prev - 1));
                                    }}
                                    className="w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center text-premium-dark shadow-md transition-colors"
                                >
                                    <ChevronLeft size={20} />
                                </button>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setActiveImageIndex(prev => (prev === galleryImages.length - 1 ? 0 : prev + 1));
                                    }}
                                    className="w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center text-premium-dark shadow-md transition-colors"
                                >
                                    <ChevronRight size={20} />
                                </button>
                            </div>
                        </div>

                        {/* Thumbnails */}
                        <div className="grid grid-cols-4 gap-4">
                            {galleryImages.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveImageIndex(idx)}
                                    className={`relative aspect-square bg-gray-50 rounded-sm overflow-hidden border-2 transition-all
                                        ${activeImageIndex === idx ? 'border-premium-gold' : 'border-transparent hover:border-gray-200'}
                                    `}
                                >
                                    <img
                                        src={img}
                                        alt={`View ${idx + 1}`}
                                        onError={(e) => {
                                            const target = e.target as HTMLImageElement;
                                            target.src = "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600";
                                        }}
                                        className="w-full h-full object-cover"
                                    />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Right: Product Info */}
                    <div className="flex flex-col">
                        <div className="mb-4">
                            <span className="text-sm font-medium tracking-[0.2em] text-premium-purple uppercase">
                                {product.category.replace(/-/g, ' ')}
                            </span>
                        </div>

                        <h1 className="text-3xl md:text-5xl font-serif text-premium-dark mb-6 leading-tight">
                            {product.name}
                        </h1>

                        <div className="flex items-center space-x-6 mb-8">
                            <span className="text-3xl font-medium text-premium-dark">
                                ₹{product.price.toLocaleString()}
                            </span>
                            <div className="flex items-center text-yellow-400 text-sm">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={16} fill={i < 4 ? "currentColor" : "none"} className={i >= 4 ? "text-gray-300" : ""} />
                                ))}
                                <span className="ml-2 text-gray-500 font-medium">(42 Reviews)</span>
                            </div>
                        </div>

                        <p className="text-gray-600 leading-relaxed mb-10 text-lg font-light">
                            {product.description}
                            <br /><br />
                            Handcrafted with precision, this piece embodies the royal heritage of Son Roopam.
                            Perfect for special occasions, it adds a touch of timeless elegance to your ensemble.
                        </p>

                        {/* Actions */}
                        <div className="flex flex-col sm:flex-row gap-4 mb-8">
                            <button
                                onClick={handleAddToCart}
                                disabled={isAdded}
                                className={`flex-1 py-4 px-8 rounded-full flex items-center justify-center space-x-2 transition-all duration-300 transform active:scale-95
                                    ${isAdded
                                        ? 'bg-green-600 text-white shadow-lg'
                                        : 'bg-white border text-premium-dark border-premium-dark hover:bg-gray-50'
                                    }`}
                            >
                                {isAdded ? (
                                    <>
                                        <Check size={20} />
                                        <span className="font-medium tracking-wide">ADDED</span>
                                    </>
                                ) : (
                                    <>
                                        <ShoppingBag size={20} />
                                        <span className="font-medium tracking-wide">ADD TO CART</span>
                                    </>
                                )}
                            </button>

                            <button
                                onClick={handleBuyNow}
                                className="flex-1 py-4 px-8 rounded-full bg-premium-dark text-white flex items-center justify-center space-x-2 shadow-xl hover:bg-premium-purple transition-all duration-300 transform hover:-translate-y-1 active:scale-95"
                            >
                                <span className="font-medium tracking-wide">BUY NOW</span>
                                <ArrowRight size={20} />
                            </button>
                        </div>

                        {/* Trust Badges */}
                        <div className="grid grid-cols-2 gap-6 pt-8 border-t border-gray-100">
                            <div className="flex items-center space-x-3">
                                <div className="p-2 bg-premium-gold/10 rounded-full text-premium-dark">
                                    <Check size={18} />
                                </div>
                                <span className="text-xs font-bold uppercase tracking-wider text-gray-600">Authentic Certified</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <div className="p-2 bg-premium-gold/10 rounded-full text-premium-dark">
                                    <Share2 size={18} />
                                </div>
                                <span className="text-xs font-bold uppercase tracking-wider text-gray-600">Secure Delivery</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
