import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'sonner';
import { Plus, Trash, PencilSimple, X } from '@phosphor-icons/react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminDashboard = () => {
    const [services, setServices] = useState([]);
    const [products, setProducts] = useState([]);
    const [contacts, setContacts] = useState([]);
    const [isServiceDialogOpen, setIsServiceDialogOpen] = useState(false);
    const [isProductDialogOpen, setIsProductDialogOpen] = useState(false);
    const [editingService, setEditingService] = useState(null);
    const [editingProduct, setEditingProduct] = useState(null);

    const [serviceForm, setServiceForm] = useState({
        name: '',
        description: '',
        price: '',
        duration: '',
        image: ''
    });

    const [productForm, setProductForm] = useState({
        name: '',
        description: '',
        price: '',
        image: ''
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [servicesRes, productsRes, contactsRes] = await Promise.all([
                axios.get(`${API}/services`),
                axios.get(`${API}/products`),
                axios.get(`${API}/contacts`)
            ]);
            setServices(servicesRes.data);
            setProducts(productsRes.data);
            setContacts(contactsRes.data);
        } catch (error) {
            toast.error('Error fetching data');
        }
    };

    const handleServiceSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingService) {
                await axios.put(`${API}/services/${editingService.id}`, {
                    ...serviceForm,
                    price: parseFloat(serviceForm.price)
                });
                toast.success('Service updated successfully');
            } else {
                await axios.post(`${API}/services`, {
                    ...serviceForm,
                    price: parseFloat(serviceForm.price)
                });
                toast.success('Service created successfully');
            }
            setIsServiceDialogOpen(false);
            setEditingService(null);
            setServiceForm({ name: '', description: '', price: '', duration: '', image: '' });
            fetchData();
        } catch (error) {
            toast.error('Error saving service');
        }
    };

    const handleProductSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingProduct) {
                await axios.put(`${API}/products/${editingProduct.id}`, {
                    ...productForm,
                    price: parseFloat(productForm.price)
                });
                toast.success('Product updated successfully');
            } else {
                await axios.post(`${API}/products`, {
                    ...productForm,
                    price: parseFloat(productForm.price)
                });
                toast.success('Product created successfully');
            }
            setIsProductDialogOpen(false);
            setEditingProduct(null);
            setProductForm({ name: '', description: '', price: '', image: '' });
            fetchData();
        } catch (error) {
            toast.error('Error saving product');
        }
    };

    const deleteService = async (id) => {
        if (!window.confirm('Are you sure you want to delete this service?')) return;
        try {
            await axios.delete(`${API}/services/${id}`);
            toast.success('Service deleted');
            fetchData();
        } catch (error) {
            toast.error('Error deleting service');
        }
    };

    const deleteProduct = async (id) => {
        if (!window.confirm('Are you sure you want to delete this product?')) return;
        try {
            await axios.delete(`${API}/products/${id}`);
            toast.success('Product deleted');
            fetchData();
        } catch (error) {
            toast.error('Error deleting product');
        }
    };

    const editService = (service) => {
        setEditingService(service);
        setServiceForm({
            name: service.name,
            description: service.description,
            price: service.price.toString(),
            duration: service.duration || '',
            image: service.image || ''
        });
        setIsServiceDialogOpen(true);
    };

    const editProduct = (product) => {
        setEditingProduct(product);
        setProductForm({
            name: product.name,
            description: product.description,
            price: product.price.toString(),
            image: product.image || ''
        });
        setIsProductDialogOpen(true);
    };

    return (
        <div className="min-h-screen pt-28 pb-20 px-4 bg-gradient-to-b from-background to-secondary/20">
            <div className="max-w-7xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-2 tracking-tight">
                        Admin Dashboard
                    </h1>
                    <p className="text-muted-foreground">Manage your services, products, and inquiries</p>
                </div>

                <Tabs defaultValue="services" className="w-full">
                    <TabsList className="glass mb-8 p-2 rounded-full">
                        <TabsTrigger value="services" className="rounded-full px-6" data-testid="tab-services">
                            Services ({services.length})
                        </TabsTrigger>
                        <TabsTrigger value="products" className="rounded-full px-6" data-testid="tab-products">
                            Products ({products.length})
                        </TabsTrigger>
                        <TabsTrigger value="contacts" className="rounded-full px-6" data-testid="tab-contacts">
                            Inquiries ({contacts.length})
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="services">
                        <div className="mb-6">
                            <Dialog open={isServiceDialogOpen} onOpenChange={setIsServiceDialogOpen}>
                                <DialogTrigger asChild>
                                    <Button
                                        className="bg-primary text-white rounded-full px-6 py-3 hover:scale-105 transition-transform duration-300 shadow-lg shadow-pink-200/50"
                                        onClick={() => {
                                            setEditingService(null);
                                            setServiceForm({ name: '', description: '', price: '', duration: '', image: '' });
                                        }}
                                        data-testid="add-service-btn"
                                    >
                                        <Plus className="mr-2" weight="bold" />
                                        Add Service
                                    </Button>
                                </DialogTrigger>
                                <DialogContent className="glass rounded-3xl max-w-2xl">
                                    <DialogHeader>
                                        <DialogTitle className="font-heading text-2xl text-primary">
                                            {editingService ? 'Edit Service' : 'Add New Service'}
                                        </DialogTitle>
                                    </DialogHeader>
                                    <form onSubmit={handleServiceSubmit} className="space-y-4" data-testid="service-form">
                                        <div>
                                            <label className="block text-sm font-medium mb-2">Service Name *</label>
                                            <Input
                                                required
                                                value={serviceForm.name}
                                                onChange={(e) => setServiceForm({ ...serviceForm, name: e.target.value })}
                                                placeholder="e.g., Classic Manicure"
                                                className="bg-white/50"
                                                data-testid="service-input-name"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-2">Description *</label>
                                            <Textarea
                                                required
                                                value={serviceForm.description}
                                                onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                                                placeholder="Describe your service..."
                                                className="bg-white/50"
                                                rows={3}
                                                data-testid="service-input-description"
                                            />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium mb-2">Price ($) *</label>
                                                <Input
                                                    required
                                                    type="number"
                                                    step="0.01"
                                                    value={serviceForm.price}
                                                    onChange={(e) => setServiceForm({ ...serviceForm, price: e.target.value })}
                                                    placeholder="0.00"
                                                    className="bg-white/50"
                                                    data-testid="service-input-price"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium mb-2">Duration</label>
                                                <Input
                                                    value={serviceForm.duration}
                                                    onChange={(e) => setServiceForm({ ...serviceForm, duration: e.target.value })}
                                                    placeholder="e.g., 45 mins"
                                                    className="bg-white/50"
                                                    data-testid="service-input-duration"
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-2">Image URL</label>
                                            <Input
                                                value={serviceForm.image}
                                                onChange={(e) => setServiceForm({ ...serviceForm, image: e.target.value })}
                                                placeholder="https://example.com/image.jpg"
                                                className="bg-white/50"
                                                data-testid="service-input-image"
                                            />
                                        </div>
                                        <Button
                                            type="submit"
                                            className="w-full bg-primary text-white rounded-full py-3 hover:scale-105 transition-transform duration-300"
                                            data-testid="service-submit-btn"
                                        >
                                            {editingService ? 'Update Service' : 'Create Service'}
                                        </Button>
                                    </form>
                                </DialogContent>
                            </Dialog>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {services.map((service) => (
                                <div key={service.id} className="glass glass-hover rounded-3xl overflow-hidden" data-testid={`admin-service-${service.id}`}>
                                    {service.image && (
                                        <img src={service.image} alt={service.name} className="w-full h-48 object-cover" />
                                    )}
                                    <div className="p-6">
                                        <h3 className="text-xl font-heading font-semibold text-primary mb-2">{service.name}</h3>
                                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{service.description}</p>
                                        <div className="flex items-center justify-between mb-4">
                                            <span className="text-2xl font-heading font-bold text-primary">${service.price}</span>
                                            {service.duration && <span className="text-sm text-muted-foreground">{service.duration}</span>}
                                        </div>
                                        <div className="flex gap-2">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => editService(service)}
                                                className="flex-1 rounded-full"
                                                data-testid={`edit-service-${service.id}`}
                                            >
                                                <PencilSimple className="mr-1" /> Edit
                                            </Button>
                                            <Button
                                                variant="destructive"
                                                size="sm"
                                                onClick={() => deleteService(service.id)}
                                                className="rounded-full"
                                                data-testid={`delete-service-${service.id}`}
                                            >
                                                <Trash />
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {services.length === 0 && (
                            <div className="text-center py-20 glass rounded-3xl">
                                <p className="text-muted-foreground">No services yet. Add your first service!</p>
                            </div>
                        )}
                    </TabsContent>

                    <TabsContent value="products">
                        <div className="mb-6">
                            <Dialog open={isProductDialogOpen} onOpenChange={setIsProductDialogOpen}>
                                <DialogTrigger asChild>
                                    <Button
                                        className="bg-primary text-white rounded-full px-6 py-3 hover:scale-105 transition-transform duration-300 shadow-lg shadow-pink-200/50"
                                        onClick={() => {
                                            setEditingProduct(null);
                                            setProductForm({ name: '', description: '', price: '', image: '' });
                                        }}
                                        data-testid="add-product-btn"
                                    >
                                        <Plus className="mr-2" weight="bold" />
                                        Add Product
                                    </Button>
                                </DialogTrigger>
                                <DialogContent className="glass rounded-3xl max-w-2xl">
                                    <DialogHeader>
                                        <DialogTitle className="font-heading text-2xl text-primary">
                                            {editingProduct ? 'Edit Product' : 'Add New Product'}
                                        </DialogTitle>
                                    </DialogHeader>
                                    <form onSubmit={handleProductSubmit} className="space-y-4" data-testid="product-form">
                                        <div>
                                            <label className="block text-sm font-medium mb-2">Product Name *</label>
                                            <Input
                                                required
                                                value={productForm.name}
                                                onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                                                placeholder="e.g., Premium Nail Polish"
                                                className="bg-white/50"
                                                data-testid="product-input-name"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-2">Description *</label>
                                            <Textarea
                                                required
                                                value={productForm.description}
                                                onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                                                placeholder="Describe your product..."
                                                className="bg-white/50"
                                                rows={3}
                                                data-testid="product-input-description"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-2">Price ($) *</label>
                                            <Input
                                                required
                                                type="number"
                                                step="0.01"
                                                value={productForm.price}
                                                onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                                                placeholder="0.00"
                                                className="bg-white/50"
                                                data-testid="product-input-price"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-2">Image URL</label>
                                            <Input
                                                value={productForm.image}
                                                onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                                                placeholder="https://example.com/image.jpg"
                                                className="bg-white/50"
                                                data-testid="product-input-image"
                                            />
                                        </div>
                                        <Button
                                            type="submit"
                                            className="w-full bg-primary text-white rounded-full py-3 hover:scale-105 transition-transform duration-300"
                                            data-testid="product-submit-btn"
                                        >
                                            {editingProduct ? 'Update Product' : 'Create Product'}
                                        </Button>
                                    </form>
                                </DialogContent>
                            </Dialog>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {products.map((product) => (
                                <div key={product.id} className="glass glass-hover rounded-3xl overflow-hidden" data-testid={`admin-product-${product.id}`}>
                                    {product.image && (
                                        <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
                                    )}
                                    <div className="p-6">
                                        <h3 className="text-lg font-heading font-semibold text-primary mb-2">{product.name}</h3>
                                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{product.description}</p>
                                        <div className="mb-4">
                                            <span className="text-2xl font-heading font-bold text-primary">${product.price}</span>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => editProduct(product)}
                                                className="flex-1 rounded-full"
                                                data-testid={`edit-product-${product.id}`}
                                            >
                                                <PencilSimple className="mr-1" /> Edit
                                            </Button>
                                            <Button
                                                variant="destructive"
                                                size="sm"
                                                onClick={() => deleteProduct(product.id)}
                                                className="rounded-full"
                                                data-testid={`delete-product-${product.id}`}
                                            >
                                                <Trash />
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {products.length === 0 && (
                            <div className="text-center py-20 glass rounded-3xl">
                                <p className="text-muted-foreground">No products yet. Add your first product!</p>
                            </div>
                        )}
                    </TabsContent>

                    <TabsContent value="contacts">
                        <div className="space-y-4">
                            {contacts.map((contact) => (
                                <div key={contact.id} className="glass glass-hover p-6 rounded-3xl" data-testid={`contact-${contact.id}`}>
                                    <div className="flex justify-between items-start mb-3">
                                        <div>
                                            <h3 className="text-lg font-heading font-semibold text-primary">{contact.name}</h3>
                                            <p className="text-sm text-muted-foreground">{contact.email}</p>
                                            {contact.phone && <p className="text-sm text-muted-foreground">{contact.phone}</p>}
                                        </div>
                                        <span className="text-xs text-muted-foreground">
                                            {new Date(contact.created_at).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <p className="text-foreground">{contact.message}</p>
                                </div>
                            ))}
                        </div>

                        {contacts.length === 0 && (
                            <div className="text-center py-20 glass rounded-3xl">
                                <p className="text-muted-foreground">No inquiries yet.</p>
                            </div>
                        )}
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
};

export default AdminDashboard;