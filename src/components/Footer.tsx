import React, { useState } from 'react';
import { Facebook, Instagram, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  const [logoError, setLogoError] = useState(false);
  return (
    <footer className="bg-primary-dark text-white pt-16 pb-8 border-t border-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-6">
            <a href="#home" className="flex items-center gap-2">
              {!logoError ? (
                <img 
                  src="/logo.png" 
                  alt="022 Auto Worx" 
                  className="h-12 w-auto object-contain"
                  onError={() => setLogoError(true)}
                  title="Upload your logo as logo.png in the public folder"
                />
              ) : (
                <div className="flex items-center gap-2">
                  <span className="text-gold font-bold text-3xl tracking-wider">022</span>
                  <span className="text-white font-semibold text-2xl tracking-wide">AUTO WORX</span>
                </div>
              )}
            </a>
            <p className="text-gray-400 leading-relaxed">
              Premium vehicle cleaning, steam washing, and detailing services in Langebaan. We bring the shine back to your ride.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold hover:text-primary-dark transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold hover:text-primary-dark transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-gray-400 hover:text-gold transition-colors">Home</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-gold transition-colors">About Us</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-gold transition-colors">Services</a></li>
              <li><a href="#packages" className="text-gray-400 hover:text-gold transition-colors">Premium Packages</a></li>
              <li><a href="#gallery" className="text-gray-400 hover:text-gold transition-colors">Gallery</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-gold transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Our Services</h4>
            <ul className="space-y-3">
              <li className="text-gray-400">Basic Wash</li>
              <li className="text-gray-400">Steam Wash</li>
              <li className="text-gray-400">Premium Valet</li>
              <li className="text-gray-400">Ceramic Coating</li>
              <li className="text-gray-400">Machine Polish</li>
              <li className="text-gray-400">Headlight Restoration</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-gold w-5 h-5 flex-shrink-0 mt-1" />
                <span className="text-gray-400">Industrie St, Langebaan, 7357, Western Cape</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-gold w-5 h-5 flex-shrink-0" />
                <span className="text-gray-400">+27 66 019 3839</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-gold w-5 h-5 flex-shrink-0" />
                <span className="text-gray-400">carwash7357@gmail.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} 022 Auto Worx. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
