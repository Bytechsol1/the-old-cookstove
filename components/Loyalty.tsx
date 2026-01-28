
import React from 'react';
import { Package, Utensils, Users, ChevronRight } from 'lucide-react';

const BulkOrders: React.FC = () => {
  return (
    <section id="bulk" className="py-24 md:py-32 bg-red-900 text-white overflow-hidden relative">
      <div className="container mx-auto px-8">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="lg:w-1/2">
            <span className="text-amber-500 font-black uppercase tracking-[0.4em] text-xs mb-6 block">Take It Home</span>
            <h2 className="text-5xl md:text-8xl font-black mb-12 leading-[0.9] tracking-tighter uppercase">BBQ By The <br /><span className="text-amber-500 italic">Gallon.</span></h2>
            
            <div className="space-y-12">
              <div className="flex gap-8">
                <div className="bg-red-800 p-5 rounded-2xl text-amber-500 h-fit border border-red-700 shadow-xl">
                  <Package size={36} />
                </div>
                <div>
                  <h4 className="text-2xl font-black mb-3 uppercase tracking-tight">Family Packs</h4>
                  <p className="text-red-100/70 text-base leading-relaxed font-medium">Feed the whole family with our custom packs. Includes your choice of pit-smoked meat, two large sides, and fresh buns.</p>
                </div>
              </div>
              <div className="flex gap-8">
                <div className="bg-red-800 p-5 rounded-2xl text-amber-500 h-fit border border-red-700 shadow-xl">
                  <Utensils size={36} />
                </div>
                <div>
                  <h4 className="text-2xl font-black mb-3 uppercase tracking-tight">Sides & Sauces</h4>
                  <p className="text-red-100/70 text-base leading-relaxed font-medium">Buy our secret BBQ sauce by the bottle or our famous slaw, potato salad, and beans by the quart or gallon.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 w-full max-w-2xl">
            <div className="bg-white text-neutral-900 p-12 md:p-20 rounded-[4rem] shadow-2xl relative">
              <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 rounded-full -mr-24 -mt-24" />
              <div className="flex justify-between items-center mb-12">
                <h3 className="text-3xl font-black uppercase tracking-tight">Bulk Order List</h3>
                <div className="bg-red-50 p-4 rounded-2xl text-red-800">
                  <Package size={32} />
                </div>
              </div>

              <div className="space-y-8">
                {[
                  { item: 'Sliced Pork (Per lb)', price: '$18.95' },
                  { item: 'Whole Hickory Smoked Chicken', price: '$14.95' },
                  { item: 'Beef Brisket (Per lb)', price: '$22.95' },
                  { item: 'Sides (Quart)', price: '$11.50' },
                  { item: 'Secret BBQ Sauce (Pint)', price: '$7.25' }
                ].map((bulk, idx) => (
                  <div key={idx} className="flex justify-between items-center pb-5 border-b border-neutral-100 group">
                    <span className="font-bold text-neutral-600 group-hover:text-red-800 transition-colors uppercase tracking-wide">{bulk.item}</span>
                    <span className="font-black text-red-900">{bulk.price}</span>
                  </div>
                ))}
              </div>
              
              <a href="tel:2056479988" className="mt-12 w-full bg-red-800 text-white font-black py-6 rounded-2xl text-sm uppercase tracking-[0.3em] shadow-2xl hover:bg-red-900 transition-all text-center flex items-center justify-center gap-4 active:scale-95">
                Order For Pickup <ChevronRight size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BulkOrders;
