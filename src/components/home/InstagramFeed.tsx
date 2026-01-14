
import { Instagram } from 'lucide-react';

const IMAGES = [
    "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1576158189894-067fb601858e?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1615966650071-855cd692ca54?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1596942511451-872f2818a77a?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?auto=format&fit=crop&q=80&w=600"
];

export const InstagramFeed = () => {
    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="flex flex-col items-center text-center mb-12 md:mb-16">
                    <span className="text-gray-400 uppercase tracking-widest text-xs font-medium mb-3">@SonRoopamJewellery</span>
                    <h2 className="text-3xl md:text-5xl font-serif text-premium-dark mb-8">Follow Our Aesthetics</h2>
                    <a
                        href="#"
                        className="flex items-center space-x-2 text-premium-purple hover:text-premium-dark transition-colors"
                    >
                        <Instagram size={20} />
                        <span className="uppercase tracking-widest text-sm font-medium">Follow on Instagram</span>
                    </a>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-0.5">
                    {IMAGES.map((img, index) => (
                        <div key={index} className="relative group overflow-hidden aspect-square cursor-pointer">
                            <img
                                src={img}
                                alt="Instagram"
                                onError={(e) => {
                                    const target = e.target as HTMLImageElement;
                                    target.src = "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600";
                                }}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <Instagram className="text-white" size={32} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
