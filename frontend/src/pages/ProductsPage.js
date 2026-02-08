import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Sparkle } from '@phosphor-icons/react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ProductsPage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await axios.get(`${API}/products`);
            setProducts(response.data);
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen pt-28 flex items-center justify-center">
                <div className="text-center">
                    <Sparkle weight="fill" className="text-primary text-5xl animate-spin mx-auto mb-4" />
                    <p className="text-lg text-muted-foreground">Loading products...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-28 pb-20 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-6xl font-heading font-bold text-primary mb-4 tracking-tight">
                        Our Products
                    </h1>
                    <p className="text-lg text-muted-foreground">
                        Premium nail care products for beautiful results
                    </p>
                </div>

                {products.length === 0 ? (
                    <div className="text-center py-20 glass rounded-3xl p-12">
                        <Sparkle weight="fill" className="text-primary text-5xl mx-auto mb-4" />
                        <p className="text-xl text-muted-foreground mb-2">No products available yet</p>
                        <p className="text-muted-foreground">Check back soon for our exclusive products!</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {products.map((product, index) => (
                            <motion.div
                                key={product.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="glass glass-hover rounded-3xl overflow-hidden group"
                                data-testid={`product-card-${product.id}`}
                            >
                                {product.image && (
                                    <div className="relative overflow-hidden h-64">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                    </div>
                                )}
                                <div className="p-6">
                                    <h3 className="text-xl font-heading font-semibold text-primary mb-2">
                                        {product.name}
                                    </h3>
                                    <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                                        {product.description}
                                    </p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-2xl font-heading font-bold text-primary">
                                            ${product.price}
                                        </span>
                                        <button
                                            className="px-4 py-2 bg-primary text-white rounded-full text-sm font-medium hover:scale-105 transition-transform duration-300"
                                            data-testid={`product-buy-btn-${product.id}`}
                                        >
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductsPage;