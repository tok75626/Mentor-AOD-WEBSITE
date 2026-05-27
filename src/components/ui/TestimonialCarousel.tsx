import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, CheckCircle2, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Jenkins',
    role: 'CEO, TechFlow Innovations',
    image: 'https://i.pravatar.cc/150?u=sarah',
    content: 'Mentor AOD completely transformed our digital infrastructure. Their AI automation solutions saved us hundreds of hours in operational overhead. Truly a world-class team.',
    rating: 5,
    verified: true,
  },
  {
    id: 2,
    name: 'Marcus Berg',
    role: 'Director of Operations, Nexus Group',
    image: 'https://i.pravatar.cc/150?u=marcus',
    content: 'The SEO growth we experienced after partnering with Mentor AOD is unprecedented. They operate at a level of technical excellence that is rare in the DACH region.',
    rating: 5,
    verified: true,
  },
  {
    id: 3,
    name: 'Elena Rostova',
    role: 'CMO, Elevate SaaS',
    image: 'https://i.pravatar.cc/150?u=elena',
    content: 'From the UI/UX redesign to the backend architecture, the execution was flawless. They built us a platform that feels like it belongs in the year 2030.',
    rating: 5,
    verified: true,
  }
];

export const TestimonialCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute right-0 top-1/2 w-[600px] h-[600px] bg-neon-purple/10 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            Client <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-magenta">Success Stories</span>
          </motion.h2>
          <p className="text-xl text-gray-400">See what enterprise leaders are saying about us.</p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="flex justify-between items-center absolute top-1/2 -translate-y-1/2 w-full z-20 px-4 sm:px-0">
            <button onClick={prev} className="p-3 rounded-full glass-card hover:bg-white/10 transition-colors sm:-ml-16">
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <button onClick={next} className="p-3 rounded-full glass-card hover:bg-white/10 transition-colors sm:-mr-16">
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
          </div>

          <div className="relative h-[400px] sm:h-[300px] flex justify-center items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -50, scale: 0.9 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="absolute w-full max-w-3xl glass-panel rounded-3xl p-8 sm:p-12 neon-border"
              >
                <Quote className="w-12 h-12 text-neon-cyan/30 absolute top-8 left-8" />
                
                <div className="relative z-10">
                  <div className="flex gap-1 mb-6 justify-center sm:justify-start">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-neon-cyan text-neon-cyan drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]" />
                    ))}
                  </div>
                  
                  <p className="text-xl sm:text-2xl text-gray-200 font-medium leading-relaxed mb-8 text-center sm:text-left">
                    "{testimonials[currentIndex].content}"
                  </p>
                  
                  <div className="flex items-center flex-col sm:flex-row gap-4 sm:gap-6 justify-center sm:justify-start">
                    <div className="relative">
                      <img 
                        src={testimonials[currentIndex].image} 
                        alt={testimonials[currentIndex].name}
                        className="w-16 h-16 rounded-full object-cover border-2 border-neon-purple/50"
                      />
                      {testimonials[currentIndex].verified && (
                        <div className="absolute -bottom-1 -right-1 bg-navy-900 rounded-full p-0.5">
                          <CheckCircle2 className="w-5 h-5 text-neon-cyan" />
                        </div>
                      )}
                    </div>
                    <div className="text-center sm:text-left">
                      <h4 className="text-lg font-semibold text-white">{testimonials[currentIndex].name}</h4>
                      <p className="text-neon-cyan/80 text-sm">{testimonials[currentIndex].role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          
          {/* Pagination Indicators */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-neon-cyan w-8 shadow-[0_0_10px_rgba(6,182,212,0.8)]' : 'bg-gray-600 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
