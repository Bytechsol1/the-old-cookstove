
import React from 'react';
import { ChevronDown, Star, Award, Phone, Utensils } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/fried_chicken_hero_1769619255626.png)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#2D3748]/90 via-[#2C7A7B]/85 to-[#2D3748]/90"></div>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center py-32">
        <div className="max-w-5xl mx-auto space-y-10 animate-fade-in-up">

          {/* Top Badge */}
          <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md border-2 border-[#D4A574] px-6 py-3 rounded-full">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} className="text-[#D4A574]" fill="currentColor" />
              ))}
            </div>
            <span className="text-white font-semibold">Alabama's #1 Southern Buffet</span>
          </div>

          {/* Main Heading */}
          <div>
            <h1 className="text-7xl md:text-8xl lg:text-9xl font-serif font-bold text-white leading-none mb-4">
              The Old<br />
              <span className="text-[#D4A574]">Cookstove</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 font-semibold tracking-wide">
              Danville, Alabama • Since 1985
            </p>
          </div>

          {/* Subtitle */}
          <p className="text-3xl md:text-4xl font-script text-[#D4A574]">
            Southern Home Cooking
          </p>

          <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            Authentic recipes passed down through generations.<br />
            Made fresh daily with love and tradition.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6">
            <a
              href="#menu"
              className="group flex items-center gap-3 bg-[#D4A574] text-white px-10 py-5 rounded-xl text-lg font-bold uppercase tracking-wide hover:bg-[#B8935F] transition-all hover:scale-105 active:scale-95 shadow-xl"
            >
              <Utensils size={24} />
              View Our Menu
              <ChevronDown size={22} className="group-hover:translate-x-1 transition-transform rotate-[-90deg]" />
            </a>

            <a
              href="tel:2567734567"
              className="group flex items-center gap-3 bg-white text-[#2C7A7B] px-10 py-5 rounded-xl text-lg font-bold uppercase tracking-wide hover:bg-[#FFF8F0] transition-all hover:scale-105 active:scale-95 shadow-xl border-2 border-[#D4A574]"
            >
              <Phone size={24} />
              Call Us Now
            </a>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 max-w-4xl mx-auto">
            {[
              { title: 'All-You-Can-Eat', subtitle: 'Unlimited Buffet' },
              { title: 'Fresh Daily', subtitle: 'Made from Scratch' },
              { title: 'Family Owned', subtitle: '40+ Years' },
            ].map((item, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-xl">
                <div className="text-4xl font-serif font-bold text-[#D4A574] mb-2">
                  {item.title}
                </div>
                <div className="text-white/70 font-semibold">{item.subtitle}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown size={32} className="text-[#D4A574]" />
      </div>
    </div>
  );
};

export default Hero;
