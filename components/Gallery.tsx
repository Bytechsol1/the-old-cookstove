
import React from 'react';
import { Camera, Heart, Instagram, Sparkles, Eye } from 'lucide-react';

const images = [
  { src: '/fried_chicken_hero_1769619255626.png', span: 'col-span-2 row-span-2', title: 'Award-Winning Fried Chicken' },
  { src: '/coconut_pie_1769619293806.png', span: 'col-span-1 row-span-1', title: 'Famous Coconut Cream Pie' },
  { src: '/mac_and_cheese_1769619927296.png', span: 'col-span-1 row-span-1', title: 'Homemade Mac & Cheese' },
  { src: '/buffet_spread_1769619278250.png', span: 'col-span-1 row-span-2', title: 'Sunday Buffet Spread' },
  { src: '/roast_beef_1769619943632.png', span: 'col-span-1 row-span-1', title: 'Slow-Cooked Roast Beef' },
  { src: '/collard_greens_1769619959932.png', span: 'col-span-1 row-span-1', title: 'Fresh Collard Greens' },
  { src: '/country_fried_steak_1769619977261.png', span: 'col-span-1 row-span-1', title: 'Country Fried Steak' },
  { src: '/restaurant_interior_1769619310180.png', span: 'col-span-1 row-span-1', title: 'Our Cozy Interior' },
];

const Gallery: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#2C7A7B]/10 px-4 py-2 rounded-full mb-6">
            <Sparkles size={16} className="text-[#2C7A7B]" />
            <span className="text-[#2C7A7B] font-bold uppercase tracking-wider text-sm">Gallery</span>
          </div>

          <h2 className="text-5xl md:text-6xl font-serif font-bold text-[#2D3748] mb-6 leading-tight">
            A Taste of<br />
            <span className="text-[#D4A574]">Southern Tradition</span>
          </h2>
          <p className="text-xl text-[#2D3748]/70 leading-relaxed">
            Every dish tells a story. Browse our gallery and see what makes The Old Cookstove special.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] gap-4 mb-16">
          {images.map((img, idx) => (
            <div
              key={idx}
              className={`${img.span} group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer`}
            >
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D3748]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Overlay Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="bg-white/20 backdrop-blur-sm p-3 rounded-full mb-3">
                  <Eye size={28} className="text-white" />
                </div>
                <h3 className="text-white font-serif font-bold text-xl text-center px-4">{img.title}</h3>
              </div>

              {/* Heart Icon */}
              <div className="absolute top-4 right-4 bg-white/90 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 hover:bg-[#D4A574] hover:text-white cursor-pointer">
                <Heart size={18} />
              </div>
            </div>
          ))}
        </div>

        {/* Social CTA */}
        <div className="text-center bg-gradient-to-br from-[#FFF9F0] to-[#FFE8D6] rounded-3xl p-12 shadow-xl">
          <div className="max-w-3xl mx-auto">
            <div className="inline-block bg-[#D4A574] p-4 rounded-2xl mb-6 shadow-lg">
              <Instagram size={36} className="text-white" />
            </div>
            <h3 className="text-4xl font-serif font-bold text-[#2D3748] mb-4">
              Share Your Experience
            </h3>
            <p className="text-[#2D3748]/70 text-lg mb-8 leading-relaxed">
              Tag us on Instagram <strong className="text-[#D4A574] font-bold">@TheOldCookstove</strong> and share your favorite dishes!
            </p>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#2C7A7B] text-white px-8 py-4 rounded-xl text-base font-bold uppercase tracking-wide hover:bg-[#234E52] transition-all hover:scale-105 shadow-lg"
            >
              <Instagram size={22} />
              Follow Us on Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
