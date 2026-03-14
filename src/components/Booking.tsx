import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, User, Phone, Mail, Car, Wrench } from 'lucide-react';

export default function Booking() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    vehicleType: '',
    make: '',
    model: '',
    service: '',
    date: '',
    time: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send data to a server
    alert(`Booking request sent successfully!\n\nA confirmation email has been sent to ${formData.email} and an SMS to ${formData.phone}. We will contact you shortly to finalize your appointment.`);
    setFormData({
      name: '',
      phone: '',
      email: '',
      vehicleType: '',
      make: '',
      model: '',
      service: '',
      date: '',
      time: '',
    });
  };

  return (
    <section id="booking" className="py-24 bg-bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-primary-dark font-bold text-sm tracking-widest uppercase mb-3">Schedule an Appointment</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-text-dark mb-6 leading-tight">
              Book Your Service
            </h3>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Ready to give your vehicle the care it deserves? Fill out the form below to request an appointment. We'll get back to you to confirm the details.
            </p>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h4 className="text-xl font-bold text-primary-dark mb-4 flex items-center gap-2">
                <Clock className="text-gold" /> Opening Hours
              </h4>
              <ul className="space-y-3 text-gray-600">
                <li className="flex justify-between border-b border-gray-100 pb-2">
                  <span className="font-semibold">Monday – Saturday</span>
                  <span>08:00 – 16:30</span>
                </li>
                <li className="flex justify-between pt-2">
                  <span className="font-semibold">Sunday</span>
                  <span>09:00 – 14:00 <span className="text-sm italic text-gray-400 block sm:inline">(Weather permitting)</span></span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <User size={16} className="text-primary" /> Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <Phone size={16} className="text-primary" /> Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                    placeholder="082 123 4567"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <Mail size={16} className="text-primary" /> Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <Car size={16} className="text-primary" /> Vehicle Type
                  </label>
                  <select
                    name="vehicleType"
                    required
                    value={formData.vehicleType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-white"
                  >
                    <option value="">Select Type</option>
                    <option value="Car">Car</option>
                    <option value="Small Bakkie">Small Bakkie</option>
                    <option value="SUV">SUV / Double Cab</option>
                    <option value="Mini Bus">Mini Bus</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <Car size={16} className="text-primary" /> Make
                  </label>
                  <input
                    type="text"
                    name="make"
                    required
                    value={formData.make}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                    placeholder="e.g. Toyota"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <Car size={16} className="text-primary" /> Model
                  </label>
                  <input
                    type="text"
                    name="model"
                    required
                    value={formData.model}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                    placeholder="e.g. Hilux"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <Wrench size={16} className="text-primary" /> Service
                </label>
                <select
                  name="service"
                  required
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-white"
                >
                  <option value="">Select Service</option>
                  <option value="Basic Wash">Basic Wash</option>
                  <option value="Steam Wash">Steam Wash</option>
                  <option value="Mini Valet">Premium Mini Valet</option>
                  <option value="Wash & Glow">Premium Wash & Glow</option>
                  <option value="Detailing">Detailing / Other</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <Calendar size={16} className="text-primary" /> Preferred Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <Clock size={16} className="text-primary" /> Preferred Time
                  </label>
                  <input
                    type="time"
                    name="time"
                    required
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                  />
                </div>
              </div>

              <button type="submit" className="btn-primary w-full py-4 text-lg font-bold mt-4">
                Request Appointment
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
