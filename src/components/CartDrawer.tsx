import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, Leaf } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const { state, closeCart, removeItem, updateQuantity, subtotal, itemCount } = useCart();

  return (
    <AnimatePresence>
      {state.isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-forest/60 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-cream flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 bg-forest text-cream">
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} className="text-gold" />
                <h2 className="font-heading text-lg font-semibold">
                  Your Cart
                  {itemCount > 0 && (
                    <span className="ml-2 text-sm font-body text-gold">({itemCount})</span>
                  )}
                </h2>
              </div>
              <button
                onClick={closeCart}
                className="p-2 hover:text-gold transition-colors duration-200"
                aria-label="Close cart"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-4 py-4">
              {state.items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                  <div className="w-20 h-20 rounded-full bg-sage/20 flex items-center justify-center">
                    <Leaf size={36} className="text-sage" />
                  </div>
                  <p className="font-heading text-xl text-forest">Your cart is empty</p>
                  <p className="text-natural/70 text-sm font-body">
                    Discover our range of natural beauty products
                  </p>
                  <Link
                    to="/products"
                    onClick={closeCart}
                    className="mt-2 bg-gold text-forest font-semibold px-6 py-2.5 rounded-full text-sm hover:bg-gold-light transition-colors duration-200"
                  >
                    Shop Now
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {state.items.map((item) => {
                    const key = `${item.product.id}-${item.size ?? 'default'}`;
                    return (
                      <motion.div
                        key={key}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 50 }}
                        className="flex gap-3 bg-white rounded-xl p-3 shadow-sm"
                      >
                        <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-beige">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-heading font-semibold text-forest text-sm leading-tight truncate">
                            {item.product.name}
                          </p>
                          {item.size && (
                            <p className="text-xs text-natural/60 font-body mt-0.5">{item.size}</p>
                          )}
                          <p className="text-gold font-semibold text-sm mt-1">
                            ₦{(item.product.price * item.quantity).toLocaleString()}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <button
                              onClick={() =>
                                updateQuantity(item.product.id, item.quantity - 1, item.size)
                              }
                              className="w-6 h-6 rounded-full border border-sage/40 flex items-center justify-center text-natural hover:bg-sage/20 transition-colors"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="text-sm font-medium text-forest w-6 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(item.product.id, item.quantity + 1, item.size)
                              }
                              className="w-6 h-6 rounded-full border border-sage/40 flex items-center justify-center text-natural hover:bg-sage/20 transition-colors"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                        </div>
                        <button
                          onClick={() => removeItem(item.product.id, item.size)}
                          className="self-start p-1.5 text-natural/40 hover:text-red-500 transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 size={15} />
                        </button>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            {state.items.length > 0 && (
              <div className="border-t border-beige px-6 py-5 bg-white space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-body text-natural font-medium">Subtotal</span>
                  <span className="font-heading font-bold text-forest text-lg">
                    ₦{subtotal.toLocaleString()}
                  </span>
                </div>
                <p className="text-xs text-natural/60 font-body">
                  Shipping and taxes calculated at checkout.
                </p>
                <Link
                  to="/checkout"
                  onClick={closeCart}
                  className="block w-full bg-gold hover:bg-gold-light text-forest font-semibold py-3 rounded-full text-center transition-all duration-300"
                >
                  Proceed to Checkout
                </Link>
                <button
                  onClick={closeCart}
                  className="block w-full text-center text-natural/70 text-sm hover:text-forest transition-colors font-body"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
