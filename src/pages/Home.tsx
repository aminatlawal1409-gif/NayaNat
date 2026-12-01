import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Leaf,
  ArrowRight,
  Star,
  Shield,
  Recycle,
  Heart,
  Sparkles,
  ChevronDown,
} from 'lucide-react';
import { products } from '../data/products';
import { testimonials } from '../data/testimonials';
import ProductCard from '../components/ProductCard';
import TestimonialCard from '../components/TestimonialCard';
import Newsletter from '../components/Newsletter';

const heroImages = ['/naya 2.jpg', '/naya3.jpg', '/naya4.jpg'];

const benefits = [
  {
    icon: Leaf,
    title: '100% Natural',
    description: 'Every product is formulated with carefully selected botanical ingredients.',
  },
  {
    icon: Shield,
    title: 'Dermatologist Reviewed',
    description: 'All our formulations are reviewed for safety, efficacy and skin compatibility.',
  },
  {
    icon: Recycle,
    title: 'Eco-Conscious',
    description: 'Sustainable sourcing, minimal packaging and eco-friendly practices throughout.',
  },
  {
    icon: Heart,
    title: 'Cruelty-Free',
    description: 'Never tested on animals. We believe beauty should come without harm.',
  },
];

const stats = [
  { number: '5,000+', label: 'Happy Customers' },
  { number: '15+', label: 'Product Formulas' },
  { number: '100%', label: 'Natural Ingredients' },
  { number: '4.9★', label: 'Average Rating' },
];

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const featuredProducts = products.slice(0, 4);
  const displayTestimonials = testimonials.slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* ── HERO SECTION ── */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-forest"
      >
        {/* Parallax background */}
        <motion.div style={{ y: heroY }} className="absolute inset-0 z-0">
          <img
            src="/naya 2.jpg"
            alt="Natural skincare hero"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forest/50 via-forest/40 to-forest/80" />
        </motion.div>

        {/* Botanical floating elements */}
        <div className="absolute top-20 left-6 md:left-16 opacity-20 animate-float pointer-events-none">
          <Leaf size={70} className="text-sage rotate-12" />
        </div>
        <div className="absolute top-32 right-6 md:right-20 opacity-15 animate-float-slow pointer-events-none">
          <Leaf size={50} className="text-gold -rotate-20" />
        </div>
        <div className="absolute bottom-32 left-10 md:left-24 opacity-10 animate-float pointer-events-none" style={{ animationDelay: '2s' }}>
          <Leaf size={40} className="text-sage rotate-45" />
        </div>

        {/* Hero content */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-gold/10 border border-gold/30 rounded-full px-4 py-2 mb-8"
          >
            <Sparkles size={14} className="text-gold" />
            <span className="text-gold text-xs font-body font-medium uppercase tracking-widest">
              Premium Natural Beauty
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-cream leading-tight mb-6"
          >
            Natural Beauty.{' '}
            <span className="text-gold italic">Holistic Wellness.</span>
            <br />
            Elevated Living.
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="font-body text-cream/80 text-base md:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed mb-10"
          >
            Discover Naya Naturals — where ancient botanical wisdom meets modern skincare science to
            create products that honour your skin and elevate your everyday rituals.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-forest font-body font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-luxury hover:-translate-y-0.5 text-sm md:text-base"
            >
              <Leaf size={16} />
              Shop Products
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 border-2 border-cream/40 hover:border-cream text-cream font-body font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:-translate-y-0.5 text-sm md:text-base"
            >
              Explore More
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-cream/40"
        >
          <span className="text-xs font-body tracking-widest uppercase">Scroll</span>
          <ChevronDown size={18} className="animate-bounce" />
        </motion.div>
      </section>

      {/* ── BRAND BENEFITS ── */}
      <section className="py-16 md:py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {benefits.map((benefit, i) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-14 h-14 rounded-full bg-sage/20 flex items-center justify-center mx-auto mb-4">
                  <benefit.icon size={26} className="text-natural" />
                </div>
                <h3 className="font-heading font-semibold text-forest text-base mb-2">
                  {benefit.title}
                </h3>
                <p className="font-body text-natural/70 text-sm leading-relaxed hidden md:block">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT INTRO ── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Images */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-product">
                <img
                  src="/naya3.jpg"
                  alt="Naya Naturals botanical products"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/30 to-transparent" />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-5 -right-5 bg-gold rounded-2xl p-4 shadow-luxury">
                <div className="text-center">
                  <p className="font-heading text-2xl font-bold text-forest">100%</p>
                  <p className="font-body text-xs text-forest/80 font-medium">Natural</p>
                </div>
              </div>
              {/* Second image */}
              <div className="absolute -top-6 -right-6 w-36 h-36 rounded-xl overflow-hidden shadow-luxury border-4 border-white hidden md:block">
                <img src="/naya4.jpg" alt="Skincare product" className="w-full h-full object-cover" />
              </div>
            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 bg-sage/15 rounded-full px-4 py-2 mb-6">
                <Leaf size={14} className="text-natural" />
                <span className="text-natural text-xs font-body font-medium uppercase tracking-wider">
                  About Naya Naturals
                </span>
              </div>
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-forest leading-tight mb-6">
                Where Nature Meets{' '}
                <span className="text-natural italic">Skincare Science</span>
              </h2>
              <p className="font-body text-natural/80 text-base leading-relaxed mb-5">
                Naya Naturals was born from a deep belief that the best skincare comes from nature.
                We harness the power of botanical ingredients — time-tested plant actives refined
                through modern formulation science — to create products that genuinely transform skin.
              </p>
              <p className="font-body text-natural/80 text-base leading-relaxed mb-8">
                Every product we create begins with the finest natural ingredients, chosen for their
                proven efficacy and sourced with care for people and planet. We believe skincare
                should be a ritual, not a routine — a moment of intentional self-care.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-5 mb-8">
                {stats.map((stat) => (
                  <div key={stat.label} className="bg-cream rounded-xl p-4">
                    <p className="font-heading text-2xl font-bold text-forest">{stat.number}</p>
                    <p className="font-body text-natural/70 text-sm">{stat.label}</p>
                  </div>
                ))}
              </div>

              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-forest hover:bg-forest-light text-cream font-body font-semibold px-7 py-3.5 rounded-full transition-all duration-300"
              >
                Our Story
                <ArrowRight size={16} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section className="py-20 md:py-28 bg-cream/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <div className="inline-flex items-center gap-2 bg-sage/15 rounded-full px-4 py-2 mb-5">
              <Star size={14} className="text-natural fill-natural" />
              <span className="text-natural text-xs font-body font-medium uppercase tracking-wider">
                Featured Products
              </span>
            </div>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-forest mb-4">
              Our Best-Loved Products
            </h2>
            <p className="font-body text-natural/70 text-base md:text-lg max-w-xl mx-auto">
              Carefully crafted botanical formulations trusted by thousands of customers for visible,
              lasting results.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 border-2 border-forest text-forest hover:bg-forest hover:text-cream font-body font-semibold px-8 py-3.5 rounded-full transition-all duration-300"
            >
              View All Products
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="py-20 md:py-28 bg-forest relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute inset-0 opacity-5">
          <img src="/naya5.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-forest/90" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/20 rounded-full px-4 py-2 mb-6">
                <Shield size={14} className="text-gold" />
                <span className="text-gold text-xs font-body font-medium uppercase tracking-wider">
                  Why Naya Naturals
                </span>
              </div>
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-cream leading-tight mb-8">
                The Naya Naturals{' '}
                <span className="text-gold italic">Difference</span>
              </h2>

              <div className="space-y-6">
                {[
                  {
                    title: 'Transparent Ingredients',
                    desc: 'Every ingredient in every product is clearly listed and explained. No mystery compounds, no hidden chemicals.',
                  },
                  {
                    title: 'Clinically Informed Formulas',
                    desc: 'Our botanicals are selected based on scientific evidence of efficacy, not marketing trends.',
                  },
                  {
                    title: 'Ethical Sourcing',
                    desc: 'We source ingredients responsibly, supporting sustainable farming and fair trade practices.',
                  },
                  {
                    title: 'Results You Can See',
                    desc: 'Thousands of customers have experienced real, visible improvements in their skin health.',
                  },
                ].map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-7 h-7 rounded-full bg-gold flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3.5 h-3.5 text-forest" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold text-cream text-base mb-1">{item.title}</h4>
                      <p className="font-body text-cream/60 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden aspect-[4/5] shadow-2xl">
                <img
                  src="/naya6.jpg"
                  alt="Naya Naturals quality"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/50 to-transparent" />
              </div>
              {/* Gold accent */}
              <div className="absolute -top-4 -left-4 w-24 h-24 rounded-full border-4 border-gold/30 opacity-50" />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-full border-4 border-gold/20 opacity-30" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-20 md:py-28 bg-beige/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <div className="inline-flex items-center gap-2 bg-sage/15 rounded-full px-4 py-2 mb-5">
              <Star size={14} className="text-natural fill-natural" />
              <span className="text-natural text-xs font-body font-medium uppercase tracking-wider">
                Customer Stories
              </span>
            </div>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-forest mb-4">
              Loved by Real People
            </h2>
            <p className="font-body text-natural/70 text-base md:text-lg max-w-xl mx-auto">
              Real experiences from our community of natural beauty enthusiasts.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {displayTestimonials.map((testimonial, i) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} index={i} />
            ))}
          </div>

          <div className="text-center mt-10">
            <div className="inline-flex items-center gap-2 text-natural/60 font-body text-sm">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} className="fill-gold text-gold" />
                ))}
              </div>
              <span>4.9 average across 500+ reviews</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <Newsletter />
    </div>
  );
}
