import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Leaf, CheckCircle } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setStatus('loading');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 1200);
  };

  return (
    <section className="relative overflow-hidden bg-forest py-20 md:py-28">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 50%, #8EA77B 1px, transparent 1px), radial-gradient(circle at 80% 50%, #C9A646 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* Floating botanical decor */}
      <div className="absolute top-8 left-8 opacity-10 animate-float">
        <Leaf size={80} className="text-sage rotate-12" />
      </div>
      <div className="absolute bottom-8 right-8 opacity-10 animate-float-slow">
        <Leaf size={60} className="text-gold -rotate-12" />
      </div>

      <div className="relative max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/20 rounded-full px-4 py-2 mb-6">
            <Mail size={14} className="text-gold" />
            <span className="text-gold text-xs font-body font-medium uppercase tracking-wider">
              Join Our Community
            </span>
          </div>

          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-cream mb-4">
            Stay in the Know
          </h2>
          <p className="font-body text-cream/70 text-base md:text-lg mb-10 leading-relaxed">
            Subscribe to receive skincare tips, wellness insights, exclusive offers and first access
            to new Naya Naturals launches.
          </p>

          {status === 'success' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-3"
            >
              <CheckCircle size={48} className="text-sage" />
              <p className="font-heading text-xl text-cream font-semibold">You're subscribed!</p>
              <p className="font-body text-cream/70 text-sm">
                Welcome to the Naya Naturals community. Check your inbox for a welcome gift.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <div className="flex-1">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    aria-label="Email address"
                    className={`w-full px-5 py-3.5 rounded-full bg-white/10 border ${
                      error ? 'border-red-400' : 'border-cream/20'
                    } text-cream placeholder-cream/40 font-body text-sm focus:outline-none focus:border-gold focus:bg-white/15 transition-all duration-300`}
                  />
                  {error && (
                    <p className="mt-1.5 text-left text-red-400 text-xs font-body px-3">{error}</p>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="flex-shrink-0 bg-gold hover:bg-gold-light text-forest font-semibold font-body px-6 py-3.5 rounded-full transition-all duration-300 disabled:opacity-70 flex items-center justify-center gap-2"
                >
                  {status === 'loading' ? (
                    <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                  ) : (
                    <>
                      <Mail size={15} />
                      Subscribe
                    </>
                  )}
                </button>
              </div>
              <p className="mt-4 text-cream/40 text-xs font-body">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
