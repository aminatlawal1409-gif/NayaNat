import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Star,
  ShoppingCart,
  Heart,
  ArrowLeft,
  Check,
  Leaf,
  Shield,
  Recycle,
  Minus,
  Plus,
} from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem, openCart } = useCart();

  const product = products.find((p) => p.id === Number(id));
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] ?? '');
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'ingredients' | 'howToUse'>('description');

  if (!product) {
    return (
      <div className="min-h-screen pt-20 flex flex-col items-center justify-center gap-5">
        <Leaf size={48} className="text-sage" />
        <h2 className="font-heading text-2xl font-bold text-forest">Product Not Found</h2>
        <Link
          to="/products"
          className="bg-gold text-forest font-semibold px-6 py-2.5 rounded-full font-body"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  const images = product.images ?? [product.image];
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product, selectedSize || undefined);
    }
    setAddedFeedback(true);
    openCart();
    setTimeout(() => setAddedFeedback(false), 2500);
  };

  return (
    <div className="min-h-screen pt-16 md:pt-20 bg-cream/30">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex items-center gap-2 text-sm font-body text-natural/60">
          <Link to="/" className="hover:text-forest transition-colors">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-forest transition-colors">Products</Link>
          <span>/</span>
          <span className="text-forest font-medium">{product.name}</span>
        </div>
      </div>

      {/* Product section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-natural/60 hover:text-forest text-sm font-body mb-6 transition-colors"
        >
          <ArrowLeft size={16} />
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative rounded-2xl overflow-hidden aspect-square bg-beige shadow-product mb-4">
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <span className="absolute top-4 left-4 bg-gold text-forest text-xs font-semibold px-3 py-1 rounded-full">
                  {product.badge}
                </span>
              )}
            </div>
            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-3">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all duration-200 ${
                      selectedImage === i ? 'border-gold' : 'border-transparent'
                    }`}
                  >
                    <img src={img} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col"
          >
            <p className="text-xs font-body text-sage uppercase tracking-widest font-medium mb-2">
              {product.category}
            </p>
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-forest mb-3">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-5">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={
                      i < Math.floor(product.rating)
                        ? 'fill-gold text-gold'
                        : 'fill-gray-200 text-gray-200'
                    }
                  />
                ))}
              </div>
              <span className="font-body text-sm text-natural/60">
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="font-heading text-3xl font-bold text-forest">
                ₦{product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-natural/50 line-through font-body">
                  ₦{product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>

            <p className="font-body text-natural/80 text-base leading-relaxed mb-6">
              {product.shortDescription}
            </p>

            {/* Size selector */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-6">
                <p className="font-body font-medium text-forest text-sm mb-2">Size</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-full border text-sm font-body font-medium transition-all duration-200 ${
                        selectedSize === size
                          ? 'border-forest bg-forest text-cream'
                          : 'border-beige text-natural hover:border-sage'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-6">
              <p className="font-body font-medium text-forest text-sm mb-2">Quantity</p>
              <div className="inline-flex items-center border border-beige rounded-full overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2.5 text-natural hover:bg-sage/20 transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="px-5 py-2.5 font-body font-medium text-forest min-w-[3rem] text-center border-x border-beige">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2.5 text-natural hover:bg-sage/20 transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-8">
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-full font-body font-semibold text-sm transition-all duration-300 disabled:opacity-50 ${
                  addedFeedback
                    ? 'bg-sage text-white'
                    : 'bg-gold hover:bg-gold-light text-forest'
                }`}
              >
                {addedFeedback ? (
                  <>
                    <Check size={16} />
                    Added to Cart!
                  </>
                ) : (
                  <>
                    <ShoppingCart size={16} />
                    Add to Cart
                  </>
                )}
              </button>
              <button
                onClick={() => setIsWishlisted((v) => !v)}
                className={`w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                  isWishlisted
                    ? 'border-red-400 bg-red-50 text-red-500'
                    : 'border-beige text-natural hover:border-sage'
                }`}
                aria-label="Wishlist"
              >
                <Heart size={18} className={isWishlisted ? 'fill-current' : ''} />
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 p-4 bg-sage/10 rounded-2xl mb-6">
              {[
                { icon: Leaf, label: '100% Natural' },
                { icon: Shield, label: 'Cruelty-Free' },
                { icon: Recycle, label: 'Eco-Friendly' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1 text-center">
                  <Icon size={18} className="text-natural" />
                  <span className="text-xs font-body text-natural/70 font-medium">{label}</span>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div>
              <div className="flex border-b border-beige mb-4">
                {(['description', 'ingredients', 'howToUse'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-3 mr-6 text-sm font-body font-medium border-b-2 transition-all duration-200 ${
                      activeTab === tab
                        ? 'border-forest text-forest'
                        : 'border-transparent text-natural/60 hover:text-natural'
                    }`}
                  >
                    {tab === 'description'
                      ? 'Description'
                      : tab === 'ingredients'
                      ? 'Ingredients'
                      : 'How to Use'}
                  </button>
                ))}
              </div>

              {activeTab === 'description' && (
                <p className="font-body text-natural/80 text-sm leading-relaxed">
                  {product.description}
                </p>
              )}

              {activeTab === 'ingredients' && (
                <div>
                  <p className="font-body text-natural/70 text-sm mb-3">Key ingredients include:</p>
                  <div className="flex flex-wrap gap-2">
                    {(product.ingredients ?? []).map((ing) => (
                      <span
                        key={ing}
                        className="bg-sage/15 text-natural text-xs font-body px-3 py-1.5 rounded-full"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'howToUse' && (
                <p className="font-body text-natural/80 text-sm leading-relaxed">
                  {product.howToUse}
                </p>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <section className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-forest mb-8">
              You Might Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
