import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import Navigation from './components/Navigation';
import HomePage from './pages/HomePage';
import DesignsPage from './pages/DesignsPage';
import ServicesPage from './pages/ServicesPage';
import ProductsPage from './pages/ProductsPage';
import AdminDashboard from './pages/AdminDashboard';
import './App.css';

function App() {
    return (
        <div className="App">
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<><Navigation /><HomePage /></>} />
                    <Route path="/designs" element={<><Navigation /><DesignsPage /></>} />
                    <Route path="/services" element={<><Navigation /><ServicesPage /></>} />
                    <Route path="/products" element={<><Navigation /><ProductsPage /></>} />
                    <Route path="/admin/744748208" element={<><Navigation /><AdminDashboard /></>} />
                </Routes>
                <Toaster position="top-center" richColors />
            </BrowserRouter>
        </div>
    );
}

export default App;