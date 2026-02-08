import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sparkle } from '@phosphor-icons/react';

const Navigation = () => {
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl glass shadow-lg z-50 px-8 py-4 rounded-full">
            <div className="flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 group" data-testid="nav-logo">
                    <Sparkle weight="fill" className="text-primary text-2xl group-hover:rotate-12 transition-transform duration-300" />
                    <span className="text-xl font-heading font-semibold text-primary">CityNailsss</span>
                </Link>

                <button
                    className="md:hidden text-primary"
                    onClick={() => setIsOpen(!isOpen)}
                    data-testid="nav-mobile-toggle"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {isOpen ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        )}
                    </svg>
                </button>

                <div className={`${isOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row absolute md:relative top-full md:top-0 left-0 md:left-auto w-full md:w-auto bg-white/70 md:bg-transparent backdrop-blur-md md:backdrop-blur-none rounded-3xl md:rounded-none mt-4 md:mt-0 p-4 md:p-0 gap-2 md:gap-8 items-center`}>
                    <Link
                        to="/"
                        className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${isActive('/') ? 'bg-primary text-white' : 'text-foreground hover:text-primary hover:bg-accent'
                            }`}
                        data-testid="nav-link-home"
                    >
                        Home
                    </Link>
                    <Link
                        to="/designs"
                        className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${isActive('/designs') ? 'bg-primary text-white' : 'text-foreground hover:text-primary hover:bg-accent'
                            }`}
                        data-testid="nav-link-designs"
                    >
                        Designs
                    </Link>
                    <Link
                        to="/services"
                        className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${isActive('/services') ? 'bg-primary text-white' : 'text-foreground hover:text-primary hover:bg-accent'
                            }`}
                        data-testid="nav-link-services"
                    >
                        Services
                    </Link>
                    <Link
                        to="/products"
                        className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${isActive('/products') ? 'bg-primary text-white' : 'text-foreground hover:text-primary hover:bg-accent'
                            }`}
                        data-testid="nav-link-products"
                    >
                        Products
                    </Link>
                    <Link
                        to="/#contact"
                        className="px-6 py-2 bg-primary text-white rounded-full font-medium hover:scale-105 transition-transform duration-300 shadow-lg shadow-pink-200/50"
                        data-testid="nav-link-contact"
                    >
                        Book Now
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navigation;