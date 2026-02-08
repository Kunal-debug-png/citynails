import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ContactForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await axios.post(`${API}/contact`, formData);
            toast.success('Thank you! We\'ll get back to you soon.');
            setFormData({ name: '', email: '', phone: '', message: '' });
        } catch (error) {
            toast.error('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <section id="contact" className="py-20 px-4">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-heading font-semibold text-primary mb-4 tracking-tight">
                        Book Your Appointment
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        Let's create your perfect nail look
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="glass glass-hover p-8 md:p-12 rounded-3xl shadow-xl" data-testid="contact-form">
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <label className="block text-sm font-medium mb-2 text-foreground" htmlFor="name">
                                Name *
                            </label>
                            <input
                                id="name"
                                type="text"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full px-4 py-3 bg-white/50 border-pink-100 focus:border-pink-300 focus:ring-pink-200 rounded-lg focus:outline-none focus:ring-2 transition-all"
                                placeholder="Your name"
                                data-testid="contact-input-name"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2 text-foreground" htmlFor="email">
                                Email *
                            </label>
                            <input
                                id="email"
                                type="email"
                                required
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="w-full px-4 py-3 bg-white/50 border-pink-100 focus:border-pink-300 focus:ring-pink-200 rounded-lg focus:outline-none focus:ring-2 transition-all"
                                placeholder="your@email.com"
                                data-testid="contact-input-email"
                            />
                        </div>
                    </div>
                    <div className="mb-6">
                        <label className="block text-sm font-medium mb-2 text-foreground" htmlFor="phone">
                            Phone
                        </label>
                        <input
                            id="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full px-4 py-3 bg-white/50 border-pink-100 focus:border-pink-300 focus:ring-pink-200 rounded-lg focus:outline-none focus:ring-2 transition-all"
                            placeholder="Your phone number"
                            data-testid="contact-input-phone"
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block text-sm font-medium mb-2 text-foreground" htmlFor="message">
                            Message *
                        </label>
                        <textarea
                            id="message"
                            required
                            rows={5}
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            className="w-full px-4 py-3 bg-white/50 border-pink-100 focus:border-pink-300 focus:ring-pink-200 rounded-lg focus:outline-none focus:ring-2 transition-all resize-none"
                            placeholder="Tell us about your dream nails..."
                            data-testid="contact-input-message"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full px-8 py-4 bg-primary text-white rounded-full font-medium text-lg hover:scale-105 transition-transform duration-300 shadow-lg shadow-pink-200/50 disabled:opacity-50 disabled:cursor-not-allowed"
                        data-testid="contact-submit-btn"
                    >
                        {loading ? 'Sending...' : 'Send Message'}
                    </button>
                </form>
            </div>
        </section>
    );
};

export default ContactForm;