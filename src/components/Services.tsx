import React from 'react';
import { motion } from 'motion/react';
import { Droplets, Wind, Sparkles, Wrench } from 'lucide-react';

export default function Services() {
  const basicWash = [
    { title: 'Cars', desc: 'Wash, Dry, Vacuum & Tyre Trim', price: 'R140' },
    { title: 'Small Bakkies', desc: 'Wash, Dry, Vacuum & Tyre Trim', price: 'R150' },
    { title: 'Double Cab Bakkies / SUVs', desc: 'Wash, Dry, Vacuum & Tyre Trim', price: 'R170' },
  ];

  const outsideOnly = [
    { title: 'Cars', price: 'R80' },
    { title: 'Small Bakkies', price: 'R90' },
    { title: 'SUV / Double Cab', price: 'R100' },
  ];

  const insideOnly = [
    { title: 'Cars', price: 'R60' },
    { title: 'Small Bakkies', price: 'R70' },
    { title: 'SUV / Double Cab', price: 'R80' },
  ];

  const steamWashOutside = [
    { title: 'Cars', price: 'R100' },
    { title: 'Small Bakkies', price: 'R120' },
    { title: 'SUV / Double Cab', price: 'R140' },
    { title: 'Mini Bus', price: 'R150' },
  ];

  const steamWashInsideOutside = [
    { title: 'Cars', price: 'R200' },
    { title: 'Small Bakkies', price: 'R220' },
    { title: 'SUV / Double Cab', price: 'R250' },
    { title: 'Mini Bus', price: 'R260' },
  ];

  const detailing = [
    { title: 'Interior Detailing / Full Valet', price: 'From R800' },
    { title: 'Claybar Treatment', price: 'R300' },
    { title: 'Scratch Removal', price: 'R250' },
    { title: 'Machine Buff & Polish', price: 'R500' },
    { title: 'Engine Bay Detail', price: 'R200' },
    { title: 'Headlight Restoration', price: 'R350' },
    { title: 'Ceramic Coating (6 months)', price: 'R400' },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary font-bold text-sm tracking-widest uppercase mb-3">Our Services</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-text-dark mb-6">Professional Detailing</h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From a quick wash to a full premium valet, we offer a range of services to keep your vehicle looking its best.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Basic Wash */}
          <motion.div
            className="bg-bg-light rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            whileHover={{ y: -5 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-primary/10 p-3 rounded-xl">
                <Droplets className="text-primary w-8 h-8" />
              </div>
              <h4 className="text-2xl font-bold text-primary-dark">Basic Wash</h4>
            </div>
            <ul className="space-y-4">
              {basicWash.map((item, i) => (
                <li key={i} className="flex justify-between items-start border-b border-gray-200 pb-3 last:border-0">
                  <div>
                    <span className="font-semibold text-gray-800 block">{item.title}</span>
                    <span className="text-sm text-gray-500">{item.desc}</span>
                  </div>
                  <span className="font-bold text-gold">{item.price}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Outside/Inside Only */}
          <motion.div
            className="bg-bg-light rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            whileHover={{ y: -5 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-primary/10 p-3 rounded-xl">
                <Wind className="text-primary w-8 h-8" />
              </div>
              <h4 className="text-2xl font-bold text-primary-dark">Quick Wash</h4>
            </div>
            
            <h5 className="font-bold text-gray-700 mb-3">Outside Only (Wash & Dry)</h5>
            <ul className="space-y-3 mb-6">
              {outsideOnly.map((item, i) => (
                <li key={i} className="flex justify-between items-center">
                  <span className="text-gray-600">{item.title}</span>
                  <span className="font-bold text-gold">{item.price}</span>
                </li>
              ))}
            </ul>

            <h5 className="font-bold text-gray-700 mb-3">Inside Only (Vacuum & Dash)</h5>
            <ul className="space-y-3">
              {insideOnly.map((item, i) => (
                <li key={i} className="flex justify-between items-center">
                  <span className="text-gray-600">{item.title}</span>
                  <span className="font-bold text-gold">{item.price}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Steam Wash */}
          <motion.div
            className="bg-bg-light rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            whileHover={{ y: -5 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-primary/10 p-3 rounded-xl">
                <Sparkles className="text-primary w-8 h-8" />
              </div>
              <h4 className="text-2xl font-bold text-primary-dark">Steam Wash</h4>
            </div>
            
            <h5 className="font-bold text-gray-700 mb-3">Outside Only</h5>
            <ul className="space-y-3 mb-6">
              {steamWashOutside.map((item, i) => (
                <li key={i} className="flex justify-between items-center">
                  <span className="text-gray-600">{item.title}</span>
                  <span className="font-bold text-gold">{item.price}</span>
                </li>
              ))}
            </ul>

            <h5 className="font-bold text-gray-700 mb-3">Inside & Outside</h5>
            <ul className="space-y-3">
              {steamWashInsideOutside.map((item, i) => (
                <li key={i} className="flex justify-between items-center">
                  <span className="text-gray-600">{item.title}</span>
                  <span className="font-bold text-gold">{item.price}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Detailing Services */}
          <motion.div
            className="bg-primary-dark rounded-2xl p-8 shadow-lg md:col-span-2 lg:col-span-3 text-white"
            whileHover={{ y: -5 }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-gold/20 p-3 rounded-xl">
                <Wrench className="text-gold w-8 h-8" />
              </div>
              <h4 className="text-3xl font-bold text-gold">Specialized Detailing</h4>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {detailing.map((item, i) => (
                <div key={i} className="flex justify-between items-center border-b border-white/10 pb-3">
                  <span className="text-gray-300 font-medium">{item.title}</span>
                  <span className="font-bold text-gold">{item.price}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
