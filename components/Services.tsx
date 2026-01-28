
import React from 'react';
import { Pill, Syringe, ClipboardCheck, Microscope, Thermometer, ShoppingBag, ArrowRight } from 'lucide-react';

const serviceList = [
  { name: 'Prescription Refills', desc: 'Quick and accurate prescription processing with zero-wait pickup options.', icon: Pill, color: 'bg-blue-100 text-blue-600' },
  { name: 'Immunizations', desc: 'Safe and efficient vaccinations including Flu, COVID-19, and Shingles.', icon: Syringe, color: 'bg-green-100 text-green-600' },
  { name: 'Medication Therapy', desc: 'Comprehensive reviews to ensure safety and prevent potential interactions.', icon: ClipboardCheck, color: 'bg-purple-100 text-purple-600' },
  { name: 'Custom Compounding', desc: 'Tailored medications including pediatric and geriatric formulations.', icon: Microscope, color: 'bg-amber-100 text-amber-600' },
  { name: 'Health Screenings', desc: 'Walk-in blood pressure, glucose, and cholesterol screenings daily.', icon: Thermometer, color: 'bg-red-100 text-red-600' },
  { name: 'OTC & Wellness', desc: 'A curated selection of high-quality vitamins and health essentials.', icon: ShoppingBag, color: 'bg-teal-100 text-teal-600' },
];

const Services: React.FC = () => {
  return (
    <section className="py-24 md:py-32 bg-neutral-50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-20 md:mb-24">
          <span className="text-blue-600 font-black uppercase tracking-[0.25em] text-[11px] mb-4 block">Our Specialties</span>
          <h2 className="text-5xl md:text-7xl font-black text-blue-950 mb-8 tracking-tighter">Comprehensive Care.</h2>
          <p className="text-neutral-500 max-w-3xl mx-auto font-medium text-lg md:text-xl leading-relaxed">
            Professional pharmaceutical services designed to improve your health outcomes and simplify your medical care.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {serviceList.map((service, index) => (
            <div key={index} className="group bg-white p-10 rounded-[3.5rem] shadow-sm hover:shadow-2xl transition-all duration-500 border border-neutral-100 hover:border-blue-100 flex flex-col items-start">
              <div className={`${service.color} p-6 rounded-[2rem] mb-10 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 shadow-inner`}>
                <service.icon size={36} />
              </div>
              <h3 className="text-2xl font-black text-blue-900 mb-4 uppercase tracking-tight">{service.name}</h3>
              <p className="text-neutral-500 text-base leading-relaxed font-medium mb-10">
                {service.desc}
              </p>
              <button className="mt-auto text-blue-600 font-black uppercase text-[11px] tracking-widest hover:text-blue-800 transition-colors flex items-center gap-3 group/btn">
                Details <ArrowRight size={16} className="transform transition-transform group-hover/btn:translate-x-1" />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-24 md:mt-32 p-1 bg-gradient-to-r from-blue-600 to-blue-400 rounded-[4rem] shadow-2xl overflow-hidden">
          <div className="bg-blue-900 p-12 md:p-20 rounded-[3.8rem] flex flex-col lg:flex-row items-center justify-between gap-12 text-center lg:text-left">
            <div className="max-w-2xl">
              <h3 className="text-4xl md:text-5xl font-black text-white mb-6 uppercase tracking-tight">Prescription transfer?</h3>
              <p className="text-blue-100 text-lg md:text-xl font-medium opacity-80 leading-relaxed">It's simple to switch to Family Pharmacy. One phone call and we handle all the paperwork for you.</p>
            </div>
            <a href="tel:2513413733" className="bg-white text-blue-900 px-12 py-6 rounded-[2rem] font-black uppercase tracking-widest text-sm hover:bg-blue-50 transition-all shadow-xl active:scale-95 whitespace-nowrap">
              Start Transfer Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
