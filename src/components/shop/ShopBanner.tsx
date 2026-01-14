import React from 'react';
import { motion } from 'framer-motion';

interface ShopBannerProps {
    title: string;
    subtitle: string;
    image: string;
    align?: 'center' | 'left';
    height?: 'small' | 'medium' | 'large';
}

export const ShopBanner: React.FC<ShopBannerProps> = ({
    title,
    subtitle,
    image,
    align = 'center',
    height = 'medium'
}) => {
    const heightClasses = {
        small: 'h-[30vh]',
        medium: 'h-[40vh]',
        large: 'h-[60vh] md:h-[70vh]'
    };

    return (
        <div className={`relative w-full overflow-hidden ${heightClasses[height]} flex items-center`}>
            {/* Background Parallax Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-1000 transform hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/60" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
            </div>

            {/* Content */}
            <div className={`container mx-auto px-4 relative z-10 ${align === 'center' ? 'text-center' : 'text-left'}`}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-xs md:text-sm font-semibold tracking-[0.4em] uppercase text-white/90 mb-4 drop-shadow-md">
                        {subtitle}
                    </h2>
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white mb-8 drop-shadow-lg">
                        {title}
                    </h1>
                    <div className={`w-24 h-1 bg-premium-gold ${align === 'center' ? 'mx-auto' : ''} shadow-lg`} />
                </motion.div>
            </div>
        </div>
    );
};
