import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Leaf, Heart, Shield, Recycle, ArrowRight, Star, Users } from 'lucide-react';
import Newsletter from '../components/Newsletter';

const values = [
  {
    icon: Leaf,
    title: 'Purity',
    description:
      'We use only the highest quality natural ingredients, free from harmful synthetics. Every formulation begins with a commitment to what nature provides.',
  },
  {
    icon: Heart,
    title: 'Integrity',
    description:
      'We are transparent about everything — our ingredients, sourcing, formulation philosophy and business practices. No secrets, no misleading claims.',
  },
  {
    icon: Shield,
    title: 'Efficacy',
    description:
      'Natural does not mean ineffective. Every product is formulated to deliver real, visible results backed by scientific evidence and botanical knowledge.',
  },
  {
    icon: Recycle,
    title: 'Sustainability',
    description:
      'We care deeply about the planet. Sustainable sourcing, responsible packaging and eco-conscious operations are non-negotiable commitments.',
  },
  {
    icon: Users,
    title: 'Community',
    description:
      'Our customers are at the heart of everything we do. We listen, learn and continuously improve to serve our community better.',
  },
  {
    icon: Star,
    title: 'Excellence',
    description:
      'We hold ourselves to the highest standards in every aspect of our business — from formulation quality to customer experience.',
  },
];

export default function About() {
  return (
    <div className="min-h-screen pt-16 md:pt-20">
      {/* ── PAGE HERO ── */}
      <section className="relative py-24 md:py-36 bg-forest overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 opacity-20">
          <img src="/naya 2.jpg" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-forest/80" />
        </div>

        {/* Botanical decor */}
        <div className="absolute top-10 right-10 opacity-10 animate-float">
          <Leaf size={120} className="text-sage rotate-12" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/20 rounded-full px-4 py-2 mb-6">
              <Leaf size={14} className="text-gold" />
              <span className="text-gold text-xs font-body font-medium uppercase tracking-widest">
                Our Story
              </span>
            </div>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-6">
              About <span className="text-gold italic">Naya Naturals</span>
            </h1>
            <p className="font-body text-cream/70 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
              A celebration of natural beauty, botanical wisdom and the belief that your skin
              deserves only the finest nature has to offer.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── OUR STORY ── */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-product">
                <img src="/naya3.jpg" alt="Our story" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/40 to-transparent" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 bg-sage/15 rounded-full px-4 py-2 mb-6">
                <Heart size={14} className="text-natural" />
                <span className="text-natural text-xs font-body font-medium uppercase tracking-wider">
                  How We Began
                </span>
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-forest mb-6">
                Our Story
              </h2>
              <div className="space-y-4 font-body text-natural/80 text-base leading-relaxed">
                <p>
                  Naya Naturals was founded on a simple but profound belief: that nature provides
                  everything we need to care for and celebrate our skin. Our journey began with a
                  fascination for botanical ingredients and their extraordinary ability to transform
                  skin health.
                </p>
                <p>
                  After years of research, formulation refinement and listening to the real needs of
                  our community, we created a range of products that harness the most potent, proven
                  botanical actives and deliver them in beautifully crafted formulations suitable for
                  all skin types.
                </p>
                <p>
                  Today, Naya Naturals is trusted by thousands of customers across Nigeria and
                  beyond — people who refuse to compromise on what they put on their skin and who
                  believe that beauty should be both effective and responsible.
                </p>
              </div>

              <div className="mt-8">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-forest font-body font-semibold px-7 py-3.5 rounded-full transition-all duration-300"
                >
                  Explore Our Products
                  <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── MISSION & VISION ── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-forest">
              Purpose & Vision
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="relative rounded-2xl overflow-hidden bg-forest p-8 md:p-10"
            >
              <div className="absolute top-6 right-6 opacity-10">
                <Heart size={80} className="text-gold fill-current" />
              </div>
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center mb-6">
                  <Heart size={24} className="text-gold" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-cream mb-4">Our Mission</h3>
                <p className="font-body text-cream/70 leading-relaxed text-base">
                  To empower every person to feel confident and beautiful in their skin through
                  natural, effective and responsibly produced skincare products. We exist to make
                  premium botanical beauty accessible, honest and transformative.
                </p>
              </div>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative rounded-2xl overflow-hidden bg-sage/15 border border-sage/20 p-8 md:p-10"
            >
              <div className="absolute top-6 right-6 opacity-10">
                <Star size={80} className="text-natural" />
              </div>
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-natural/15 flex items-center justify-center mb-6">
                  <Star size={24} className="text-natural" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-forest mb-4">Our Vision</h3>
                <p className="font-body text-natural/80 leading-relaxed text-base">
                  To become Africa's most trusted natural beauty and wellness brand — a name
                  synonymous with botanical excellence, skin transformation and unwavering commitment
                  to transparency and sustainability in every product we create.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── PHILOSOPHY ── */}
      <section className="py-20 md:py-28 bg-beige/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 bg-sage/15 rounded-full px-4 py-2 mb-6">
                <Leaf size={14} className="text-natural" />
                <span className="text-natural text-xs font-body font-medium uppercase tracking-wider">
                  Our Philosophy
                </span>
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-forest mb-6">
                Natural Beauty Philosophy
              </h2>
              <div className="space-y-4 font-body text-natural/80 text-base leading-relaxed">
                <p>
                  We believe natural beauty is not a trend — it is the original standard of
                  excellence. Plants have evolved over millions of years to produce some of the most
                  sophisticated chemical compounds on earth, many of which interact remarkably well
                  with human skin.
                </p>
                <p>
                  Our philosophy is to respect these natural systems, harness their power through
                  thoughtful formulation, and deliver products that work in harmony with your skin
                  rather than against it.
                </p>
                <p>
                  We also believe that how you care for your skin is an act of self-love. The ritual
                  of applying a beautiful natural formulation — feeling its texture, breathing its
                  botanical aromas — is as valuable as the ingredients themselves.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl overflow-hidden aspect-square shadow-product">
                  <img src="/naya5.jpg" alt="Natural ingredients" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-2xl overflow-hidden aspect-square shadow-product mt-6">
                  <img src="/naya6.jpg" alt="Botanical beauty" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-2xl overflow-hidden aspect-square shadow-product">
                  <img src="/naya7.jpg" alt="Skincare ritual" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-2xl overflow-hidden aspect-square shadow-product mt-6">
                  <img src="/naya8.jpg" alt="Wellness" className="w-full h-full object-cover" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CORE VALUES ── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-forest mb-4">
              Our Core Values
            </h2>
            <p className="font-body text-natural/70 text-base md:text-lg max-w-xl mx-auto">
              The principles that guide every decision we make at Naya Naturals.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-cream rounded-2xl p-6 hover:shadow-glass transition-shadow duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-sage/20 flex items-center justify-center mb-4">
                  <value.icon size={22} className="text-natural" />
                </div>
                <h3 className="font-heading font-semibold text-forest text-lg mb-2">{value.title}</h3>
                <p className="font-body text-natural/70 text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-forest relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="/naya9.jpg" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-forest" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-cream mb-5">
              Ready to Experience the{' '}
              <span className="text-gold italic">Naya Naturals Difference?</span>
            </h2>
            <p className="font-body text-cream/70 text-base mb-8 leading-relaxed">
              Explore our range of premium botanical beauty products and discover what natural
              skincare done right really feels like.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-forest font-body font-semibold px-8 py-4 rounded-full transition-all duration-300"
            >
              <Leaf size={16} />
              Shop Our Collection
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
