import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MessageSquare,
  User,
  FileText,
  CheckCircle,
  Leaf,
  Instagram,
  Facebook,
  Twitter,
  MapPin,
  Phone,
  Clock,
} from 'lucide-react';
import type { ContactFormData } from '../types';
import Newsletter from '../components/Newsletter';

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

function validateForm(data: ContactFormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.fullName.trim()) errors.fullName = 'Please enter your full name.';
  else if (data.fullName.trim().length < 2) errors.fullName = 'Name must be at least 2 characters.';

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email.trim()) errors.email = 'Please enter your email address.';
  else if (!emailRegex.test(data.email)) errors.email = 'Please enter a valid email address.';

  if (!data.subject.trim()) errors.subject = 'Please enter a subject.';

  if (!data.message.trim()) errors.message = 'Please enter your message.';
  else if (data.message.trim().length < 10) errors.message = 'Message must be at least 10 characters.';

  return errors;
}

export default function Contact() {
  const [form, setForm] = useState<ContactFormData>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setStatus('loading');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setForm({ fullName: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  const inputClass = (field: keyof FormErrors) =>
    `w-full px-4 py-3.5 rounded-xl border font-body text-forest text-sm bg-white focus:outline-none transition-all duration-200 ${
      errors[field]
        ? 'border-red-400 focus:border-red-400'
        : 'border-beige focus:border-sage hover:border-sage/60'
    }`;

  return (
    <div className="min-h-screen pt-16 md:pt-20">
      {/* Page hero */}
      <section className="relative py-24 md:py-36 bg-forest overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img src="/naya9.jpg" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-forest/85" />
        </div>
        <div className="absolute top-10 right-10 opacity-10 animate-float">
          <Leaf size={80} className="text-sage" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/20 rounded-full px-4 py-2 mb-6">
              <MessageSquare size={14} className="text-gold" />
              <span className="text-gold text-xs font-body font-medium uppercase tracking-widest">Get in Touch</span>
            </div>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-6">
              Contact <span className="text-gold italic">Us</span>
            </h1>
            <p className="font-body text-cream/70 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              We would love to hear from you. Whether you have a question about our products, need
              skincare guidance, or simply want to connect.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact section */}
      <section className="py-20 md:py-28 bg-cream/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
            {/* Contact info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-forest mb-6">
                Let's Connect
              </h2>
              <p className="font-body text-natural/70 text-sm leading-relaxed mb-8">
                Our team is here to help with product questions, skincare guidance, orders and
                general enquiries. We aim to respond to all messages within 24 hours.
              </p>

              {/* Info cards */}
              <div className="space-y-4 mb-8">
                {[
                  {
                    icon: Mail,
                    title: 'Email',
                    value: 'shamsudeenola6@gmail.com',
                    subtitle: 'We respond within 24 hours',
                    href: 'mailto:shamsudeenola6@gmail.com',
                  },
                  {
                    icon: Phone,
                    title: 'Phone',
                    value: '07031446873 · 08160443665',
                    subtitle: 'Monday to Saturday',
                    href: 'tel:07031446873',
                  },
                  {
                    icon: MapPin,
                    title: 'Address',
                    value: '2 Adetunji Close, along Anobi Nuah Street, Mowe.',
                    subtitle: 'Serving customers nationwide',
                    href: undefined,
                  },
                  {
                    icon: Clock,
                    title: 'Response Time',
                    value: 'Within 24 hours',
                    subtitle: 'Monday to Saturday',
                    href: undefined,
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 bg-white rounded-xl p-4 shadow-sm"
                  >
                    <div className="w-10 h-10 rounded-full bg-sage/20 flex items-center justify-center flex-shrink-0">
                      <item.icon size={18} className="text-natural" />
                    </div>
                    <div>
                      <p className="font-body font-semibold text-forest text-sm">{item.title}</p>
                      {item.href ? (
                        <a href={item.href} className="font-body text-natural text-sm hover:text-forest transition-colors">
                          {item.value}
                        </a>
                      ) : (
                        <p className="font-body text-natural text-sm">{item.value}</p>
                      )}
                      <p className="font-body text-natural/50 text-xs">{item.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social */}
              <div>
                <p className="font-body font-semibold text-forest text-sm mb-3">
                  Follow Us
                </p>
                <div className="flex items-center gap-3">
                  {[
                    { icon: Instagram, label: 'Instagram', href: '#' },
                    { icon: Facebook, label: 'Facebook', href: '#' },
                    { icon: Twitter, label: 'Twitter / X', href: '#' },
                  ].map(({ icon: Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      className="w-10 h-10 rounded-full border border-beige flex items-center justify-center text-natural hover:border-gold hover:text-gold transition-all duration-300"
                    >
                      <Icon size={18} />
                    </a>
                  ))}
                </div>
              </div>

              {/* Map placeholder */}
              <div className="mt-8 rounded-2xl overflow-hidden border border-beige bg-beige/50 aspect-video flex items-center justify-center">
                <div className="text-center px-4">
                  <MapPin size={36} className="text-sage mx-auto mb-2" />
                  <p className="font-body text-natural/70 text-sm font-medium">2 Adetunji Close</p>
                  <p className="font-body text-natural/60 text-xs">Along Anobi Nuah Street, Mowe</p>
                </div>
              </div>
            </motion.div>

            {/* Contact form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3"
            >
              <div className="bg-white rounded-2xl shadow-glass p-6 md:p-8">
                {status === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center gap-4 py-12 text-center"
                  >
                    <CheckCircle size={56} className="text-sage" />
                    <h3 className="font-heading text-2xl font-bold text-forest">Message Sent!</h3>
                    <p className="font-body text-natural/70 max-w-sm">
                      Thank you for reaching out. We will get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="mt-4 bg-gold text-forest font-body font-semibold px-6 py-2.5 rounded-full"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <>
                    <h3 className="font-heading text-xl font-bold text-forest mb-6">
                      Send Us a Message
                    </h3>
                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
                      {/* Full Name */}
                      <div>
                        <label className="block font-body font-medium text-forest text-sm mb-1.5">
                          <User size={14} className="inline mr-1 mb-0.5" />
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="fullName"
                          value={form.fullName}
                          onChange={handleChange}
                          placeholder="Your full name"
                          className={inputClass('fullName')}
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-red-500 text-xs font-body">{errors.fullName}</p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block font-body font-medium text-forest text-sm mb-1.5">
                          <Mail size={14} className="inline mr-1 mb-0.5" />
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          className={inputClass('email')}
                        />
                        {errors.email && (
                          <p className="mt-1 text-red-500 text-xs font-body">{errors.email}</p>
                        )}
                      </div>

                      {/* Subject */}
                      <div>
                        <label className="block font-body font-medium text-forest text-sm mb-1.5">
                          <FileText size={14} className="inline mr-1 mb-0.5" />
                          Subject *
                        </label>
                        <select
                          name="subject"
                          value={form.subject}
                          onChange={handleChange}
                          className={inputClass('subject')}
                        >
                          <option value="">Select a subject</option>
                          <option value="Product Enquiry">Product Enquiry</option>
                          <option value="Order Support">Order Support</option>
                          <option value="Skincare Guidance">Skincare Guidance</option>
                          <option value="Wholesale / Partnership">Wholesale / Partnership</option>
                          <option value="General Enquiry">General Enquiry</option>
                          <option value="Other">Other</option>
                        </select>
                        {errors.subject && (
                          <p className="mt-1 text-red-500 text-xs font-body">{errors.subject}</p>
                        )}
                      </div>

                      {/* Message */}
                      <div>
                        <label className="block font-body font-medium text-forest text-sm mb-1.5">
                          <MessageSquare size={14} className="inline mr-1 mb-0.5" />
                          Message *
                        </label>
                        <textarea
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          placeholder="Tell us how we can help you..."
                          rows={5}
                          className={`${inputClass('message')} resize-none`}
                        />
                        {errors.message && (
                          <p className="mt-1 text-red-500 text-xs font-body">{errors.message}</p>
                        )}
                      </div>

                      <button
                        type="submit"
                        disabled={status === 'loading'}
                        className="w-full bg-gold hover:bg-gold-light text-forest font-body font-semibold py-4 rounded-full transition-all duration-300 disabled:opacity-70 flex items-center justify-center gap-2"
                      >
                        {status === 'loading' ? (
                          <>
                            <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            Sending...
                          </>
                        ) : (
                          <>
                            <Mail size={16} />
                            Send Message
                          </>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
