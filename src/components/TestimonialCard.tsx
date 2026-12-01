import React from 'react';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Testimonial } from '../types';

interface TestimonialCardProps {
  testimonial: Testimonial;
  index?: number;
}

export default function TestimonialCard({ testimonial, index = 0 }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="bg-white rounded-2xl p-6 shadow-glass hover:shadow-luxury transition-all duration-400 relative"
    >
      {/* Quote icon */}
      <div className="absolute top-4 right-5 text-gold/15">
        <Quote size={40} className="fill-current" />
      </div>

      {/* Stars */}
      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={14}
            className={
              i < testimonial.rating
                ? 'fill-gold text-gold'
                : 'fill-gray-200 text-gray-200'
            }
          />
        ))}
      </div>

      {/* Review text */}
      <p className="font-body text-natural/80 text-sm leading-relaxed mb-5 italic">
        "{testimonial.review}"
      </p>

      {/* Product reference */}
      {testimonial.product && (
        <p className="text-xs font-body text-sage font-medium mb-4 uppercase tracking-wider">
          {testimonial.product}
        </p>
      )}

      {/* Author */}
      <div className="flex items-center gap-3 pt-3 border-t border-beige">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sage to-natural flex items-center justify-center text-cream font-heading font-semibold text-sm flex-shrink-0">
          {testimonial.name.split(' ').map((n) => n[0]).join('')}
        </div>
        <div>
          <p className="font-heading font-semibold text-forest text-sm">{testimonial.name}</p>
          <p className="font-body text-natural/60 text-xs">{testimonial.location}</p>
        </div>
      </div>
    </motion.div>
  );
}
