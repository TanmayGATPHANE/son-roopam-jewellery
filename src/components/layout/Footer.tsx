import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Phone, Mail, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-premium-dark text-white pt-12 md:pt-20 pb-8 md:pb-10 border-t border-premium-gold/20">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-12 md:mb-16">
                    {/* Brand Column */}
                    <div className="space-y-6">
                        <Link to="/" className="block mb-6">
                            <img
                                src="/logo.jpg"
                                alt="Son Roopam Jewellery"
                                className="h-16 object-contain opacity-90 hover:opacity-100 transition-opacity"
                            />
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                            25+ years of experience in manufacturing and 15+ years in retail across India. Dealing in all types of Imitation, Gold forming, Diamond and Kundan Jewellery at the best quality and lowest prices.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            <SocialIcon icon={<Instagram size={18} />} />
                            <SocialIcon icon={<Facebook size={18} />} />
                        </div>
                    </div>

                    {/* Collection Column */}
                    <div>
                        <h4 className="text-premium-gold text-sm font-medium uppercase tracking-widest mb-6">Collections</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><FooterLink to="/shop?category=gold">One Gram Gold</FooterLink></li>
                            <li><FooterLink to="/shop?category=diamond">Diamond Jewellery</FooterLink></li>
                            <li><FooterLink to="/shop?category=antique">Antique Collection</FooterLink></li>
                            <li><FooterLink to="/shop?category=temple">Temple Jewellery</FooterLink></li>
                            <li><FooterLink to="/shop?category=pearl">Pearl Series</FooterLink></li>
                        </ul>
                    </div>

                    {/* Guide Column (Inspired by Kesav) */}
                    <div>
                        <h4 className="text-premium-gold text-sm font-medium uppercase tracking-widest mb-6">Jewellery Guide</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><FooterLink to="/guide/buying">Buying Guide</FooterLink></li>
                            <li><FooterLink to="/guide/size">Size Guide</FooterLink></li>
                            <li><FooterLink to="/guide/care">Jewellery Care</FooterLink></li>
                            <li><FooterLink to="/guide/certification">Hallmark Certification</FooterLink></li>
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div>
                        <h4 className="text-premium-gold text-sm font-medium uppercase tracking-widest mb-6">Contact Us</h4>
                        <ul className="space-y-6 text-sm text-gray-400">
                            <li className="flex items-start space-x-3">
                                <MapPin size={18} className="text-premium-gold flex-shrink-0 mt-1" />
                                <span>Shop No 5, Vardha Building, behind Gupta Sandwich, Jambli Naka,Thane West, Thane,<br />Maharashtra 400602</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone size={18} className="text-premium-gold flex-shrink-0" />
                                <span>+91 077770 16187</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail size={18} className="text-premium-gold flex-shrink-0" />
                                <span>contact@sonroopam.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Son Roopam Jewellery. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <FooterLink to="/privacy">Privacy Policy</FooterLink>
                        <FooterLink to="/terms">Terms of Service</FooterLink>
                    </div>
                </div>
            </div>
        </footer>
    );
};

const FooterLink = ({ to, children }: { to: string; children: React.ReactNode }) => (
    <Link to={to} className="hover:text-premium-gold transition-colors duration-300 block">
        {children}
    </Link>
);

const SocialIcon = ({ icon }: { icon: React.ReactNode }) => (
    <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-premium-gold hover:border-premium-gold hover:text-premium-dark transition-all duration-300">
        {icon}
    </a>
);
