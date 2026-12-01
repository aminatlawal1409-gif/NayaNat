import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X, Leaf } from 'lucide-react';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import Newsletter from '../components/Newsletter';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc' | 'rating'>('default');
  const [showFilters, setShowFilters] = useState(false);

  // Sync category from URL param
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat && categories.includes(cat)) {
      setActiveCategory(cat);
    }
  }, [searchParams]);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by category
    if (activeCategory !== 'All') {
      result = result.filter((p) => p.category === activeCategory);
    }

    // Filter by search
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    // Sort
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
    }

    return result;
  }, [activeCategory, search, sortBy]);

  return (
    <div className="min-h-screen pt-16 md:pt-20 bg-cream/40">
      {/* Page hero */}
      <section className="relative py-16 md:py-24 bg-forest overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img src="/naya4.jpg" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-forest/80" />
        </div>
        <div className="absolute top-8 right-8 opacity-10 animate-float">
          <Leaf size={80} className="text-sage" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/20 rounded-full px-4 py-2 mb-5">
              <Leaf size={14} className="text-gold" />
              <span className="text-gold text-xs font-body font-medium uppercase tracking-widest">
                Natural Beauty
              </span>
            </div>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-4">
              Our <span className="text-gold italic">Collection</span>
            </h1>
            <p className="font-body text-cream/70 text-base md:text-lg max-w-xl mx-auto">
              Premium botanical formulations crafted to transform your skin naturally.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Controls bar */}
      <div className="sticky top-16 md:top-20 z-30 bg-white/95 backdrop-blur-sm border-b border-beige shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Search */}
            <div className="relative flex-1 max-w-sm">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-natural/40" />
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-cream border border-beige rounded-full text-sm font-body text-forest placeholder-natural/40 focus:outline-none focus:border-sage transition-colors"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-natural/40 hover:text-natural"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Category filters – desktop */}
            <div className="hidden md:flex items-center gap-2 flex-wrap">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-body font-medium transition-all duration-200 ${
                    activeCategory === cat
                      ? 'bg-forest text-cream'
                      : 'bg-cream text-natural hover:bg-sage/20'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Sort & mobile filter toggle */}
            <div className="flex items-center gap-2 ml-auto">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="px-4 py-2.5 bg-cream border border-beige rounded-full text-sm font-body text-forest focus:outline-none focus:border-sage"
              >
                <option value="default">Sort: Featured</option>
                <option value="price-asc">Price: Low–High</option>
                <option value="price-desc">Price: High–Low</option>
                <option value="rating">Top Rated</option>
              </select>
              <button
                onClick={() => setShowFilters((v) => !v)}
                className="md:hidden flex items-center gap-1.5 px-4 py-2.5 bg-forest text-cream rounded-full text-sm font-body"
              >
                <SlidersHorizontal size={14} />
                Filter
              </button>
            </div>
          </div>

          {/* Mobile category filters */}
          {showFilters && (
            <div className="md:hidden mt-3 flex items-center gap-2 flex-wrap pt-3 border-t border-beige">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => { handleCategoryChange(cat); setShowFilters(false); }}
                  className={`px-3 py-1.5 rounded-full text-xs font-body font-medium transition-all duration-200 ${
                    activeCategory === cat
                      ? 'bg-forest text-cream'
                      : 'bg-cream text-natural border border-beige'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Products grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Results summary */}
        <div className="flex items-center justify-between mb-6">
          <p className="font-body text-natural/70 text-sm">
            {filteredProducts.length === 0
              ? 'No products found'
              : `${filteredProducts.length} product${filteredProducts.length !== 1 ? 's' : ''}`}
            {activeCategory !== 'All' && ` in ${activeCategory}`}
            {search && ` matching "${search}"`}
          </p>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-20 h-20 rounded-full bg-sage/20 flex items-center justify-center mx-auto mb-5">
              <Leaf size={36} className="text-sage" />
            </div>
            <h3 className="font-heading text-2xl font-bold text-forest mb-3">No Products Found</h3>
            <p className="font-body text-natural/60 mb-6">
              Try adjusting your search or filter to find what you're looking for.
            </p>
            <button
              onClick={() => { setSearch(''); setActiveCategory('All'); }}
              className="bg-gold text-forest font-body font-semibold px-6 py-2.5 rounded-full"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>

      <Newsletter />
    </div>
  );
}
