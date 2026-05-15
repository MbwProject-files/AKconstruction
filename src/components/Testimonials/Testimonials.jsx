import React, { useState, useEffect, useRef } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import heroResidential from '../../assets/9.webp';
import heroCommercial from '../../assets/16.png';
import heroInfrastructure from '../../assets/9.webp';

const testimonials = [
  {
    name: "Mr. Rajesh",
    role: "Dream Home Owner",
    text: "AK Construction delivered our dream home exactly as we imagined. The quality of work and attention to detail were excellent. The team was very professional and completed the project on time.",
    rating: 5,
    initials: "MR",
    color: "bg-[#72D656]",
    image: heroResidential
  },
  {
    name: "Mrs. Priya",
    role: "Project Owner",
    text: "I am really impressed with their commitment and transparency. From planning to execution, everything was handled smoothly. Highly recommended for anyone looking for reliable construction services.",
    rating: 5,
    initials: "MP",
    color: "bg-secondary",
    image: heroCommercial
  },
  {
    name: "Ar. Kumar",
    role: "Elevation Design Client",
    text: "The elevation design they provided was unique and modern. The finishing quality and materials used were top-notch. We are very satisfied with the overall outcome.",
    rating: 5,
    initials: "AK",
    color: "bg-[#72D656]",
    image: heroInfrastructure
  },
  {
    name: "Mr. Vignesh",
    role: "Business Client",
    text: "AK Construction maintained great communication throughout the project. They updated us regularly and ensured everything was done as per our expectations. A trustworthy team to work with.",
    rating: 5,
    initials: "MV",
    color: "bg-secondary",
    image: heroResidential
  },
  {
    name: "Er. Selvan",
    role: "Technical Consultant",
    text: "Their workmanship and quality checks like cube test and slump test gave us confidence in the construction. The project was delivered on time with excellent finishing.",
    rating: 5,
    initials: "ES",
    color: "bg-[#72D656]",
    image: heroInfrastructure
  },
  {
    name: "Mr. Karthik",
    role: "Happy Property Owner",
    text: "AK Construction delivered our dream home with excellent quality and timely completion. Professional approach, good design ideas, and strong execution.",
    rating: 5,
    initials: "MK",
    color: "bg-secondary",
    image: heroCommercial
  }
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const autoPlayRef = useRef();

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    autoPlayRef.current = next;
  });

  useEffect(() => {
    const play = () => {
      autoPlayRef.current();
    };

    let interval;
    if (!isPaused) {
      interval = setInterval(play, 4000);
    }
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isPaused]);

  return (
    <section id="testimonials" className="section-padding bg-white relative overflow-hidden py-10 mb-6">
      {/* Architectural Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#1A1A1A 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-slate-50/50 to-transparent"></div>

      <div className="container mx-auto px-3 md:px-6 lg:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-end justify-between mb-8 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <h4 className="text-primary font-bold uppercase tracking-[0.3em] mb-4 text-sm">Client Stories</h4>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-secondary leading-tight">
              What Our <span className="text-primary underline decoration-4 underline-offset-8">Clients</span> Say
            </h2>
          </motion.div>

          <div className="flex gap-4">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border-2 border-slate-100 flex items-center justify-center text-secondary hover:bg-primary hover:border-primary hover:text-secondary transition-all duration-300 active:scale-95"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full border-2 border-slate-100 flex items-center justify-center text-secondary hover:bg-primary hover:border-primary hover:text-secondary transition-all duration-300 active:scale-95"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div
          className="relative min-h-[300px] flex items-center justify-center"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, scale: 0.95, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95, x: -20 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-50 overflow-hidden relative">
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-slate-50 rounded-full -mr-24 -mt-24"></div>

                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Testimonial Content */}
                  <div className="lg:col-span-7 p-6 md:p-8 lg:p-10 relative">
                    <Quote className="text-primary/10 absolute top-8 left-8" size={80} strokeWidth={1} />

                    <div className="relative z-10">
                      <div className="flex gap-1 mb-6">
                        {[...Array(testimonials[current].rating)].map((_, i) => (
                          <Star key={i} size={18} className="text-primary fill-primary" />
                        ))}
                      </div>

                      <blockquote className="text-lg md:text-xl lg:text-2xl font-medium text-secondary leading-relaxed mb-6">
                        "{testimonials[current].text}"
                      </blockquote>

                      <div className="flex items-center gap-5">
                        <div className={`w-14 h-14 rounded-xl ${testimonials[current].color} flex items-center justify-center text-white text-lg font-bold shadow-lg shadow-primary/20`}>
                          {testimonials[current].initials}
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-secondary leading-none mb-1">{testimonials[current].name}</h4>
                          <p className="text-primary font-semibold uppercase tracking-widest text-[10px]">{testimonials[current].role}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Aesthetic Image Side (Representational) */}
                  <div className="lg:col-span-5 bg-slate-50 relative min-h-[150px] lg:min-h-full overflow-hidden flex items-center justify-center">
                    <div className="absolute inset-0 opacity-10">
                      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
                          </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#grid)" />
                      </svg>
                    </div>

                    <motion.div
                      key={`img-${current}`}
                      initial={{ opacity: 0, rotate: 10, scale: 0.8 }}
                      animate={{ opacity: 1, rotate: -5, scale: 1 }}
                      transition={{ duration: 0.8 }}
                      className="relative z-10 w-48 h-48 rounded-3xl bg-white shadow-2xl flex items-center justify-center p-8 border border-slate-100"
                    >
                      <img
                        src={testimonials[current].image}
                        alt="Project"
                        className="w-full h-auto opacity-80 transition-all duration-500"
                      />
                      <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl"></div>
                    </motion.div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-slate-100">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${((current + 1) / testimonials.length) * 100}%` }}
                    className="h-full bg-primary transition-all duration-500 ease-out"
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Counter */}
        <div className="mt-4 flex justify-center items-center gap-4">
          <span className="text-secondary font-bold text-base">0{current + 1}</span>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? 'w-10 bg-primary' : 'w-1.5 bg-slate-200'}`}
              />
            ))}
          </div>
          <span className="text-slate-400 font-medium">0{testimonials.length}</span>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
