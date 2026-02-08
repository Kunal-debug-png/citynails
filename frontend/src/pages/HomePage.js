import React from 'react';
import ParticleBackground from '../components/ParticleBackground';
import ContactForm from '../components/ContactForm';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkle } from '@phosphor-icons/react';
import { motion } from 'framer-motion';

const HomePage = () => {
    const featuredDesigns = [
        {
            id: 1,
            title: 'Aesthetic',
            image: 'https://images.unsplash.com/photo-1754799670312-8e7da8e40ad7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MDZ8MHwxfHNlYXJjaHwxfHxhZXN0aGV0aWMlMjBuYWlsJTIwYXJ0JTIwY2xvc2UlMjB1cHxlbnwwfHx8fDE3NjkyODgzODl8MA&ixlib=rb-4.1.0&q=85',
            span: 'md:col-span-8 md:row-span-2'
        },
        {
            id: 2,
            title: 'Chic',
            image: 'https://images.unsplash.com/photo-1504050594591-82ef79f1902c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MDZ8MHwxfHNlYXJjaHw0fHxhZXN0aGV0aWMlMjBuYWlsJTIwYXJ0JTIwY2xvc2UlMjB1cHxlbnwwfHx8fDE3NjkyODgzODl8MA&ixlib=rb-4.1.0&q=85',
            span: 'md:col-span-4'
        },
        {
            id: 3,
            title: 'Raw',
            image: 'https://images.unsplash.com/photo-1679143865877-2b6bf14b54f3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MDZ8MHwxfHNlYXJjaHwyfHxhZXN0aGV0aWMlMjBuYWlsJTIwYXJ0JTIwY2xvc2UlMjB1cHxlbnwwfHx8fDE3NjkyODgzODl8MA&ixlib=rb-4.1.0&q=85',
            span: 'md:col-span-4'
        },
        {
            id: 4,
            title: 'Nude',
            image: 'https://images.unsplash.com/photo-1602145482607-346e2d31bb0e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MDZ8MHwxfHNlYXJjaHwzfHxhZXN0aGV0aWMlMjBuYWlsJTIwYXJ0JTIwY2xvc2UlMjB1cHxlbnwwfHx8fDE3NjkyODgzODl8MA&ixlib=rb-4.1.0&q=85',
            span: 'md:col-span-4 md:row-span-2'
        },
    ];

    return (
        <div className="relative min-h-screen">
            <ParticleBackground />

            <div className="relative z-10">
                <section className="min-h-screen flex items-center justify-center px-4 pt-24">
                    <div className="max-w-6xl mx-auto text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <p className="text-xs uppercase tracking-widest text-primary mb-4 font-medium">Welcome to CityNailsss</p>
                            <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-primary mb-6 tracking-tight leading-tight">
                                Luxury Nail Art<br />
                                <span className="italic">Reimagined</span>
                            </h1>
                            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                                Where creativity meets craftsmanship. Experience the art of beautiful nails with our premium services and exclusive designs.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                                <Link
                                    to="/#contact"
                                    className="px-8 py-4 bg-primary text-white rounded-full font-medium text-lg hover:scale-105 transition-transform duration-300 shadow-lg shadow-pink-200/50 flex items-center gap-2"
                                    data-testid="hero-book-now-btn"
                                >
                                    Book Your Appointment
                                    <ArrowRight weight="bold" />
                                </Link>
                                <Link
                                    to="/designs"
                                    className="px-8 py-4 glass glass-hover rounded-full font-medium text-lg flex items-center gap-2"
                                    data-testid="hero-explore-designs-btn"
                                >
                                    Explore Designs
                                    <Sparkle weight="fill" />
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </section>

                <section className="py-20 px-4">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-12">
                            <h2 className="text-4xl md:text-5xl font-heading font-semibold text-primary mb-4 tracking-tight">
                                Featured Designs
                            </h2>
                            <p className="text-lg text-muted-foreground">Explore our curated collection of nail art styles</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-8">
                            {featuredDesigns.map((design, index) => (
                                <motion.div
                                    key={design.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className={`${design.span} group relative overflow-hidden rounded-3xl glass glass-hover h-64 md:h-auto`}
                                    data-testid={`featured-design-${design.id}`}
                                >
                                    <img
                                        src={design.image}
                                        alt={design.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                                        <h3 className="text-2xl md:text-3xl font-heading font-semibold text-white">{design.title}</h3>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="text-center">
                            <Link
                                to="/designs"
                                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-full font-medium text-lg hover:scale-105 transition-transform duration-300 shadow-lg shadow-pink-200/50"
                                data-testid="view-all-designs-btn"
                            >
                                View All Designs
                                <ArrowRight weight="bold" />
                            </Link>
                        </div>
                    </div>
                </section>

                <section className="py-20 px-4 bg-gradient-to-b from-transparent to-secondary/30">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-12">
                            <h2 className="text-4xl md:text-5xl font-heading font-semibold text-primary mb-4 tracking-tight">
                                Our Services
                            </h2>
                            <p className="text-lg text-muted-foreground">Premium nail care and artistry</p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8 mb-8">
                            {[
                                { icon: '💅', title: 'Manicure', desc: 'Classic to gel, we perfect your nails' },
                                { icon: '✨', title: 'Nail Art', desc: 'Custom designs for every style' },
                                { icon: '💆', title: 'Spa Treatment', desc: 'Luxurious pampering for hands & feet' },
                            ].map((service, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="glass glass-hover p-8 rounded-3xl text-center"
                                    data-testid={`service-preview-${index}`}
                                >
                                    <div className="text-5xl mb-4">{service.icon}</div>
                                    <h3 className="text-2xl font-heading font-semibold text-primary mb-2">{service.title}</h3>
                                    <p className="text-muted-foreground">{service.desc}</p>
                                </motion.div>
                            ))}
                        </div>

                        <div className="text-center">
                            <Link
                                to="/services"
                                className="inline-flex items-center gap-2 px-8 py-4 glass glass-hover rounded-full font-medium text-lg"
                                data-testid="view-all-services-btn"
                            >
                                View All Services
                                <ArrowRight weight="bold" />
                            </Link>
                        </div>
                    </div>
                </section>

                <ContactForm />

                <footer className="py-12 px-4 border-t border-pink-200/30">
                    <div className="max-w-7xl mx-auto text-center">
                        <p className="text-muted-foreground">
                            © 2025 Citynailsss. All rights reserved.
                        </p>
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default HomePage;