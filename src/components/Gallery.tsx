import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';

const BeforeAfterSlider = ({ beforeImage, afterImage, title }: { beforeImage: string, afterImage: string, title: string }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full aspect-[4/3] rounded-xl overflow-hidden group select-none cursor-ew-resize shadow-lg"
      onMouseDown={() => setIsDragging(true)}
      onMouseUp={() => setIsDragging(false)}
      onMouseLeave={() => setIsDragging(false)}
      onMouseMove={handleMouseMove}
      onTouchStart={() => setIsDragging(true)}
      onTouchEnd={() => setIsDragging(false)}
      onTouchMove={handleTouchMove}
    >
      {/* After Image (Bottom Layer) */}
      <img src={afterImage} alt={`${title} After`} className="absolute inset-0 w-full h-full object-cover pointer-events-none" referrerPolicy="no-referrer" />
      
      {/* Before Image (Top Layer, Clipped) */}
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
        style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
      >
        <img src={beforeImage} alt={`${title} Before`} className="absolute inset-0 w-full h-full object-cover max-w-none" style={{ width: '100%' }} referrerPolicy="no-referrer" />
      </div>

      {/* Slider Handle */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white pointer-events-none"
        style={{ left: `calc(${sliderPosition}% - 2px)` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-[0_0_10px_rgba(0,0,0,0.5)] flex items-center justify-center">
          <div className="flex gap-1">
            <div className="w-1 h-4 bg-gray-400 rounded-full"></div>
            <div className="w-1 h-4 bg-gray-400 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Labels */}
      <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase backdrop-blur-sm pointer-events-none">Before</div>
      <div className="absolute top-4 right-4 bg-primary/90 text-white px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase backdrop-blur-sm pointer-events-none">After</div>
      
      {/* Title Overlay */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 pointer-events-none">
        <h4 className="text-white font-bold text-lg">{title}</h4>
      </div>
    </div>
  );
};

export default function Gallery() {
  const pairs = [
    {
      title: 'Exterior Paint Correction',
      before: 'https://images.unsplash.com/photo-1533558701576-23c65e0272fb?q=80&w=800&auto=format&fit=crop', // Muddy/dirty car
      after: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=800&auto=format&fit=crop', // Clean shiny car
    },
    {
      title: 'Interior Deep Clean',
      before: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?q=80&w=800&auto=format&fit=crop', // Dirty interior
      after: 'https://images.unsplash.com/photo-1600705722908-bab1e61c0b4d?q=80&w=800&auto=format&fit=crop', // Clean interior
    },
    {
      title: 'Wheel & Tire Detailing',
      before: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333?q=80&w=800&auto=format&fit=crop', // Dirty wheel
      after: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=800&auto=format&fit=crop', // Clean wheel
    },
    {
      title: 'Engine Bay Restoration',
      before: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=800&auto=format&fit=crop', // Dirty engine
      after: 'https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?q=80&w=800&auto=format&fit=crop', // Clean engine
    }
  ];

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary font-bold text-sm tracking-widest uppercase mb-3">Our Work</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-text-dark mb-6">Interactive Gallery</h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Drag the slider left and right to see the transformative results of our premium detailing services.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {pairs.map((pair, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <BeforeAfterSlider 
                beforeImage={pair.before} 
                afterImage={pair.after} 
                title={pair.title} 
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
