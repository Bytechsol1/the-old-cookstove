
import React, { useState } from 'react';
import { Star, ShoppingBag, Utensils, Flame, Sparkles } from 'lucide-react';
import Portal from './Portal';

const buffetHighlights = [
  {
    name: 'Award-Winning Fried Chicken',
    desc: 'Hand-breaded daily. Crispy on the outside, juicy on the inside.',
    cat: 'Signature Dish',
    img: '/fried_chicken_hero_1769619255626.png',
    tag: 'FAMOUS'
  },
  {
    name: 'Slow-Cooked Roast Beef',
    desc: 'Tender, fall-apart roast beef with rich gravy.',
    cat: 'Sunday Special',
    img: '/roast_beef_1769619943632.png',
    tag: 'POPULAR'
  },
  {
    name: 'Homemade Mac & Cheese',
    desc: 'Creamy, cheesy perfection baked to golden-brown.',
    cat: 'Comfort Classic',
    img: '/mac_and_cheese_1769619927296.png',
    tag: 'FAVORITE'
  },
  {
    name: 'Fresh Collard Greens',
    desc: 'Slow-simmered with ham hock for authentic flavor.',
    cat: 'Southern Sides',
    img: '/collard_greens_1769619959932.png',
    tag: 'TRADITIONAL'
  },
  {
    name: 'Coconut Cream Pie',
    desc: 'Fluffy meringue on silky coconut custard.',
    cat: 'Signature Dessert',
    img: '/coconut_pie_1769619293806.png',
    tag: 'MUST TRY'
  },
  {
    name: 'Country Fried Steak',
    desc: 'Hand-battered and fried, smothered in creamy gravy.',
    cat: 'Hearty Entrée',
    img: '/country_fried_steak_1769619977261.png',
    tag: 'CLASSIC'
  },
];

const Menu: React.FC = () => {
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  return (
    <>
      <section className="py-24 md:py-32 bg-gradient-to-br from-[#FFF9F0] to-[#FFE8D6] relative overflow-hidden">
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          {/* Header */}
          <div className="text-center max-w-4xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-[#D4A574]/10 px-4 py-2 rounded-full mb-6">
              <Sparkles size={16} className="text-[#D4A574]" />
              <span className="text-[#D4A574] font-bold uppercase tracking-wider text-sm">Our Buffet</span>
            </div>

            <h2 className="text-5xl md:text-6xl font-serif font-bold text-[#2D3748] mb-6 leading-tight">
              All-You-Can-Eat<br />
              <span className="text-[#D4A574]">Southern Favorites</span>
            </h2>
            <p className="text-xl text-[#2D3748]/70 leading-relaxed">
              Over 50 items on our buffet daily • Everything made fresh from scratch
            </p>
          </div>

          {/* Menu Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {buffetHighlights.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2D3748]/60 via-transparent to-transparent"></div>

                  {/* Tag */}
                  <div className="absolute top-4 right-4 bg-[#D4A574] text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wide shadow-lg flex items-center gap-1">
                    <Star size={12} fill="currentColor" />
                    {item.tag}
                  </div>

                  {/* Category */}
                  <div className="absolute bottom-4 left-4 text-white">
                    <span className="text-xs uppercase tracking-wider font-bold bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">{item.cat}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-serif font-bold text-[#2D3748] mb-3">
                    {item.name}
                  </h3>
                  <p className="text-[#2D3748]/70 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Pricing Card */}
          <div className="max-w-5xl mx-auto bg-white rounded-3xl overflow-hidden shadow-2xl">
            <div className="grid md:grid-cols-2">
              {/* Pricing */}
              <div className="p-10 bg-[#D4A574] text-white">
                <div className="flex items-center gap-3 mb-8">
                  <Flame size={36} />
                  <h3 className="text-4xl font-serif font-bold">Buffet Pricing</h3>
                </div>
                <div className="space-y-5">
                  <div className="flex justify-between items-center pb-4 border-b border-white/20">
                    <span className="text-xl font-semibold">Adults</span>
                    <span className="text-4xl font-serif font-bold">$14.99</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-white/20">
                    <span className="text-xl font-semibold">Seniors (60+)</span>
                    <span className="text-4xl font-serif font-bold">$12.99</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-semibold">Kids (Under 12)</span>
                    <span className="text-4xl font-serif font-bold">$8.99</span>
                  </div>
                </div>
                <p className="text-sm text-white/70 mt-6 italic">*Drinks included. Tax not included.</p>
              </div>

              {/* To-Go */}
              <div className="p-10 bg-[#FFF8F0]">
                <div className="flex items-center gap-3 mb-8">
                  <ShoppingBag size={36} className="text-[#2C7A7B]" />
                  <h3 className="text-4xl font-serif font-bold text-[#2D3748]">Take It Home</h3>
                </div>
                <p className="text-[#2D3748]/70 mb-8 leading-relaxed text-lg">
                  Can't stay? No problem! Get our buffet to-go or order a whole pie to take home.
                </p>
                <button
                  onClick={() => setIsOrderModalOpen(true)}
                  className="w-full flex items-center justify-center gap-3 bg-[#2C7A7B] text-white px-8 py-5 rounded-xl text-lg font-bold uppercase tracking-wide hover:bg-[#234E52] transition-all hover:scale-105 shadow-lg"
                >
                  <ShoppingBag size={22} />
                  Order To-Go
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Order Modal */}
      <Portal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        title="Order To-Go"
      >
        <div className="space-y-6">
          <div className="text-center">
            <p className="text-2xl font-script text-[#D4A574]">
              Southern comfort to your home
            </p>
          </div>

          <p className="text-[#2D3748]/70 text-center leading-relaxed">
            Take home our legendary buffet or order a whole pie. Call us to place your order!
          </p>

          <a
            href="tel:2567734567"
            className="flex items-center justify-center gap-3 bg-[#D4A574] text-white w-full py-5 rounded-xl text-lg font-bold hover:bg-[#B8935F] transition-all hover:scale-105 shadow-lg"
          >
            Call (256) 773-4567 to Order
          </a>
        </div>
      </Portal>
    </>
  );
};

export default Menu;
