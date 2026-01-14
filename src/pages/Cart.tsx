import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Cart: React.FC = () => {
    const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();

    return (
        <div className="container mx-auto px-4 py-12 md:py-20">
            <h1 className="text-3xl md:text-4xl font-serif mb-8">Shopping Cart</h1>

            {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                    <ShoppingBag size={80} className="text-gray-300 mb-6" />
                    <h2 className="text-2xl font-serif text-gray-600 mb-4">Your cart is empty</h2>
                    <p className="text-gray-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
                    <Link to="/shop">
                        <button className="px-8 py-4 bg-premium-dark text-white rounded hover:bg-premium-purple transition-colors">
                            Start Shopping
                        </button>
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-6">
                        {cartItems.map(item => (
                            <div key={item.id} className="flex space-x-4 p-6 bg-white border border-gray-200 rounded-lg">
                                <div className="w-24 h-24 bg-gray-50 rounded overflow-hidden flex-shrink-0">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        onError={(e) => {
                                            const target = e.target as HTMLImageElement;
                                            target.src = "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600";
                                        }}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="flex-1 flex flex-col justify-between">
                                    <div>
                                        <h4 className="font-medium text-premium-dark text-lg">{item.name}</h4>
                                        <p className="text-premium-purple font-medium mt-2">₹{item.price.toLocaleString()}</p>
                                    </div>
                                    <div className="flex items-center justify-between mt-4">
                                        <div className="flex items-center border border-gray-200 rounded">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="w-10 h-10 flex items-center justify-center hover:bg-gray-50"
                                            >
                                                -
                                            </button>
                                            <span className="w-12 text-center">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="w-10 h-10 flex items-center justify-center hover:bg-gray-50"
                                            >
                                                +
                                            </button>
                                        </div>
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="text-gray-400 hover:text-red-500 transition-colors flex items-center space-x-2"
                                        >
                                            <Trash2 size={18} />
                                            <span>Remove</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Cart Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 sticky top-24">
                            <h3 className="text-xl font-serif mb-6">Order Summary</h3>
                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal ({cartItems.length} items)</span>
                                    <span>₹{cartTotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Shipping</span>
                                    <span className="text-green-600">FREE</span>
                                </div>
                                <div className="border-t border-gray-300 pt-3 mt-3">
                                    <div className="flex justify-between text-lg font-medium">
                                        <span>Total</span>
                                        <span>₹{cartTotal.toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>
                            <Link to="/checkout">
                                <button className="w-full py-4 bg-premium-dark text-white text-sm uppercase tracking-widest hover:bg-premium-purple transition-colors flex items-center justify-center">
                                    Proceed to Checkout <ArrowRight size={18} className="ml-2" />
                                </button>
                            </Link>
                            <Link to="/shop">
                                <button className="w-full mt-3 py-3 border border-gray-300 text-gray-700 text-sm hover:bg-gray-100 transition-colors">
                                    Continue Shopping
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
