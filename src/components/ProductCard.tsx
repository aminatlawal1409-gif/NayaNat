import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Heart, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem, openCart } = useCart();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product, product.sizes?.[0]);
    openCart();
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-product hover:shadow-luxury transition-all duration-500"
    >
      {/* Image container */}
      <div className="relative overflow-hidden aspect-[4/3] bg-beige">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-forest/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge && (
            <span className="bg-gold text-forest text-[11px] font-semibold px-2.5 py-1 rounded-full">
              {product.badge}
            </span>
          )}
          {discount && (
            <span className="bg-red-500 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full">
              -{discount}%
            </span>
          )}
          {!product.inStock && (
            <span className="bg-gray-500 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full">
              Out of Stock
            </span>
          )}
        </div>

        {/* Action buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
          <button
            onClick={(e) => { e.preventDefault(); setIsWishlisted((v) => !v); }}
            className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm hover:bg-white transition-colors"
            aria-label="Add to wishlist"
          >
            <Heart
              size={16}
              className={isWishlisted ? 'fill-red-500 text-red-500' : 'text-natural'}
            />
          </button>
          <Link
            to={`/products/${product.id}`}
            className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm hover:bg-white transition-colors"
            aria-label="View product"
          >
            <Eye size={16} className="text-natural" />
          </Link>
        </div>

        {/* Quick add button */}
        <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-full font-body font-semibold text-sm transition-all duration-300 ${
              addedFeedback
                ? 'bg-sage text-white'
                : 'bg-gold hover:bg-gold-light text-forest'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <ShoppingCart size={15} />
            {addedFeedback ? 'Added!' : 'Add to Cart'}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-xs font-body text-sage uppercase tracking-widest font-medium mb-1">
          {product.category}
        </p>
        <Link to={`/products/${product.id}`}>
          <h3 className="font-heading font-semibold text-forest text-base leading-snug mb-1 hover:text-natural transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>
        <p className="text-natural/70 text-xs font-body leading-relaxed mb-3 line-clamp-2">
          {product.shortDescription}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={12}
                className={
                  i < Math.floor(product.rating)
                    ? 'fill-gold text-gold'
                    : i < product.rating
                    ? 'fill-gold/50 text-gold'
                    : 'fill-gray-200 text-gray-200'
                }
              />
            ))}
          </div>
          <span className="text-xs text-natural/60 font-body">({product.reviewCount})</span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-heading font-bold text-forest text-lg">
              ₦{product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-natural/50 line-through font-body">
                ₦{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="lg:hidden w-9 h-9 bg-gold hover:bg-gold-light rounded-full flex items-center justify-center transition-colors disabled:opacity-50"
            aria-label="Add to cart"
          >
            <ShoppingCart size={15} className="text-forest" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
