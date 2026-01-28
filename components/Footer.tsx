
import React from 'react';
import { Facebook, Instagram, Utensils, Heart, Phone, MapPin, Mail, Sparkles } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#2D3748] text-white pt-20 pb-10 overflow-hidden relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-16">

          {/* Brand Column */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-[#D4A574] p-3 rounded-xl">
                <Utensils size={24} className="text-white" />
              </div>
              <span className="text-2xl font-serif font-bold">The Old Cookstove</span>
            </div>
            <p className="text-white/70 leading-relaxed mb-6">
              Serving authentic Southern home cooking since 1985. Made with love, served with pride.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 p-3 rounded-lg hover:bg-[#D4A574] transition-all hover:scale-110"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 p-3 rounded-lg hover:bg-[#D4A574] transition-all hover:scale-110"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-6 flex items-center gap-2">
              <Sparkles size={16} className="text-[#D4A574]" />
              Quick Links
            </h4>
            <ul className="space-y-3">
              {['Home', 'Our Story', 'Menu', 'Gallery', 'Contact'].map((link, idx) => (
                <li key={idx}>
                  <a href={`#${link.toLowerCase().replace(' ', '')}`} className="text-white/70 hover:text-[#D4A574] transition-colors hover:translate-x-1 inline-block transition-transform">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-6 flex items-center gap-2">
              <Sparkles size={16} className="text-[#2C7A7B]" />
              Hours
            </h4>
            <ul className="space-y-3 text-white/70">
              <li className="flex justify-between gap-3">
                <span>Mon - Sat</span>
                <span className="text-white font-semibold">10:30 AM - 8:00 PM</span>
              </li>
              <li className="flex justify-between gap-3">
                <span>Sunday</span>
                <span className="text-white font-semibold">10:30 AM - 3:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-6 flex items-center gap-2">
              <Sparkles size={16} className="text-[#D4A574]" />
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-[#2C7A7B] mt-1 flex-shrink-0" />
                <span className="text-white/70 leading-relaxed">
                  123 Main Street<br />
                  Danville, AL 35619
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-[#2C7A7B] flex-shrink-0" />
                <a href="tel:2567734567" className="text-white/70 hover:text-[#D4A574] transition-colors">
                  (256) 773-4567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-[#2C7A7B] flex-shrink-0" />
                <a href="mailto:info@oldcookstove.com" className="text-white/70 hover:text-[#D4A574] transition-colors">
                  info@oldcookstove.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/50 text-sm text-center md:text-left">
              © {new Date().getFullYear()} The Old Cookstove. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-white/50 text-sm">
              <span>Made with</span>
              <Heart size={14} className="text-[#D4A574]" fill="currentColor" />
              <span>in Alabama</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
