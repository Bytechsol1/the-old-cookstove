
import React from 'react';
import { Star, Quote, UserCircle, ThumbsUp, Sparkles } from 'lucide-react';

const reviews = [
  {
    name: 'Sarah Millwood',
    date: '2 weeks ago',
    rating: 5,
    text: "The best buffet in Alabama, hands down. The fried chicken is perfection and the coconut cream pie is something I dream about. Always feel at home here.",
  },
  {
    name: 'David Thompson',
    date: '1 month ago',
    rating: 5,
    text: "Been coming here for 20 years and it never disappoints. The roast beef on Sundays is incredible. Staff treats you like family.",
  },
  {
    name: 'Emily Rodriguez',
    date: '3 weeks ago',
    rating: 5,
    text: "Authentic Southern cooking at its finest. The mac and cheese and collard greens taste just like my grandmother's. Worth the drive every time!",
  },
];

const Reviews: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-br from-[#FFF9F0] to-[#FFE8D6] relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#D4A574]/10 px-4 py-2 rounded-full mb-6">
            <Sparkles size={16} className="text-[#D4A574]" />
            <span className="text-[#D4A574] font-bold uppercase tracking-wider text-sm">Testimonials</span>
          </div>

          <h2 className="text-5xl md:text-6xl font-serif font-bold text-[#2D3748] mb-6 leading-tight">
            What Our Guests<br />
            <span className="text-[#D4A574]">Are Saying</span>
          </h2>
          <p className="text-xl text-[#2D3748]/70 leading-relaxed">
            Don't just take our word for it—hear from the folks who keep coming back for more.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {reviews.map((review, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 relative"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 -left-4 bg-[#D4A574] p-3 rounded-xl shadow-lg">
                <Quote size={24} className="text-white" fill="currentColor" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6 mt-2">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={20} className="text-[#D4A574]" fill="currentColor" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-[#2D3748]/80 leading-relaxed mb-6 italic text-lg">
                "{review.text}"
              </p>

              {/* Reviewer Info */}
              <div className="flex items-center gap-4 pt-4 border-t border-[#2D3748]/10">
                <div className="bg-[#2C7A7B] p-3 rounded-full">
                  <UserCircle size={28} className="text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-[#2D3748]">{review.name}</h4>
                  <p className="text-sm text-[#2D3748]/50">{review.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Card */}
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="p-10 text-center">
            <div className="inline-block bg-[#2C7A7B] p-4 rounded-2xl mb-6">
              <ThumbsUp size={36} className="text-white" />
            </div>
            <h3 className="text-4xl font-serif font-bold text-[#2D3748] mb-4">
              Love The Old Cookstove?
            </h3>
            <p className="text-[#2D3748]/70 text-lg mb-8 leading-relaxed">
              We'd love to hear from you! Leave us a review on Google or Facebook.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://www.google.com/search?q=the+old+cookstove+danville+al"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-[#D4A574] text-white px-8 py-4 rounded-xl text-base font-bold uppercase tracking-wide hover:bg-[#B8935F] transition-all hover:scale-105 shadow-lg"
              >
                <Star size={20} />
                Review on Google
              </a>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-[#2C7A7B] text-white px-8 py-4 rounded-xl text-base font-bold uppercase tracking-wide hover:bg-[#234E52] transition-all hover:scale-105 shadow-lg"
              >
                <ThumbsUp size={20} />
                Review on Facebook
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
