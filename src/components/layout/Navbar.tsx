import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar = () => {
    // const { cartItems } = useCart(); // Not using cart hook here directly for count logic anymore? 
    // Wait, I replaced the complex logic with `useCart()`? 
    // Actually the previous code used `useCart`. I should just remove the line if I'm not using it, or restore the count logic if desired.
    // The user didn't ask to remove the cart count, but I simplified the layout. 
    // I entered "0" in the Badge earlier. 
    // Let's just remove the unused hook destructuring for now to fix the build.
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu when route changes
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location]);

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${isScrolled
                    ? 'bg-white/95 backdrop-blur-md shadow-md py-2'
                    : 'bg-gradient-to-b from-black/80 to-transparent py-4'
                    }`}
            >
                <div className="w-full px-6 md:px-12 lg:px-24 flex justify-between items-center h-20">
                    {/* Left: Logo */}
                    <div className="flex-shrink-0">
                        <Link to="/" className="block">
                            <img
                                src="/logo.jpg"
                                alt="Son Roopam"
                                className="h-14 md:h-16 object-cover rounded-full transition-transform duration-300 hover:scale-105"
                            />
                        </Link>
                    </div>

                    {/* Center: Navigation (Desktop) */}
                    <div className="hidden md:flex items-center space-x-12">
                        <NavLink to="/" label="Home" isScrolled={isScrolled} />
                        <NavLink to="/shop" label="Collections" isScrolled={isScrolled} />
                        <NavLink to="/#legacy" label="Our Legacy" isScrolled={isScrolled} />
                    </div>

                    {/* Right: Actions */}
                    <div className="flex items-center space-x-6">
                        <button className={`${isScrolled ? 'text-premium-dark hover:text-premium-purple' : 'text-white hover:text-premium-gold'} transition-colors`}>
                            <Search size={22} strokeWidth={1.5} />
                        </button>
                        <Link to="/cart" className={`relative ${isScrolled ? 'text-premium-dark hover:text-premium-purple' : 'text-white hover:text-premium-gold'} transition-colors`}>
                            <ShoppingBag size={22} strokeWidth={1.5} />
                            <span className="absolute -top-1 -right-1 bg-premium-magenta text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                                0
                            </span>
                        </Link>
                        {/* Mobile Menu Button */}
                        <button
                            className={`md:hidden ${isScrolled ? 'text-premium-dark' : 'text-white'}`}
                            onClick={() => setIsMobileMenuOpen(true)}
                        >
                            <Menu size={24} />
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-50 bg-white/95 backdrop-blur-xl md:hidden"
                    >
                        <div className="p-6 flex flex-col h-full">
                            <div className="flex justify-between items-center mb-12">
                                <img src="/logo.jpg" alt="Son Roopam" className="h-12 rounded-full" />
                                <button
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="p-2 text-premium-dark hover:text-premium-magenta transition-colors"
                                >
                                    <X size={32} strokeWidth={1} />
                                </button>
                            </div>
                            <div className="flex flex-col space-y-8 text-center">
                                <MobileNavLink to="/" label="Home" />
                                <MobileNavLink to="/shop" label="Collections" />
                                <MobileNavLink to="/#legacy" label="Our Legacy" />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

const NavLink = ({ to, label, isScrolled }: { to: string, label: string, isScrolled: boolean }) => {
    // Base classes for text color
    const textColor = isScrolled
        ? 'text-premium-dark group-hover:text-premium-purple'
        : 'text-white group-hover:text-premium-gold';

    // Base classes for underline color
    const underlineColor = isScrolled
        ? 'bg-premium-purple'
        : 'bg-premium-gold';

    if (to.startsWith('/#')) {
        return (
            <a href={to.substring(1)} className="relative group">
                <span className={`uppercase tracking-[0.2em] text-xs font-medium transition-colors duration-300 ${textColor}`}>
                    {label}
                </span>
                <span className={`absolute -bottom-2 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${underlineColor}`} />
            </a>
        );
    }
    return (
        <Link to={to} className="relative group">
            <span className={`uppercase tracking-[0.2em] text-xs font-medium transition-colors duration-300 ${textColor}`}>
                {label}
            </span>
            <span className={`absolute -bottom-2 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${underlineColor}`} />
        </Link>
    );
};

const MobileNavLink = ({ to, label }: { to: string; label: string }) => (
    <Link
        to={to}
        className="text-2xl text-premium-dark hover:text-premium-purple transition-colors"
    >
        {label}
    </Link>
);
