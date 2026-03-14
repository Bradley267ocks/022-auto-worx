import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function Reviews() {
  const reviews = [
    {
      id: 1,
      name: 'Johan van der Merwe',
      text: 'Absolutely incredible service. My bakkie looks brand new after the Premium Wash & Glow. The attention to detail is unmatched in Langebaan.',
      rating: 5,
    },
    {
      id: 2,
      name: 'Sarah Jenkins',
      text: 'I booked a full valet for my SUV before selling it. The team at 022 Auto Worx did such a good job I almost decided to keep it! Highly recommend.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Michael Botha',
      text: 'Fast, professional, and friendly. The steam wash is a game changer for the interior. Will definitely be a regular customer.',
      rating: 5,
    },
    {
      id: 4,
      name: 'Lize-Marie Venter',
      text: 'The ceramic coating made my car look better than the day I bought it. The staff is very knowledgeable and treats your car like their own.',
      rating: 5,
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 for right, -1 for left

  useEffect(() => {
    const timer = setInterval(() => {
      nextReview();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const nextReview = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const goToReview = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, type: "spring", stiffness: 300, damping: 30 }
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.3 }
    })
  };

  return (
    <section className="py-24 bg-primary-dark text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 bg-gold rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-gold font-bold text-sm tracking-widest uppercase mb-3">Testimonials</h2>
        <h3 className="text-4xl md:text-5xl font-extrabold mb-16">What Our Customers Say</h3>

        <div className="relative min-h-[300px] flex flex-col items-center justify-center">
          <div className="w-full relative flex justify-center items-center overflow-hidden h-full min-h-[250px]">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                className="absolute w-full px-4 md:px-16"
              >
                <Quote className="w-12 h-12 text-gold/30 mx-auto mb-6" />
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(reviews[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-gold fill-gold" />
                  ))}
                </div>
                <p className="text-xl md:text-2xl font-light italic leading-relaxed mb-8 max-w-3xl mx-auto">
                  "{reviews[currentIndex].text}"
                </p>
                <h4 className="text-lg font-bold text-gold uppercase tracking-wider">
                  {reviews[currentIndex].name}
                </h4>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prevReview}
              className="p-2 rounded-full border border-white/20 hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-gold"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            {/* Pagination Dots */}
            <div className="flex gap-3">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => goToReview(idx)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    idx === currentIndex 
                      ? 'bg-gold scale-125' 
                      : 'bg-white/30 hover:bg-white/60'
                  }`}
                  aria-label={`Go to review ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextReview}
              className="p-2 rounded-full border border-white/20 hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-gold"
              aria-label="Next review"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
