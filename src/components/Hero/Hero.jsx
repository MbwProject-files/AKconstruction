import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ArrowRight } from 'lucide-react';
import heroResidential from '../../assets/12.png';
import heroCommercial from '../../assets/18.png';
import heroInfrastructure from '../../assets/13.png';

const heroContent = [
  {
    id: 1,
    title: "Exquisite Living,",
    highlight: "Redefined",
    subtitle: "Crafting luxury residences that blend timeless architecture with modern sophistication for your perfect lifestyle.",
    image: heroResidential,
    tag: "Residential Excellence",
    cta: "Explore Homes"
  },
  {
    id: 2,
    title: "Constructing Corporate",
    highlight: "Landmarks",
    subtitle: "Engineered for success. We build state-of-the-art office spaces, industrial hubs, and business centers.",
    image: heroCommercial,
    tag: "Commercial Vision",
    cta: "View Business Hubs"
  },
  {
    id: 3,
    title: "Shaping Urban",
    highlight: "Horizons",
    subtitle: "Scalable and sustainable infrastructure solutions designed for a rapidly evolving future and resilient cities.",
    image: heroInfrastructure,
    tag: "Infrastructure Innovation",
    cta: "Discover Projects"
  }
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroContent.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative h-[85vh] w-full flex items-center overflow-hidden bg-black mb-6">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 z-0"
        >
          {/* Background Image with Ken Burns Effect */}
          <motion.div
            initial={{ scale: 1.2, rotate: 0 }}
            animate={{ scale: 1, rotate: 0.001 }}
            transition={{ duration: 10, ease: "linear" }}
            className="absolute inset-0 w-full h-full"
            style={{
              backgroundImage: `url(${heroContent[current].image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          {/* Multi-layered Premium Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 via-secondary/40 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-secondary/30"></div>
          <div className="absolute inset-0 bg-black/10"></div>
        </motion.div>
      </AnimatePresence>

      <div className="container mx-auto px-3 md:px-6 lg:px-12 z-10">
        <div className="max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={`content-${current}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-primary/10 backdrop-blur-md border border-primary/20 text-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.2em] mb-8"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div>
                {heroContent[current].tag}
              </motion.div>

              <h1 className="text-5xl md:text-5xl lg:text-6xl font-black text-white leading-[1.05] mb-8 tracking-tight">
                {heroContent[current].title} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-emerald-400 to-primary/80 italic">
                  {heroContent[current].highlight}
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-lg md:text-xl text-slate-300 mb-12 max-w-2xl leading-relaxed font-light"
              >
                {heroContent[current].subtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-6 items-center"
              >
                {/* <Link to="contact" smooth={true} duration={500} offset={-70} className="w-full sm:w-auto shrink-0">
                  <button className="group relative bg-primary text-secondary font-black py-5 px-10 rounded-xl transition-all duration-500 hover:shadow-[0_0_30px_rgba(114,214,86,0.3)] flex items-center justify-center gap-3 overflow-hidden outline-none w-full sm:w-auto">
                    <span className="relative z-10 uppercase tracking-widest text-sm">{heroContent[current].cta}</span>
                    <ArrowRight className="relative z-10 group-hover:translate-x-2 transition-transform duration-300" size={18} />
                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                  </button>
                </Link> */}

                <Link to="projects" smooth={true} duration={500} offset={-70} className="w-full sm:w-auto shrink-0">
                  <button className="group relative bg-primary text-secondary font-black py-5 px-10 rounded-xl transition-all duration-500 hover:shadow-[0_0_30px_rgba(114,214,86,0.3)] flex items-center justify-center gap-3 overflow-hidden outline-none w-full sm:w-auto">
                    <span className="relative z-10 uppercase tracking-widest text-sm">Our Portfolio</span>
                    <ArrowRight className="relative z-10 group-hover:translate-x-2 transition-transform duration-300" size={18} />
                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                  </button>
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Progress Indicators */}
      <div className="absolute bottom-12 right-3 md:right-6 lg:right-12 z-20 flex flex-col gap-4">
        {heroContent.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className="group flex items-center gap-4 text-right"
          >
            <span className={`text-[10px] font-bold tracking-widest transition-all duration-500 ${current === index ? 'text-primary' : 'text-white/20 opacity-0 group-hover:opacity-100 group-hover:-translate-x-2'}`}>
              0{index + 1}
            </span>
            <div className={`h-12 w-[2px] transition-all duration-700 relative overflow-hidden bg-white/10 ${current === index ? 'h-16 bg-primary/20' : ''}`}>
              {current === index && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: "100%" }}
                  transition={{ duration: 7, ease: "linear" }}
                  className="absolute top-0 left-0 w-full bg-primary"
                />
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 -track-x-1/2 animate-bounce hidden lg:flex flex-col items-center gap-2 opacity-50">
        <span className="text-[10px] text-white uppercase tracking-[0.3em] font-bold">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
