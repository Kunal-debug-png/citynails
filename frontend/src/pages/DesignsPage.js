import React, { useState } from 'react';
import { motion } from 'framer-motion';

const DesignsPage = () => {
    const [activeCategory, setActiveCategory] = useState('all');

    const categories = [
        { id: 'all', label: 'All Designs' },
        { id: 'aesthetic', label: 'Aesthetic' },
        { id: 'chic', label: 'Chic' },
        { id: 'raw', label: 'Raw' },
        { id: 'nude', label: 'Nude' },
        { id: 'minimalist', label: 'Minimalist' },
    ];

    const designs = [
        {
            id: 1,
            category: 'aesthetic',
            image: 'https://images.unsplash.com/photo-1754799670312-8e7da8e40ad7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MDZ8MHwxfHNlYXJjaHwxfHxhZXN0aGV0aWMlMjBuYWlsJTIwYXJ0JTIwY2xvc2UlMjB1cHxlbnwwfHx8fDE3NjkyODgzODl8MA&ixlib=rb-4.1.0&q=85',
            title: 'Pastel Dreams'
        },
        {
            id: 2,
            category: 'chic',
            image: 'https://images.unsplash.com/photo-1504050594591-82ef79f1902c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MDZ8MHwxfHNlYXJjaHw0fHxhZXN0aGV0aWMlMjBuYWlsJTIwYXJ0JTIwY2xvc2UlMjB1cHxlbnwwfHx8fDE3NjkyODgzODl8MA&ixlib=rb-4.1.0&q=85',
            title: 'Elegant Gold'
        },
        {
            id: 3,
            category: 'raw',
            image: 'https://images.unsplash.com/photo-1679143865877-2b6bf14b54f3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MDZ8MHwxfHNlYXJjaHwyfHxhZXN0aGV0aWMlMjBuYWlsJTIwYXJ0JTIwY2xvc2UlMjB1cHxlbnwwfHx8fDE3NjkyODgzODl8MA&ixlib=rb-4.1.0&q=85',
            title: 'Natural Beauty'
        },
        {
            id: 4,
            category: 'nude',
            image: 'https://images.unsplash.com/photo-1602145482607-346e2d31bb0e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MDZ8MHwxfHNlYXJjaHwzfHxhZXN0aGV0aWMlMjBuYWlsJTIwYXJ0JTIwY2xvc2UlMjB1cHxlbnwwfHx8fDE3NjkyODgzODl8MA&ixlib=rb-4.1.0&q=85',
            title: 'Soft Nude'
        },
        {
            id: 5,
            category: 'aesthetic',
            image: 'https://images.pexels.com/photos/5871743/pexels-photo-5871743.jpeg',
            title: 'Artistic Flair'
        },
        {
            id: 6,
            category: 'chic',
            image: 'https://images.pexels.com/photos/5871925/pexels-photo-5871925.jpeg',
            title: 'Modern Chic'
        },
        {
            id: 7,
            category: 'minimalist',
            image: 'https://images.unsplash.com/photo-1534004471323-19f1a470c4c1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NDh8MHwxfHNlYXJjaHwxfHxjaGljJTIwbmFpbCUyMHNhbG9uJTIwaW50ZXJpb3IlMjBtaW5pbWFsaXN0JTIwcGlua3xlbnwwfHx8fDE3NjkyODgzOTB8MA&ixlib=rb-4.1.0&q=85',
            title: 'Clean Lines'
        },
        {
            id: 8,
            category: 'nude',
            image: 'https://images.pexels.com/photos/3997385/pexels-photo-3997385.jpeg',
            title: 'Classic Nude'
        },
    ];

    const filteredDesigns = activeCategory === 'all'
        ? designs
        : designs.filter(d => d.category === activeCategory);

    return (
        <div className="min-h-screen pt-28 pb-20 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-6xl font-heading font-bold text-primary mb-4 tracking-tight">
                        Nail Design Gallery
                    </h1>
                    <p className="text-lg text-muted-foreground">
                        Discover your perfect style from our collection
                    </p>
                </div>

                <div className="flex flex-wrap justify-center gap-3 mb-12">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${activeCategory === cat.id
                                    ? 'bg-primary text-white shadow-lg shadow-pink-200/50 scale-105'
                                    : 'glass glass-hover text-foreground'
                                }`}
                            data-testid={`category-filter-${cat.id}`}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredDesigns.map((design, index) => (
                        <motion.div
                            key={design.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                            className="group glass glass-hover rounded-3xl overflow-hidden"
                            data-testid={`design-card-${design.id}`}
                        >
                            <div className="relative overflow-hidden aspect-square">
                                <img
                                    src={design.image}
                                    alt={design.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                    <h3 className="text-xl font-heading font-semibold text-white">{design.title}</h3>
                                </div>
                            </div>
                            <div className="p-6">
                                <span className="inline-block px-3 py-1 bg-accent/50 text-primary text-sm font-medium rounded-full">
                                    {categories.find(c => c.id === design.category)?.label}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {filteredDesigns.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-xl text-muted-foreground">No designs found in this category</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DesignsPage;