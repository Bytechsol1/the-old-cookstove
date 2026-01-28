
import React, { useState, useEffect } from 'react';
import { Menu, X, Utensils, Phone, ShoppingBag, Heart } from 'lucide-react';
import Portal from './Portal';

interface HeaderProps {
  activeSection: string;
}

const Header: React.FC<HeaderProps> = ({ activeSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'Our Story', href: '#about', id: 'about' },
    { name: 'Menu', href: '#menu', id: 'menu' },
    { name: 'Gallery', href: '#gallery', id: 'gallery' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'py-3' : 'py-5'}`}>
        <div className="container mx-auto px-6">
          <nav className={`flex items-center justify-between rounded-2xl px-8 py-4 transition-all duration-500 shadow-lg ${isScrolled
              ? 'bg-white/95 backdrop-blur-xl'
              : 'bg-white'
            }`}>
            {/* Logo */}
            <a href="#home" className="flex items-center gap-3 group">
              <div className="bg-[#D4A574] p-3 rounded-xl transition-all group-hover:bg-[#2C7A7B] duration-300">
                <Utensils size={24} className="text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-serif font-bold text-[#2D3748] leading-none">The Old Cookstove</span>
                <span className="text-[10px] font-semibold tracking-[0.2em] text-[#2C7A7B] uppercase mt-1">Danville, Alabama</span>
              </div>
            </a>

            {/* Desktop Nav */}
            <ul className="hidden lg:flex items-center gap-10">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className={`text-sm font-semibold tracking-wide transition-all relative py-2 ${activeSection === link.id ? 'text-[#D4A574]' : 'text-[#2D3748]/70 hover:text-[#D4A574]'
                      }`}
                  >
                    {link.name}
                    <span className={`absolute -bottom-1 left-0 h-[2px] bg-[#D4A574] transition-all duration-300 ${activeSection === link.id ? 'w-full' : 'w-0'}`}></span>
                  </a>
                </li>
              ))}
            </ul>

            {/* Action Button */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsOrderModalOpen(true)}
                className="hidden sm:flex items-center gap-2 bg-[#D4A574] text-white px-6 py-3 rounded-xl text-sm font-bold uppercase tracking-wide hover:bg-[#B8935F] transition-all hover:scale-105 active:scale-95 shadow-md"
              >
                <ShoppingBag size={18} /> Order To-Go
              </button>

              <button
                className="lg:hidden p-3 text-[#2D3748] hover:bg-[#FFF8F0] rounded-xl transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
              </button>
            </div>
          </nav>
        </div>

        {/* Mobile Menu */}
        <div className={`fixed inset-0 bg-[#2C7A7B] z-[60] transition-all duration-500 lg:hidden ${isMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
          <div className="flex flex-col h-full p-10 overflow-y-auto">
            <div className="flex justify-between items-center mb-12">
              <span className="text-3xl font-serif font-bold text-[#D4A574]">Menu</span>
              <button onClick={() => setIsMenuOpen(false)} className="text-white p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors">
                <X size={30} />
              </button>
            </div>

            <ul className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <li key={link.id} className="border-b border-white/10 pb-4">
                  <a
                    href={link.href}
                    className="text-4xl font-serif font-bold text-white hover:text-[#D4A574] transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-10 flex flex-col gap-4">
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  setIsOrderModalOpen(true);
                }}
                className="flex items-center justify-center gap-3 bg-[#D4A574] text-white w-full py-5 rounded-xl text-lg font-bold hover:bg-[#B8935F] transition-colors shadow-lg"
              >
                <ShoppingBag size={22} /> Order To-Go
              </button>
              <a href="tel:2567734567" className="flex items-center justify-center gap-3 bg-white text-[#2C7A7B] w-full py-5 rounded-xl text-lg font-bold border-2 border-[#D4A574] hover:bg-[#FFF8F0] transition-colors">
                <Phone size={22} /> (256) 773-4567
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Order To-Go Modal */}
      <Portal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        title="Order To-Go"
      >
        <div className="space-y-6">
          <div className="text-center">
            <div className="inline-block p-4 bg-[#D4A574]/10 rounded-full mb-4">
              <Heart size={36} className="text-[#D4A574]" fill="currentColor" />
            </div>
            <p className="text-lg font-serif italic text-[#2D3748]">
              "Bringing Southern comfort to your home, one meal at a time."
            </p>
          </div>

          <p className="text-[#2D3748]/70 text-center leading-relaxed">
            Take home our legendary buffet or order a whole pie. Call us to place your order!
          </p>

          <div className="grid sm:grid-cols-2 gap-5">
            <a
              href="tel:2567734567"
              className="flex flex-col items-center gap-4 bg-white border-2 border-[#2C7A7B]/20 p-8 rounded-2xl hover:border-[#D4A574] hover:shadow-xl transition-all duration-300 group"
            >
              <div className="bg-[#D4A574] p-4 rounded-xl text-white group-hover:scale-110 transition-transform shadow-md">
                <Phone size={28} />
              </div>
              <div className="text-center">
                <span className="block text-[#2D3748] font-bold uppercase tracking-wide text-xs mb-1">Call Us</span>
                <span className="text-2xl font-serif font-bold text-[#2D3748]">(256) 773-4567</span>
              </div>
            </a>

            <div className="flex flex-col items-center gap-4 bg-[#FFF8F0] border-2 border-dashed border-[#2C7A7B]/20 p-8 rounded-2xl opacity-60">
              <div className="bg-[#2C7A7B]/20 p-4 rounded-xl text-[#2C7A7B]">
                <ShoppingBag size={28} />
              </div>
              <div className="text-center">
                <span className="block text-[#2D3748]/50 font-bold uppercase tracking-wide text-xs mb-1">Online Orders</span>
                <span className="text-xl font-serif font-bold text-[#2D3748]/40 italic">Coming Soon</span>
              </div>
            </div>
          </div>
        </div>
      </Portal>
    </>
  );
};

export default Header;
