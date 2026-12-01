import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, Leaf } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Products', path: '/products' },
  { label: 'Wellness', path: '/wellness' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { itemCount, toggleCart } = useCart();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileOpen]);

  const isHome = location.pathname === '/';
  const transparent = isHome && !isScrolled && !isMobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          transparent
            ? 'bg-transparent'
            : 'bg-forest/95 backdrop-blur-md shadow-luxury'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full overflow-hidden border-2 border-gold/40 group-hover:border-gold transition-colors duration-300">
                <img
                  src="/nabeutylogo.png"
                  alt="Naya Naturals logo"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const t = e.currentTarget;
                    t.style.display = 'none';
                    t.parentElement!.classList.add('bg-forest', 'flex', 'items-center', 'justify-center');
                    t.parentElement!.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C9A646" stroke-width="2"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>';
                  }}
                />
              </div>
              <div className="leading-none">
                <div className="font-heading text-gold font-bold text-sm md:text-base tracking-wide">
                  NAYA NATURALS
                </div>
                <div className="text-cream/60 text-[9px] md:text-[10px] tracking-widest uppercase">
                  Beauty & Wellness
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `text-sm font-body font-medium tracking-wide transition-colors duration-200 relative group ${
                      isActive ? 'text-gold' : 'text-cream/80 hover:text-cream'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      <span
                        className={`absolute -bottom-1 left-0 h-px bg-gold transition-all duration-300 ${
                          isActive ? 'w-full' : 'w-0 group-hover:w-full'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2 md:gap-3">
              <Link
                to="/products"
                className="hidden md:inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-forest font-body font-semibold text-sm px-4 py-2 rounded-full transition-all duration-300 hover:shadow-luxury"
              >
                <Leaf size={14} />
                Shop Now
              </Link>

              <button
                onClick={toggleCart}
                className="relative p-2 text-cream/80 hover:text-gold transition-colors duration-200"
                aria-label="Open cart"
              >
                <ShoppingBag size={20} />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-gold text-forest text-[10px] font-bold rounded-full flex items-center justify-center">
                    {itemCount > 9 ? '9+' : itemCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => setIsMobileOpen((v) => !v)}
                className="lg:hidden p-2 text-cream/80 hover:text-gold transition-colors duration-200"
                aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
              >
                {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-40 bg-forest flex flex-col pt-20"
          >
            <nav className="flex flex-col px-6 py-8 gap-2">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <NavLink
                    to={link.path}
                    end={link.path === '/'}
                    className={({ isActive }) =>
                      `block font-heading text-2xl font-medium py-3 border-b border-cream/10 transition-colors duration-200 ${
                        isActive ? 'text-gold' : 'text-cream/80 hover:text-cream'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.07 }}
                className="mt-6"
              >
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 bg-gold text-forest font-body font-semibold px-6 py-3 rounded-full transition-all duration-300"
                >
                  <Leaf size={16} />
                  Shop Now
                </Link>
              </motion.div>
            </nav>

            {/* Decorative botanical */}
            <div className="absolute bottom-10 right-6 opacity-10">
              <Leaf size={120} className="text-sage rotate-12" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
