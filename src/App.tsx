import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Wellness from './pages/Wellness';
import Blog from './pages/Blog';
import BlogDetails from './pages/BlogDetails';
import Contact from './pages/Contact';
import Checkout from './pages/Checkout';

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/wellness" element={<Wellness />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogDetails />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}

function NotFound() {
  return (
    <div className="min-h-screen pt-20 flex flex-col items-center justify-center gap-5 bg-cream">
      <div className="text-9xl font-heading font-bold text-sage/30">404</div>
      <h2 className="font-heading text-3xl font-bold text-forest">Page Not Found</h2>
      <p className="font-body text-natural/70">The page you're looking for doesn't exist.</p>
      <a href="/" className="bg-gold text-forest font-body font-semibold px-6 py-2.5 rounded-full">
        Go Home
      </a>
    </div>
  );
}
