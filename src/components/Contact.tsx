import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary font-bold text-sm tracking-widest uppercase mb-3">Get In Touch</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-text-dark mb-6">Contact Information</h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Have a question or need a custom quote? Reach out to us directly or visit our location in Langebaan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Details */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-start gap-6 bg-bg-light p-6 rounded-xl border border-gray-100 hover:shadow-md transition-shadow">
              <div className="bg-primary/10 p-4 rounded-full flex-shrink-0">
                <Phone className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-primary-dark mb-2">Call Us</h4>
                <p className="text-gray-600 mb-1">
                  <a href="tel:+27660193839" className="hover:text-primary transition-colors">+27 66 019 3839</a>
                </p>
                <p className="text-gray-600">
                  <a href="tel:+27783082536" className="hover:text-primary transition-colors">+27 78 308 2536</a>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6 bg-bg-light p-6 rounded-xl border border-gray-100 hover:shadow-md transition-shadow">
              <div className="bg-primary/10 p-4 rounded-full flex-shrink-0">
                <Mail className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-primary-dark mb-2">Email Us</h4>
                <p className="text-gray-600">
                  <a href="mailto:carwash7357@gmail.com" className="hover:text-primary transition-colors">carwash7357@gmail.com</a>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6 bg-bg-light p-6 rounded-xl border border-gray-100 hover:shadow-md transition-shadow">
              <div className="bg-primary/10 p-4 rounded-full flex-shrink-0">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-primary-dark mb-2">Visit Us</h4>
                <p className="text-gray-600 leading-relaxed">
                  Industrie Street<br />
                  Langebaan, 7357<br />
                  Western Cape, South Africa
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-6 bg-bg-light p-6 rounded-xl border border-gray-100 hover:shadow-md transition-shadow">
              <div className="bg-primary/10 p-4 rounded-full flex-shrink-0">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-primary-dark mb-2">Business Hours</h4>
                <ul className="space-y-1 text-gray-600">
                  <li className="flex justify-between w-48">
                    <span>Mon - Sat:</span>
                    <span className="font-semibold">08:00 - 16:30</span>
                  </li>
                  <li className="flex justify-between w-48">
                    <span>Sunday:</span>
                    <span className="font-semibold">09:00 - 14:00</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            className="h-full min-h-[400px] rounded-2xl overflow-hidden shadow-lg border border-gray-200"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3330.144866632731!2d18.04419961520146!3d-33.08415898088022!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1dcc51b1b1b1b1b1%3A0x1b1b1b1b1b1b1b1b!2sIndustrie%20St%2C%20Langebaan%2C%207357%2C%20South%20Africa!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              title="022 Auto Worx Location"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
