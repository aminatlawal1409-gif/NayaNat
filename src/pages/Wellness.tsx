import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Leaf, Clock, ChevronDown, ChevronUp, ArrowRight, Heart, Sparkles } from 'lucide-react';
import { wellnessArticles } from '../data/wellness';
import Newsletter from '../components/Newsletter';

const categoryColors: Record<string, string> = {
  'Skincare Routines': 'bg-sage/20 text-natural',
  'Nutrition': 'bg-gold/15 text-gold',
  'Mind-Body': 'bg-forest/10 text-forest',
  'Body Wellness': 'bg-beige text-natural',
  'Seasonal Care': 'bg-sage/15 text-natural',
  'Home Spa': 'bg-gold/10 text-gold',
};

export default function Wellness() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <div className="min-h-screen pt-16 md:pt-20">
      {/* Page hero */}
      <section className="relative py-24 md:py-36 bg-forest overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="/naya5.jpg" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-forest/85" />
        </div>
        <div className="absolute top-10 left-10 opacity-10 animate-float">
          <Leaf size={100} className="text-sage rotate-12" />
        </div>
        <div className="absolute bottom-10 right-10 opacity-10 animate-float-slow">
          <Heart size={80} className="text-gold" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/20 rounded-full px-4 py-2 mb-6">
              <Sparkles size={14} className="text-gold" />
              <span className="text-gold text-xs font-body font-medium uppercase tracking-widest">Holistic Living</span>
            </div>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-6">
              Wellness & <span className="text-gold italic">Beauty</span>
            </h1>
            <p className="font-body text-cream/70 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Discover routines, rituals and guidance to nourish your skin, mind and spirit from the inside out.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Intro section */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Leaf, title: 'Natural Skincare', desc: 'Evidence-backed botanical routines for every skin type and concern.', color: 'bg-sage/15' },
              { icon: Heart, title: 'Holistic Wellness', desc: 'Connecting inner health to outer radiance through lifestyle and nutrition.', color: 'bg-gold/10' },
              { icon: Sparkles, title: 'Beauty Rituals', desc: 'Transforming daily skincare into meaningful self-care rituals.', color: 'bg-beige' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`${item.color} rounded-2xl p-6 text-center`}
              >
                <div className="w-14 h-14 rounded-full bg-white/60 flex items-center justify-center mx-auto mb-4">
                  <item.icon size={26} className="text-natural" />
                </div>
                <h3 className="font-heading font-semibold text-forest text-lg mb-2">{item.title}</h3>
                <p className="font-body text-natural/70 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Wellness articles */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-forest mb-4">
              Wellness Guides
            </h2>
            <p className="font-body text-natural/70 text-base md:text-lg max-w-xl mx-auto">
              Practical routines and tips for a more intentional, radiant lifestyle.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {wellnessArticles.map((article, i) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-cream rounded-2xl overflow-hidden shadow-glass hover:shadow-luxury transition-all duration-400 group"
              >
                {/* Image */}
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3">
                    <span className={`text-xs font-body font-medium px-3 py-1 rounded-full ${categoryColors[article.category] ?? 'bg-sage/20 text-natural'}`}>
                      {article.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-center gap-1.5 mb-3 text-natural/60">
                    <Clock size={13} />
                    <span className="text-xs font-body">{article.readTime} read</span>
                  </div>
                  <h3 className="font-heading font-semibold text-forest text-lg mb-2 leading-snug">
                    {article.title}
                  </h3>
                  <p className="font-body text-natural/70 text-sm leading-relaxed mb-4">
                    {article.excerpt}
                  </p>

                  {/* Tips accordion */}
                  {article.tips && (
                    <div>
                      <button
                        onClick={() => setExpandedId(expandedId === article.id ? null : article.id)}
                        className="flex items-center gap-2 text-natural font-body text-sm font-medium hover:text-forest transition-colors"
                      >
                        {expandedId === article.id ? (
                          <>
                            <ChevronUp size={16} />
                            Hide Tips
                          </>
                        ) : (
                          <>
                            <ChevronDown size={16} />
                            See Top Tips
                          </>
                        )}
                      </button>

                      {expandedId === article.id && (
                        <motion.ul
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="mt-3 space-y-2"
                        >
                          {article.tips.map((tip, ti) => (
                            <li key={ti} className="flex items-start gap-2">
                              <div className="w-5 h-5 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <span className="text-gold text-[10px] font-bold">{ti + 1}</span>
                              </div>
                              <span className="font-body text-natural/80 text-sm">{tip}</span>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lifestyle imagery section */}
      <section className="py-20 bg-beige/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 bg-sage/15 rounded-full px-4 py-2 mb-6">
                <Heart size={14} className="text-natural" />
                <span className="text-natural text-xs font-body font-medium uppercase tracking-wider">The Naya Wellness Way</span>
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-forest mb-6">
                Beauty Begins with <span className="text-natural italic">Wellness</span>
              </h2>
              <p className="font-body text-natural/80 text-base leading-relaxed mb-5">
                At Naya Naturals, we understand that truly radiant skin is the result of a holistic
                approach to wellbeing. The products you apply matter — but so does the food you eat,
                the sleep you get, and the stress you manage.
              </p>
              <p className="font-body text-natural/80 text-base leading-relaxed mb-8">
                Our wellness guidance integrates the best of natural skincare with evidence-based
                lifestyle recommendations to help you look and feel your most radiant self, inside and out.
              </p>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 bg-forest hover:bg-forest-light text-cream font-body font-semibold px-7 py-3.5 rounded-full transition-all duration-300"
              >
                Read Our Blog
                <ArrowRight size={16} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="grid grid-cols-2 gap-4">
                {['/naya9.jpg', '/naya10.jpg', '/naya 2.jpg', '/naya3.jpg'].map((src, i) => (
                  <div
                    key={i}
                    className={`rounded-2xl overflow-hidden shadow-product ${i % 2 === 1 ? 'mt-6' : ''}`}
                  >
                    <img src={src} alt="Wellness lifestyle" className="w-full aspect-square object-cover" loading="lazy" />
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-forest relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Leaf size={300} className="text-sage absolute -top-20 -right-20 rotate-12" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-cream mb-5">
              Start Your Wellness Journey Today
            </h2>
            <p className="font-body text-cream/70 text-base mb-8 leading-relaxed">
              Explore our range of botanical beauty products crafted to support your skin's health naturally.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-forest font-body font-semibold px-8 py-4 rounded-full transition-all duration-300"
            >
              <Leaf size={16} />
              Shop Natural Products
            </Link>
          </motion.div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
