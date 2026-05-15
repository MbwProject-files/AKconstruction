import React from 'react';
import { motion } from 'framer-motion';
import { 
  HardHat, 
  Droplets, 
  Activity, 
  CheckCircle2, 
  Box, 
  Construction 
} from 'lucide-react';

const CoreStrength = () => {
  const materials = [
    {
      title: "Premium Bricks",
      items: ["Red Bricks", "Fly Ash Bricks (Foundation)"],
      icon: <Box className="text-primary" size={24} />
    },
    {
      title: "Superior Sand",
      items: ["River Sand", "M-Sand"],
      icon: <Construction className="text-primary" size={24} />
    }
  ];

  const qualityTests = [
    { name: "Cube Test", icon: <Activity size={20} /> },
    { name: "Slump Test", icon: <Activity size={20} /> },
    { name: "Water Test", icon: <Droplets size={20} /> }
  ];

  return (
    <section id="core-strength" className="section-padding bg-slate-50 border-y border-slate-100 mb-6 py-20">
      <div className="container mx-auto px-3 md:px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left Side: Content */}
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h4 className="text-primary font-bold uppercase tracking-[0.3em] mb-4 text-sm">Our Core Strength</h4>
              <h2 className="text-3xl md:text-5xl font-black text-secondary mb-8 leading-tight">
                Premium Materials & <br />
                <span className="text-primary italic">Strict Quality</span> Controls
              </h2>
              <p className="text-slate-600 text-lg mb-10 leading-relaxed max-w-xl">
                We believe that the foundation of a great structure lies in the quality of its components. 
                Our commitment to engineering excellence starts with meticulously chosen materials and ends with rigorous scientific testing.
              </p>

              <div className="flex flex-col sm:flex-row gap-6">
                {materials.map((mat, idx) => (
                  <div key={idx} className="flex-1 bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                      {mat.icon}
                    </div>
                    <h3 className="font-bold text-secondary text-xl mb-4">{mat.title}</h3>
                    <ul className="space-y-3">
                      {mat.items.map((item, i) => (
                        <li key={i} className="text-slate-500 text-sm flex items-center gap-2">
                          <CheckCircle2 size={16} className="text-primary shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Side: Quality Checks */}
          <div className="lg:w-1/2 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-secondary rounded-[3rem] p-8 md:p-14 text-white relative overflow-hidden shadow-2xl"
            >
              {/* Decorative Background */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/5 rounded-full -ml-24 -mb-24 blur-3xl"></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-10">
                  <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-secondary">
                    <HardHat size={28} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">Quality Assurance</h3>
                    <p className="text-slate-400 text-sm tracking-widest uppercase">Certified Protocols</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 gap-5">
                  {qualityTests.map((test, idx) => (
                    <motion.div 
                      key={idx}
                      whileHover={{ x: 10 }}
                      className="flex items-center justify-between bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors group cursor-default"
                    >
                      <div className="flex items-center gap-5">
                        <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-secondary transition-all duration-300">
                          {test.icon}
                        </div>
                        <span className="font-bold text-xl">{test.name}</span>
                      </div>
                      <div className="flex items-center gap-2 text-primary font-bold text-[10px] tracking-[0.2em] uppercase bg-primary/10 px-3 py-1 rounded-full">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div>
                        Ensured
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-12 pt-8 border-t border-white/10 text-center">
                  <p className="text-2xl md:text-3xl font-light italic text-slate-300 leading-relaxed">
                    "We build with <span className="text-primary font-medium">quality</span>, precision, and trust."
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CoreStrength;
