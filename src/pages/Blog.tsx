import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, ArrowRight, Leaf, Search, Tag } from 'lucide-react';
import { blogPosts } from '../data/blogPosts';
import Newsletter from '../components/Newsletter';

const allCategories = ['All', ...Array.from(new Set(blogPosts.map((p) => p.category)))];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const featured = blogPosts.find((p) => p.featured);
  const regular = useMemo(() => {
    let posts = blogPosts.filter((p) => !p.featured);
    if (activeCategory !== 'All') {
      posts = posts.filter((p) => p.category === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      posts = posts.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    return posts;
  }, [activeCategory, search]);

  return (
    <div className="min-h-screen pt-16 md:pt-20">
      {/* Page hero */}
      <section className="relative py-24 md:py-36 bg-forest overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img src="/naya7.jpg" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-forest/85" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/20 rounded-full px-4 py-2 mb-6">
              <Leaf size={14} className="text-gold" />
              <span className="text-gold text-xs font-body font-medium uppercase tracking-widest">Insights & Stories</span>
            </div>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-6">
              The Naya <span className="text-gold italic">Journal</span>
            </h1>
            <p className="font-body text-cream/70 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Skincare education, wellness guidance and beauty insights from the Naya Naturals team.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured article */}
      {featured && (
        <section className="py-14 bg-cream">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 mb-6">
              <Tag size={16} className="text-gold" />
              <span className="font-body font-medium text-gold text-sm uppercase tracking-wider">Featured Article</span>
            </div>
            <Link to={`/blog/${featured.id}`}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-2xl overflow-hidden shadow-product hover:shadow-luxury transition-all duration-500"
              >
                <div className="relative aspect-video lg:aspect-auto overflow-hidden">
                  <img
                    src={featured.image}
                    alt={featured.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-forest/20" />
                </div>
                <div className="bg-white p-8 md:p-10 lg:p-12 flex flex-col justify-center">
                  <span className="inline-block bg-sage/20 text-natural text-xs font-body font-medium px-3 py-1 rounded-full mb-4">
                    {featured.category}
                  </span>
                  <h2 className="font-heading text-2xl md:text-3xl font-bold text-forest mb-4 leading-snug group-hover:text-natural transition-colors">
                    {featured.title}
                  </h2>
                  <p className="font-body text-natural/70 text-sm leading-relaxed mb-6">
                    {featured.excerpt}
                  </p>
                  <div className="flex items-center gap-4 mb-6 text-xs font-body text-natural/60">
                    <span>{featured.author}</span>
                    <span>•</span>
                    <span>{featured.date}</span>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <Clock size={12} />
                      <span>{featured.readTime}</span>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-2 text-forest font-body font-semibold text-sm group-hover:gap-3 transition-all duration-200">
                    Read Article
                    <ArrowRight size={15} />
                  </div>
                </div>
              </motion.div>
            </Link>
          </div>
        </section>
      )}

      {/* Filter & search */}
      <div className="bg-white border-y border-beige py-4 sticky top-16 md:top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Search */}
            <div className="relative flex-1 max-w-xs">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-natural/40" />
              <input
                type="text"
                placeholder="Search articles..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-cream border border-beige rounded-full text-sm font-body text-forest placeholder-natural/40 focus:outline-none focus:border-sage"
              />
            </div>
            {/* Categories */}
            <div className="flex items-center gap-2 flex-wrap">
              {allCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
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
          </div>
        </div>
      </div>

      {/* Blog grid */}
      <section className="py-16 bg-cream/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {regular.length === 0 ? (
            <div className="text-center py-24">
              <Leaf size={48} className="text-sage mx-auto mb-5" />
              <h3 className="font-heading text-2xl font-bold text-forest mb-3">No Articles Found</h3>
              <p className="font-body text-natural/60 mb-5">Try adjusting your search or category filter.</p>
              <button
                onClick={() => { setSearch(''); setActiveCategory('All'); }}
                className="bg-gold text-forest font-body font-semibold px-6 py-2.5 rounded-full"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {regular.map((post, i) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link to={`/blog/${post.id}`} className="group block bg-white rounded-2xl overflow-hidden shadow-glass hover:shadow-luxury transition-all duration-400">
                    <div className="relative aspect-video overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="bg-white/90 text-natural text-xs font-body font-medium px-3 py-1 rounded-full">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-3 mb-3 text-xs font-body text-natural/60">
                        <span>{post.date}</span>
                        <span>•</span>
                        <div className="flex items-center gap-1">
                          <Clock size={12} />
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                      <h3 className="font-heading font-semibold text-forest text-lg mb-2 leading-snug group-hover:text-natural transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="font-body text-natural/70 text-sm leading-relaxed mb-4 line-clamp-2">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center gap-1.5 text-natural font-body font-medium text-sm group-hover:text-forest transition-colors">
                        Read More
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
