import React from 'react';
import {
  Building2,
  Home,
  Hammer,
  Paintbrush,
  Ruler,
  Key
} from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
  {
    id: "01",
    icon: <Home size={32} />,
    title: "Residential Construction",
    description: "Architecting bespoke living spaces that combine luxury, comfort, and sustainable modern living.",
    color: "from-blue-600 to-cyan-500",
    glow: "shadow-blue-500/20"
  },
  {
    id: "02",
    icon: <Building2 size={32} />,
    title: "Commercial Buildings",
    description: "Designing corporate landmarks and industrial hubs that define city skylines and business success.",
    color: "from-emerald-600 to-teal-500",
    glow: "shadow-emerald-500/20"
  },
  {
    id: "03",
    icon: <Hammer size={32} />,
    title: "Renovation & Remodeling",
    description: "Reimagining legacy structures with precision engineering and high-end aesthetic transformations.",
    color: "from-orange-600 to-amber-500",
    glow: "shadow-orange-500/20"
  },
  {
    id: "04",
    icon: <Paintbrush size={32} />,
    title: "Interior & Exterior Works",
    description: "Masterful finishing and curation of spaces that reflect sophistication and modern elegance.",
    color: "from-purple-600 to-pink-500",
    glow: "shadow-purple-500/20"
  },
  {
    id: "05",
    icon: <Ruler size={32} />,
    title: "Structural Design",
    description: "Deep-tech structural analysis and world-class architectural planning for generational durability.",
    color: "from-red-600 to-rose-500",
    glow: "shadow-red-500/20"
  },
  {
    id: "06",
    icon: <Key size={32} />,
    title: "Turnkey Projects",
    description: "Unified project lifecycle management from visioning to the final moment of handover.",
    color: "from-indigo-600 to-blue-500",
    glow: "shadow-indigo-500/20"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 20
    }
  }
};

const Services = () => {
  return (
    <section id="services" className="section-padding bg-[#0A0A0A] relative overflow-hidden py-32 mb-6">
      {/* Premium Background Accents */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
          rotate: [0, 90, 0]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -mr-64 -mt-64"
      ></motion.div>
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.05, 0.15, 0.05],
          x: [0, 50, 0]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[150px] -ml-80 -mb-80"
      ></motion.div>

      <div className="container mx-auto px-3 md:px-6 lg:px-12 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-left"
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="w-12 h-[2px] bg-primary"></span>
              <h4 className="text-primary font-bold uppercase tracking-[0.3em] text-sm">Services</h4>
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-[1.1]">
              Engineered Excellence <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-400 italic">Built for the Future</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:max-w-xs text-left"
          >
            <p className="text-slate-400 text-lg border-l-2 border-primary/30 pl-6 h-fit">
              Delivering high-performance construction solutions that merge visionary design with uncompromising structural integrity.
            </p>
          </motion.div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{
                y: -15,
                transition: { duration: 0.4, ease: "easeOut" }
              }}
              className="group relative bg-[#151515] border border-white/5 p-10 rounded-[2.5rem] overflow-hidden transition-all duration-500 hover:border-primary/30"
            >
              {/* Card Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Large Outline ID Number */}
              <div className="absolute top-8 right-10 text-8xl font-black text-white/[0.03] select-none group-hover:text-primary/10 transition-colors duration-500 leading-none">
                {service.id}
              </div>

              {/* Backlit Icon Container */}
              <div className={`relative w-20 h-20 mb-10`}>
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} blur-2xl opacity-20 group-hover:opacity-60 transition-opacity duration-500`}></div>
                <div className={`relative w-full h-full rounded-2xl bg-[#1A1A1A] border border-white/10 flex items-center justify-center text-white group-hover:text-primary transition-all duration-500 transform group-hover:rotate-[360deg]`}>
                  {service.icon}
                </div>
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-slate-400 leading-relaxed text-lg mb-10 group-hover:text-slate-300 transition-colors duration-300">
                  {service.description}
                </p>

                {/* Modern CTA */}
                <div className="inline-flex items-center gap-3 py-3 px-6 rounded-full bg-white/5 border border-white/10 text-white font-bold text-sm tracking-widest group-hover:bg-primary group-hover:text-secondary transition-all duration-300 overflow-hidden relative">
                  <span className="relative z-10 uppercase">Enquire Now</span>
                  <div className="w-2 h-2 rounded-full bg-primary group-hover:bg-secondary relative z-10"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
