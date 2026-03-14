import React, { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';

interface NavbarProps {
  isScrolled: boolean;
}

export default function Navbar({ isScrolled }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Packages', href: '#packages' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-primary-dark shadow-lg py-2' : 'bg-primary/90 backdrop-blur-sm py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <a href="#home" className="flex items-center gap-2">
              {!logoError ? (
                <img 
                  src="/logo.png" 
                  alt="022 Auto Worx" 
                  className="h-10 w-auto object-contain"
                  onError={() => setLogoError(true)}
                  title="Upload your logo as logo.png in the public folder"
                />
              ) : (
                <div className="flex items-center gap-2">
                  <span className="text-gold font-bold text-2xl tracking-wider">022</span>
                  <span className="text-white font-semibold text-xl tracking-wide">AUTO WORX</span>
                </div>
              )}
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-200 hover:text-gold transition-colors font-medium text-sm uppercase tracking-wider"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#booking"
              className="bg-gold text-primary-dark px-5 py-2 rounded-md font-bold hover:bg-gold-light transition-colors"
            >
              BOOK NOW
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-gold focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-primary-dark border-t border-primary">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 text-base font-medium text-white hover:text-gold hover:bg-primary rounded-md"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#booking"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 mt-4 text-base font-bold text-primary-dark bg-gold rounded-md text-center"
            >
              BOOK NOW
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
