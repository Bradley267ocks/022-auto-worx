import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle, Shield, Leaf, Users, Star, Zap } from 'lucide-react';

export default function About() {
  const values = [
    { icon: <Star className="text-gold w-6 h-6" />, title: 'Excellence' },
    { icon: <Shield className="text-gold w-6 h-6" />, title: 'Integrity' },
    { icon: <Zap className="text-gold w-6 h-6" />, title: 'Innovation' },
    { icon: <Users className="text-gold w-6 h-6" />, title: 'Customer Focus' },
    { icon: <Leaf className="text-gold w-6 h-6" />, title: 'Sustainability' },
    { icon: <CheckCircle className="text-gold w-6 h-6" />, title: 'Teamwork' },
  ];

  return (
    <section id="about" className="py-24 bg-bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-primary-dark font-bold text-sm tracking-widest uppercase mb-3">About Us</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-text-dark mb-6 leading-tight">
              Premium Vehicle Cleaning & Detailing
            </h3>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              022 Auto Worx delivers premium vehicle cleaning and detailing services with strong attention to detail using quality equipment and eco-friendly products.
            </p>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
              <h4 className="text-xl font-bold text-primary-dark mb-3">Our Mission</h4>
              <p className="text-gray-600 italic">
                "To deliver premium vehicle cleaning and detailing services with exceptional quality and attention to detail."
              </p>
            </div>

            <div>
              <h4 className="text-xl font-bold text-text-dark mb-6">Our Core Values</h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                {values.map((value, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="bg-primary/10 p-2 rounded-lg">
                      {value.icon}
                    </div>
                    <span className="font-semibold text-gray-800">{value.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Image Grid */}
          <motion.div
            className="grid grid-cols-2 gap-4"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://images.unsplash.com/photo-1552930294-6b595f4c2974?q=80&w=1000&auto=format&fit=crop"
              alt="Car Detailing"
              className="rounded-2xl w-full h-64 object-cover shadow-lg"
              referrerPolicy="no-referrer"
            />
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1000&auto=format&fit=crop"
              alt="Polishing Car"
              className="rounded-2xl w-full h-64 object-cover shadow-lg mt-8"
              referrerPolicy="no-referrer"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
