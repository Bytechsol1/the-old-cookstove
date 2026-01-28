
import React from 'react';
import { Heart, Users, ChefHat, Award, Clock, Sparkles } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-20">

          {/* Image Section */}
          <div className="flex-1 relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-8 border-[#FFF8F0]">
              <img
                src="/buffet_spread_1769619278250.png"
                alt="Southern buffet spread"
                className="w-full h-[500px] object-cover"
              />
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-[#D4A574] text-white p-8 rounded-2xl shadow-2xl border-4 border-white">
              <Award size={40} className="mb-2" />
              <div className="text-5xl font-serif font-bold">40+</div>
              <div className="text-xs uppercase tracking-wider font-bold">Years Serving</div>
            </div>
          </div>

          {/* Content Section */}
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 bg-[#2C7A7B]/10 px-4 py-2 rounded-full mb-6">
              <Sparkles size={16} className="text-[#2C7A7B]" />
              <span className="text-[#2C7A7B] font-bold uppercase tracking-wider text-sm">Our Story</span>
            </div>

            <h2 className="text-5xl md:text-6xl font-serif font-bold text-[#2D3748] mb-6 leading-tight">
              Southern Comfort,<br />
              <span className="text-[#D4A574]">Made with Love</span>
            </h2>

            <div className="space-y-5 text-[#2D3748]/70 text-lg leading-relaxed mb-10">
              <p>
                Since 1985, <strong className="text-[#D4A574] font-bold">The Old Cookstove</strong> has been serving authentic Southern home cooking to the good people of Danville and beyond. What started as a small family kitchen has grown into Alabama's favorite buffet destination.
              </p>
              <p>
                Every dish on our buffet is prepared fresh daily using time-honored recipes passed down through generations. From our famous fried chicken to our legendary coconut cream pie, we cook everything the old-fashioned way.
              </p>
            </div>

            {/* Feature Grid */}
            <div className="grid grid-cols-2 gap-5 mb-10">
              {[
                { icon: Heart, title: 'Family Recipes', desc: 'Passed down generations' },
                { icon: ChefHat, title: 'Fresh Daily', desc: 'Never frozen' },
                { icon: Users, title: 'Community', desc: 'Your family' },
                { icon: Clock, title: 'Since 1985', desc: '40+ years' },
              ].map((item, idx) => (
                <div key={idx} className="bg-[#FFF8F0] p-5 rounded-xl hover:shadow-lg transition-all duration-300 border border-[#D4A574]/20">
                  <div className="bg-[#D4A574]/10 p-3 rounded-lg inline-block mb-3">
                    <item.icon size={28} className="text-[#D4A574]" />
                  </div>
                  <h4 className="font-bold text-[#2D3748] mb-1 text-base">{item.title}</h4>
                  <p className="text-sm text-[#2D3748]/60">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-[#2C7A7B] text-white px-8 py-4 rounded-xl text-base font-bold uppercase tracking-wide hover:bg-[#234E52] transition-all hover:scale-105 shadow-lg"
            >
              Visit Us Today
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
