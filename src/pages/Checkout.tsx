import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, CreditCard, Banknote, Smartphone } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from '../components/common/Button';

export const Checkout: React.FC = () => {
    const { cartItems, cartTotal, clearCart } = useCart();
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            setSuccess(true);
            clearCart();
        }, 2000);
    };

    if (success) {
        return (
            <div className="container mx-auto px-4 min-h-[60vh] flex flex-col items-center justify-center text-center">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 10 }}
                    className="w-20 h-20 rounded-full bg-green-500 text-white flex items-center justify-center mb-6"
                >
                    <Check size={40} strokeWidth={3} />
                </motion.div>
                <h1 className="text-3xl md:text-4xl font-serif mb-4 text-premium-dark">Order Placed Successfully!</h1>
                <p className="text-gray-500 mb-8 max-w-md">
                    Thank you for shopping with Son Roopam Jewellery.<br />
                    Your order #SRJ-{Math.floor(Math.random() * 10000)} is awaiting processing.
                </p>
                <Button onClick={() => window.location.href = '/'}>Continue Shopping</Button>
            </div>
        );
    }

    if (cartItems.length === 0) {
        return (
            <div className="container mx-auto px-4 min-h-[50vh] flex flex-col items-center justify-center">
                <p className="text-xl text-gray-500 mb-6">Your bag is empty.</p>
                <Button onClick={() => window.location.href = '/shop'}>Go to Shop</Button>
            </div>
        );
    }

    return (
        <div className="bg-white min-h-screen pt-24 pb-20">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl md:text-5xl font-serif text-center mb-12">Checkout</h1>

                <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
                    {/* Form Section */}
                    <div className="flex-1">
                        <div className="bg-white p-8 rounded border border-gray-100 shadow-sm">
                            <h2 className="text-xl font-serif mb-6 pb-2 border-b border-gray-100">Shipping Details</h2>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">First Name</label>
                                        <input type="text" required placeholder="Enter name" className="w-full px-4 py-3 border border-gray-200 rounded focus:outline-none focus:border-premium-dark transition-colors" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Last Name</label>
                                        <input type="text" required placeholder="Enter surname" className="w-full px-4 py-3 border border-gray-200 rounded focus:outline-none focus:border-premium-dark transition-colors" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Phone Number</label>
                                    <input type="tel" required placeholder="+91 98765 43210" pattern="[0-9]{10}" className="w-full px-4 py-3 border border-gray-200 rounded focus:outline-none focus:border-premium-dark transition-colors" />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Email Address</label>
                                    <input type="email" required placeholder="you@example.com" className="w-full px-4 py-3 border border-gray-200 rounded focus:outline-none focus:border-premium-dark transition-colors" />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Address</label>
                                    <input type="text" required placeholder="Flat No, Building, Street Area" className="w-full px-4 py-3 border border-gray-200 rounded focus:outline-none focus:border-premium-dark transition-colors" />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">City</label>
                                        <input type="text" required placeholder="Mumbai" className="w-full px-4 py-3 border border-gray-200 rounded focus:outline-none focus:border-premium-dark transition-colors" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">PIN Code</label>
                                        <input type="text" required placeholder="400001" className="w-full px-4 py-3 border border-gray-200 rounded focus:outline-none focus:border-premium-dark transition-colors" />
                                    </div>
                                </div>

                                <div className="mt-10">
                                    <h2 className="text-xl font-serif mb-6 pb-2 border-b border-gray-100">Payment Method</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <label className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded cursor-pointer hover:border-premium-purple hover:bg-premium-cream transition-colors">
                                            <input type="radio" name="payment" defaultChecked className="hidden" />
                                            <CreditCard size={24} className="mb-2 text-premium-dark" />
                                            <span className="text-sm font-medium">Card</span>
                                        </label>
                                        <label className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded cursor-pointer hover:border-premium-purple hover:bg-premium-cream transition-colors">
                                            <input type="radio" name="payment" className="hidden" />
                                            <Smartphone size={24} className="mb-2 text-premium-dark" />
                                            <span className="text-sm font-medium">UPI</span>
                                        </label>
                                        <label className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded cursor-pointer hover:border-premium-purple hover:bg-premium-cream transition-colors">
                                            <input type="radio" name="payment" className="hidden" />
                                            <Banknote size={24} className="mb-2 text-premium-dark" />
                                            <span className="text-sm font-medium">Cash</span>
                                        </label>
                                    </div>
                                </div>

                                <Button type="submit" size="lg" className="w-full mt-6" isLoading={loading}>
                                    Pay ₹{cartTotal.toLocaleString()}
                                </Button>
                            </form>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="w-full lg:w-96 flex-shrink-0">
                        <div className="bg-gray-50 p-6 rounded border border-gray-200 sticky top-32">
                            <h3 className="text-lg font-serif mb-6">Order Summary</h3>
                            <ul className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
                                {cartItems.map((item: any) => (
                                    <li key={item.id} className="flex justify-between items-start text-sm">
                                        <div className="pr-4">
                                            <span className="block font-medium text-premium-dark">{item.name}</span>
                                            <span className="text-gray-500">Qty: {item.quantity}</span>
                                        </div>
                                        <span className="font-medium">₹{(item.price * item.quantity).toLocaleString()}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="space-y-3 pt-6 border-t border-gray-200 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Subtotal</span>
                                    <span>₹{cartTotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Shipping</span>
                                    <span className="text-green-600 font-medium">Free</span>
                                </div>
                                <div className="flex justify-between text-lg font-bold text-premium-dark pt-3 border-t border-gray-200 mt-3">
                                    <span>Total</span>
                                    <span>₹{cartTotal.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
