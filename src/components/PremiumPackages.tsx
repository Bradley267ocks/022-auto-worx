import React from 'react';
import { motion } from 'motion/react';
import { Check, Crown } from 'lucide-react';

export default function PremiumPackages() {
  const miniValet = [
    'Interior & Exterior Steam Wash',
    'Carpet Steam Cleaning',
    'Upholstery / Leather Care',
    'Dash Trim',
    'Tyre Trim',
    'Meguiar’s Spray Wax',
  ];

  const washAndGlow = [
    'Interior & Exterior Steam Wash',
    'Carpet Steam Cleaning',
    'Upholstery / Leather Care',
    'Dash Trim',
    'Tyre Trim',
    'Claybar Treatment',
    'Machine Polish',
    'Engine Bay Steam Clean',
    'Wheel Decontamination',
    'Bonus: 6 Month Hybrid Ceramic Coating',
    'Bonus: Headlight Polish',
  ];

  return (
    <section id="packages" className="py-24 bg-bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary font-bold text-sm tracking-widest uppercase mb-3">Exclusive Offers</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-text-dark mb-6">Premium Packages</h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our premium packages bundle our best services to give your vehicle the ultimate showroom finish.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* Mini Valet */}
          <motion.div
            className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 relative overflow-hidden flex flex-col"
            whileHover={{ y: -5 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-8">
              <h4 className="text-2xl font-bold text-primary-dark mb-2">Premium Mini Valet</h4>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-text-dark">R450</span>
              </div>
            </div>
            
            <ul className="space-y-4 mb-8 flex-grow">
              {miniValet.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className="text-primary w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">{item}</span>
                </li>
              ))}
            </ul>
            
            <a href="#booking" className="btn-outline w-full text-center">
              Book Mini Valet
            </a>
          </motion.div>

          {/* Wash & Glow */}
          <motion.div
            className="bg-primary-dark rounded-2xl p-8 shadow-xl relative overflow-hidden flex flex-col border border-primary"
            whileHover={{ y: -5 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="absolute top-0 right-0 bg-gold text-primary-dark font-bold text-xs uppercase tracking-widest py-1 px-4 rounded-bl-lg flex items-center gap-1">
              <Crown size={14} /> Most Popular
            </div>
            
            <div className="mb-8">
              <h4 className="text-2xl font-bold text-white mb-2">Premium Wash & Glow</h4>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-gold">R1500</span>
              </div>
            </div>
            
            <ul className="space-y-4 mb-8 flex-grow">
              {washAndGlow.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className="text-gold w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span className={item.includes('Bonus') ? 'text-gold font-semibold' : 'text-gray-300'}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
            
            <a href="#booking" className="btn-gold w-full text-center">
              Book Wash & Glow
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
