import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, ArrowLeft, Shield, Leaf } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Checkout() {
  const { state, subtotal, clearCart } = useCart();

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen pt-20 flex flex-col items-center justify-center gap-5">
        <ShoppingBag size={48} className="text-sage" />
        <h2 className="font-heading text-2xl font-bold text-forest">Your Cart is Empty</h2>
        <Link to="/products" className="bg-gold text-forest font-semibold px-6 py-2.5 rounded-full font-body">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16 md:pt-20 bg-cream/40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link to="/products" className="flex items-center gap-2 text-natural/60 hover:text-forest text-sm font-body mb-8 transition-colors">
          <ArrowLeft size={16} />
          Continue Shopping
        </Link>

        <h1 className="font-heading text-3xl font-bold text-forest mb-8">Checkout</h1>

        {/* Demo notice */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gold/10 border border-gold/30 rounded-2xl p-5 mb-8 flex items-start gap-3"
        >
          <Shield size={20} className="text-gold flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-body font-semibold text-forest text-sm mb-1">Demo Checkout Experience</p>
            <p className="font-body text-natural/70 text-sm">
              This is a demonstration checkout. No real payment will be processed. In the live
              version, this will connect to a secure payment gateway.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order summary */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-glass p-6">
            <h2 className="font-heading text-xl font-bold text-forest mb-5">Order Summary</h2>
            <div className="space-y-4">
              {state.items.map((item) => (
                <div key={`${item.product.id}-${item.size}`} className="flex gap-4 pb-4 border-b border-beige last:border-0">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-beige flex-shrink-0">
                    <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="font-heading font-semibold text-forest text-sm">{item.product.name}</p>
                    {item.size && <p className="font-body text-xs text-natural/60">{item.size}</p>}
                    <p className="font-body text-xs text-natural/60">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-heading font-bold text-forest text-sm">
                    ₦{(item.product.price * item.quantity).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Total & CTA */}
          <div className="bg-white rounded-2xl shadow-glass p-6 h-fit">
            <h2 className="font-heading text-xl font-bold text-forest mb-5">Total</h2>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm font-body">
                <span className="text-natural/70">Subtotal</span>
                <span className="text-forest font-medium">₦{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm font-body">
                <span className="text-natural/70">Shipping</span>
                <span className="text-natural/70">Calculated at checkout</span>
              </div>
              <div className="flex justify-between font-heading font-bold text-forest text-lg pt-3 border-t border-beige">
                <span>Total</span>
                <span>₦{subtotal.toLocaleString()}</span>
              </div>
            </div>
            <button
              onClick={() => {
                alert('This is a demo checkout. In the live version, payment processing will be available here.');
              }}
              className="w-full bg-gold hover:bg-gold-light text-forest font-body font-semibold py-4 rounded-full transition-all duration-300 mb-3"
            >
              Complete Purchase (Demo)
            </button>
            <button
              onClick={clearCart}
              className="w-full text-center text-natural/60 text-sm font-body hover:text-forest transition-colors"
            >
              Clear Cart
            </button>
            <div className="mt-4 flex items-center justify-center gap-2 text-xs font-body text-natural/50">
              <Shield size={12} />
              <span>Secure checkout powered by demo</span>
            </div>
          </div>
        </div>

        {/* Back to products */}
        <div className="mt-10 text-center">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 border-2 border-forest text-forest hover:bg-forest hover:text-cream font-body font-semibold px-7 py-3 rounded-full transition-all duration-300"
          >
            <Leaf size={16} />
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
