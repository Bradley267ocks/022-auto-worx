import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Tag, MessageCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=2070&auto=format&fit=crop"
          alt="Car Detailing Background"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/90 via-primary-dark/70 to-transparent"></div>
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold font-bold tracking-widest uppercase text-sm mb-4 block">
              Welcome to 022 Auto Worx
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
              Premium Car Wash & <br className="hidden md:block" />
              <span className="text-gold">Detailing Services</span>
              <br className="hidden md:block" />
              in Langebaan
            </h1>
            <p className="text-xl text-gray-200 mb-10 max-w-2xl font-light leading-relaxed">
              Professional vehicle cleaning, steam washing, and detailing with eco-friendly products. We bring the shine back to your ride.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#booking" className="btn-gold flex items-center gap-2 text-lg">
                <Calendar size={20} />
                Book a Service
              </a>
              <a href="#packages" className="btn-outline text-white border-white hover:bg-white hover:text-primary-dark flex items-center gap-2 text-lg">
                <Tag size={20} />
                View Pricing
              </a>
              <a href="#contact" className="btn-primary flex items-center gap-2 text-lg bg-primary/80 backdrop-blur-sm border border-primary/50">
                <MessageCircle size={20} />
                Chat With Us
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <a href="#about" className="text-white/70 hover:text-gold transition-colors flex flex-col items-center">
          <span className="text-xs uppercase tracking-widest mb-2 font-semibold">Scroll Down</span>
          <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-current rounded-full"></div>
          </div>
        </a>
      </motion.div>
    </section>
  );
}
