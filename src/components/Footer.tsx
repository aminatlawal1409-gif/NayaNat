import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone, Leaf, Heart } from 'lucide-react';

const footerLinks = {
  shop: [
    { label: 'All Products', path: '/products' },
    { label: 'Serums', path: '/products?category=Serums' },
    { label: 'Moisturisers', path: '/products?category=Moisturisers' },
    { label: 'Body Care', path: '/products?category=Body+Care' },
    { label: 'Gift Sets', path: '/products' },
  ],
  company: [
    { label: 'About Us', path: '/about' },
    { label: 'Our Story', path: '/about' },
    { label: 'Wellness', path: '/wellness' },
    { label: 'Blog', path: '/blog' },
    { label: 'Contact', path: '/contact' },
  ],
  support: [
    { label: 'FAQ', path: '/contact' },
    { label: 'Shipping Policy', path: '/contact' },
    { label: 'Returns & Exchanges', path: '/contact' },
    { label: 'Privacy Policy', path: '/contact' },
    { label: 'Terms of Service', path: '/contact' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-forest text-cream">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-2 flex flex-col items-center text-center sm:items-start sm:text-left">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-gold/40">
                <img
                  src="/nabeutylogo.png"
                  alt="Naya Naturals"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <div>
                <div className="font-heading text-gold font-bold text-base tracking-wide">
                  NAYA NATURALS
                </div>
                <div className="text-cream/50 text-[10px] tracking-widest uppercase">
                  Beauty & Wellness
                </div>
              </div>
            </Link>
            <p className="font-body text-cream/70 text-sm leading-relaxed mb-6 max-w-xs">
              Celebrating natural beauty through carefully crafted botanical formulations. We believe
              that true beauty begins with nature, nurtured by science.
            </p>

            {/* Social links */}
            <div className="flex items-center justify-center sm:justify-start gap-3 mb-6">
              {[
                { icon: Instagram, label: 'Instagram', href: '#' },
                { icon: Facebook, label: 'Facebook', href: '#' },
                { icon: Twitter, label: 'Twitter / X', href: '#' },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-cream/20 flex items-center justify-center text-cream/60 hover:border-gold hover:text-gold transition-all duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>

            {/* Contact info */}
            <div className="space-y-2.5 w-full">
              <div className="flex items-start justify-center sm:justify-start gap-2 text-cream/60 text-sm font-body">
                <Mail size={15} className="mt-0.5 text-gold/70 flex-shrink-0" />
                <a href="mailto:shamsudeenola6@gmail.com" className="hover:text-gold transition-colors duration-200 break-all">
                  shamsudeenola6@gmail.com
                </a>
              </div>
              <div className="flex items-start justify-center sm:justify-start gap-2 text-cream/60 text-sm font-body">
                <Phone size={15} className="mt-0.5 text-gold/70 flex-shrink-0" />
                <div className="flex flex-col gap-0.5 items-center sm:items-start">
                  <a href="tel:07031446873" className="hover:text-gold transition-colors duration-200">07031446873</a>
                  <a href="tel:08160443665" className="hover:text-gold transition-colors duration-200">08160443665</a>
                </div>
              </div>
              <div className="flex items-start justify-center sm:justify-start gap-2 text-cream/60 text-sm font-body">
                <MapPin size={15} className="mt-0.5 text-gold/70 flex-shrink-0" />
                <span className="text-center sm:text-left">2 Adetunji Close, along Anobi Nuah Street, Mowe.</span>
              </div>
            </div>
          </div>

          {/* Shop */}
          <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
            <h4 className="font-heading text-gold font-semibold text-base mb-4">Shop</h4>
            <ul className="space-y-2.5">
              {footerLinks.shop.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="font-body text-cream/60 text-sm hover:text-gold transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
            <h4 className="font-heading text-gold font-semibold text-base mb-4">Company</h4>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="font-body text-cream/60 text-sm hover:text-gold transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
            <h4 className="font-heading text-gold font-semibold text-base mb-4">Support</h4>
            <ul className="space-y-2.5">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="font-body text-cream/60 text-sm hover:text-gold transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-cream/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-cream/40 text-sm text-center sm:text-left">
            © {new Date().getFullYear()} Naya Naturals Beauty & Wellness. All rights reserved.
          </p>
          <div className="flex items-center gap-1 font-body text-cream/40 text-sm">
            <span>Made with</span>
            <Heart size={13} className="text-gold/60 mx-0.5 fill-current" />
            <span>for natural beauty</span>
            <Leaf size={13} className="text-sage ml-1" />
          </div>
        </div>
      </div>
    </footer>
  );
}
