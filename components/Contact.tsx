
import React, { useState } from 'react';
import { Phone, MapPin, Clock, Navigation, Mail, MessageCircle, Sparkles } from 'lucide-react';
import Portal from './Portal';

const Contact: React.FC = () => {
  const [isDirectionsModalOpen, setIsDirectionsModalOpen] = useState(false);

  return (
    <>
      <section className="py-24 md:py-32 bg-white overflow-hidden">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-20 items-stretch">

            {/* Left Column - Info */}
            <div className="lg:w-1/2 flex flex-col">
              <div className="inline-flex items-center gap-2 bg-[#2C7A7B]/10 px-4 py-2 rounded-full mb-6 w-fit">
                <Sparkles size={16} className="text-[#2C7A7B]" />
                <span className="text-[#2C7A7B] font-bold uppercase tracking-wider text-sm">Visit Us</span>
              </div>

              <h2 className="text-5xl md:text-6xl font-serif font-bold text-[#2D3748] mb-8 leading-tight">
                Come Hungry,<br />
                <span className="text-[#D4A574]">Leave Happy</span>
              </h2>

              <p className="text-xl text-[#2D3748]/70 leading-relaxed mb-12">
                We're located in the heart of Danville, Alabama. Stop by and experience authentic Southern hospitality.
              </p>

              {/* Contact Cards */}
              <div className="space-y-5 mb-12">
                {/* Address */}
                <div className="bg-[#FFF8F0] p-6 rounded-xl hover:shadow-lg transition-all duration-300 border border-[#D4A574]/20">
                  <div className="flex items-start gap-4">
                    <div className="bg-[#D4A574] p-3 rounded-lg text-white">
                      <MapPin size={24} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-[#2D3748] mb-2">Address</h4>
                      <p className="text-[#2D3748]/70 leading-relaxed">
                        123 Main Street<br />
                        Danville, AL 35619
                      </p>
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <a
                  href="tel:2567734567"
                  className="bg-[#FFF8F0] p-6 rounded-xl hover:shadow-lg transition-all duration-300 border border-[#D4A574]/20 block"
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-[#2C7A7B] p-3 rounded-lg text-white">
                      <Phone size={24} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-[#2D3748] mb-2">Phone</h4>
                      <p className="text-[#D4A574] text-2xl font-serif font-bold">
                        (256) 773-4567
                      </p>
                    </div>
                  </div>
                </a>

                {/* Hours */}
                <div className="bg-[#FFF8F0] p-6 rounded-xl hover:shadow-lg transition-all duration-300 border border-[#D4A574]/20">
                  <div className="flex items-start gap-4">
                    <div className="bg-[#D4A574] p-3 rounded-lg text-white">
                      <Clock size={24} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-[#2D3748] mb-3">Hours</h4>
                      <div className="space-y-2 text-[#2D3748]/70">
                        <div className="flex justify-between">
                          <span>Monday - Saturday</span>
                          <span className="font-bold text-[#2D3748]">10:30 AM - 8:00 PM</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Sunday</span>
                          <span className="font-bold text-[#2D3748]">10:30 AM - 3:00 PM</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid sm:grid-cols-2 gap-4 mt-auto">
                <button
                  onClick={() => setIsDirectionsModalOpen(true)}
                  className="flex items-center justify-center gap-2 bg-[#D4A574] text-white px-6 py-4 rounded-xl text-sm font-bold uppercase tracking-wide hover:bg-[#B8935F] transition-all hover:scale-105 shadow-lg"
                >
                  <Navigation size={20} />
                  Get Directions
                </button>
                <a
                  href="mailto:info@oldcookstove.com"
                  className="flex items-center justify-center gap-2 bg-[#2C7A7B] text-white px-6 py-4 rounded-xl text-sm font-bold uppercase tracking-wide hover:bg-[#234E52] transition-all hover:scale-105 shadow-lg"
                >
                  <Mail size={20} />
                  Email Us
                </a>
              </div>
            </div>

            {/* Right Column - Map */}
            <div className="lg:w-1/2 flex flex-col">
              <div className="rounded-2xl overflow-hidden shadow-2xl h-full min-h-[600px] border-4 border-[#FFF8F0]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3307.8!2d-87.0!3d34.4!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDI0JzAwLjAiTiA4N8KwMDAnMDAuMCJX!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '600px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="The Old Cookstove Location"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Directions Modal */}
      <Portal
        isOpen={isDirectionsModalOpen}
        onClose={() => setIsDirectionsModalOpen(false)}
        title="Get Directions"
      >
        <div className="space-y-6">
          <div className="text-center">
            <p className="text-2xl font-script text-[#D4A574] mb-2">
              We can't wait to see you!
            </p>
            <p className="text-[#2D3748]/70">
              123 Main Street, Danville, AL 35619
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Danville+AL"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#FFF8F0] p-8 rounded-xl hover:shadow-lg transition-all duration-300 border border-[#D4A574]/20 text-center group"
            >
              <div className="bg-[#D4A574] p-4 rounded-xl inline-block mb-4 group-hover:scale-110 transition-transform">
                <Navigation size={28} className="text-white" />
              </div>
              <div>
                <span className="block text-[#2D3748]/60 font-bold uppercase tracking-wide text-xs mb-1">Open in</span>
                <span className="text-2xl font-serif font-bold text-[#2D3748]">Google Maps</span>
              </div>
            </a>

            <a
              href="https://maps.apple.com/?daddr=Danville,AL"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#FFF8F0] p-8 rounded-xl hover:shadow-lg transition-all duration-300 border border-[#2C7A7B]/20 text-center group"
            >
              <div className="bg-[#2C7A7B] p-4 rounded-xl inline-block mb-4 group-hover:scale-110 transition-transform">
                <MapPin size={28} className="text-white" />
              </div>
              <div>
                <span className="block text-[#2D3748]/60 font-bold uppercase tracking-wide text-xs mb-1">Open in</span>
                <span className="text-2xl font-serif font-bold text-[#2D3748]">Apple Maps</span>
              </div>
            </a>
          </div>
        </div>
      </Portal>
    </>
  );
};

export default Contact;
