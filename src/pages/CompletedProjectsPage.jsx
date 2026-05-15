import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Building2,
  PencilRuler,
  HardHat,
  CheckCircle2,
  ClipboardCheck,
  Users,
  Home,
  Layout,
  Hammer,
  Lightbulb,
  ChevronRight,
  ArrowRight,
  Target,
  ArrowUpRight,
  MapPin,
  Sparkles,
  Trophy
} from 'lucide-react';
import heroImg from '../assets/completed-hero.png';

const CompletedProjectsPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const completedProjects = [
    { id: 1, title: 'Elite Riverside Villa', location: 'Riverside Drive', phase: 'Handed Over', progress: 100, size: 'large' },
    { id: 2, title: 'Prime Commercial Hub', location: 'Business District', phase: 'Occupancy Ready', progress: 100, size: 'small' },
    { id: 3, title: 'Skyview Apartment Complex', location: 'City Heights', phase: 'Completed', progress: 100, size: 'small' },
    { id: 4, title: 'Urban Extension Plaza', location: 'North Avenue', phase: 'Finishing Done', progress: 100, size: 'medium' },
    { id: 5, title: 'Heritage Home Redesign', location: 'Old Town', phase: 'Restored', progress: 100, size: 'medium' },
    { id: 6, title: 'High-Tech Industrial Zone', location: 'Special Zone', phase: 'In Operation', progress: 100, size: 'small' },
    { id: 7, title: 'Tropical Green Enclave', location: 'Eco Vista', phase: 'Handed Over', progress: 100, size: 'large' },
    { id: 8, title: 'Sapphire Business Tower', location: 'Central Plaza', phase: 'Handed Over', progress: 100, size: 'small' },
  ];

  const workProcess = [
    { step: '01', title: 'Consultation & Planning', desc: 'Understanding your requirements, ideas, and budget to set a solid foundation.', icon: <Users size={32} /> },
    { step: '02', title: 'Design & Approvals', desc: 'Preparing sophisticated designs and assisting with all legal approvals.', icon: <PencilRuler size={32} /> },
    { step: '03', title: 'Construction Execution', desc: 'Bringing designs to life with top-tier materials and precision engineering.', icon: <Hammer size={32} /> },
    { step: '04', title: 'Quality Checks', desc: 'Rigorous 24/7 monitoring and site testing at every critical milestone.', icon: <CheckCircle2 size={32} /> },
    { step: '05', title: 'Project Handover', desc: 'Timely completion with meticulous attention to detail and satisfaction.', icon: <ClipboardCheck size={32} /> },
  ];

  const achievementStats = [
    { label: 'Residential Projects', count: '70+', icon: <Home /> },
    { label: 'Commercial Projects', count: '12+', icon: <Building2 /> },
    { label: 'Independent Houses', count: '50+', icon: <Layout size={24} /> },
    { label: 'Square Feet Built', count: '2,00,000+', icon: <Sparkles size={24} /> },
  ];

  return (
    <div className="bg-white min-h-screen font-['Outfit'] pt-0 overflow-x-hidden">

      {/* SECTION 1: HERO - MATCHING ABOUT US STYLE */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden bg-secondary">
        <div className="absolute inset-0 z-0">
          <img
            //src={heroImg}
            alt="Completed Projects"
            className="w-full h-full object-cover opacity-30 transform scale-110 blur-[1px]"
          />
          <div className="absolute inset-0 bg-secondary/60"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Legacy <span className="text-primary italic">Portfolio</span>
            </h1>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
            <div className="flex items-center justify-center gap-4 text-slate-300 font-bold uppercase tracking-widest text-xs">
              <Link to="/" className="hover:text-primary transition-colors cursor-pointer">Home</Link>
              <div className="w-8 h-[1px] bg-white/20"></div>
              <span className="text-primary">Our Handed Over Sites</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: ASYMMETRIC LEGACY MOSAIC */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-end justify-between mb-20 gap-10">
            <div className="lg:w-2/3">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="inline-block bg-secondary text-primary px-4 py-1 text-[10px] font-black uppercase tracking-widest mb-4"
              >
                Historical Portfolio
              </motion.div>
              <h2 className="text-5xl md:text-7xl font-black text-secondary leading-[0.9] italic">
                Execution <span className="text-primary NOT-italic">Legacy</span>
              </h2>
              <p className="text-slate-500 max-w-xl font-medium mt-8 text-lg">
                Explore our handed-over landmarks where engineering precision meets architectural vision. Each project is a testament to our quality commitment.
              </p>
            </div>
            <div className="lg:w-1/3 flex justify-end">
              <div className="text-right">
                <div className="text-8xl font-black text-slate-100 leading-none">70+</div>
                <div className="text-secondary font-black uppercase tracking-widest text-sm -mt-4">Delivered Masterpieces</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-8 lg:gap-16">
            {/* Left Column (Main Staggered Grid) */}
            <div className="flex-1 space-y-12">
              {completedProjects.filter((_, i) => i % 2 === 0).map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group relative bg-[#0B101B] rounded-[3rem] p-10 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.5)] overflow-hidden border border-white/5 hover:border-primary/30 transition-all duration-700"
                >
                  {/* Vertical Neon Completion Ribbon */}
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-slate-800 overflow-hidden">
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: `100%` }}
                      transition={{ duration: 2, delay: 0.5 }}
                      className="w-full bg-primary shadow-[0_0_15px_rgba(114,214,86,0.8)]"
                    />
                  </div>

                  <div className="pl-6">
                    <div className="flex justify-between items-start mb-12">
                      <div className="flex flex-col">
                        <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-2">{project.phase}</span>
                        <h3 className="text-3xl md:text-4xl font-black text-white italic leading-tight group-hover:text-primary transition-colors">
                          {project.title}
                        </h3>
                      </div>
                      <div className="text-6xl font-black text-white/[0.03] select-none absolute top-6 right-10">
                        {idx * 2 + 1 < 10 ? `0${idx * 2 + 1}` : idx * 2 + 1}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-10 items-end justify-between">
                      <div className="space-y-4">
                        <div className="flex items-center gap-3 text-white/40 font-bold uppercase text-[10px] tracking-widest">
                          <MapPin size={14} className="text-primary" /> {project.location}
                        </div>
                        <div className="text-white/20 text-[9px] font-black uppercase tracking-[0.5em]">Site Code: AK-L-{project.id}</div>
                      </div>

                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <div className="text-primary font-black text-2xl leading-none">100%</div>
                          <div className="text-[9px] font-bold text-white/30 uppercase tracking-widest">Completed</div>
                        </div>
                        <div className="w-12 h-12 rounded-2xl border border-white/10 flex items-center justify-center text-white group-hover:bg-primary group-hover:text-secondary group-hover:border-primary transition-all">
                          <ArrowUpRight size={20} />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Right Column (Staggered Offset) */}
            <div className="flex-1 space-y-12 md:mt-32">
              {completedProjects.filter((_, i) => i % 2 !== 0).map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group relative bg-[#0B101B] rounded-[3rem] p-10 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.5)] overflow-hidden border border-white/5 hover:border-primary/30 transition-all duration-700"
                >
                  {/* Vertical Neon Completion Ribbon */}
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-slate-800 overflow-hidden">
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: `100%` }}
                      transition={{ duration: 2, delay: 0.5 }}
                      className="w-full bg-primary shadow-[0_0_15px_rgba(114,214,86,0.8)]"
                    />
                  </div>

                  <div className="pl-6">
                    <div className="flex justify-between items-start mb-12">
                      <div className="flex flex-col">
                        <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-2">{project.phase}</span>
                        <h3 className="text-3xl md:text-3xl font-black text-white italic leading-tight group-hover:text-primary transition-colors">
                          {project.title}
                        </h3>
                      </div>
                      <div className="text-6xl font-black text-white/[0.03] select-none absolute top-6 right-10">
                        {idx * 2 + 2 < 10 ? `0${idx * 2 + 2}` : idx * 2 + 2}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-10 items-end justify-between">
                      <div className="space-y-4">
                        <div className="flex items-center gap-3 text-white/40 font-bold uppercase text-[10px] tracking-widest">
                          <MapPin size={14} className="text-primary" /> {project.location}
                        </div>
                        <div className="text-white/20 text-[9px] font-black uppercase tracking-[0.5em]">Site Code: AK-L-{project.id}</div>
                      </div>

                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <div className="text-primary font-black text-2xl leading-none">100%</div>
                          <div className="text-[9px] font-bold text-white/30 uppercase tracking-widest">Delivered</div>
                        </div>
                        <div className="w-12 h-12 rounded-2xl border border-white/10 flex items-center justify-center text-white group-hover:bg-primary group-hover:text-secondary group-hover:border-primary transition-all">
                          <ArrowUpRight size={20} />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: VERTICAL BLUEPRINT PROCESS (EXECUTION LEGACY) */}
      <section className="py-24 bg-secondary relative overflow-hidden">
        {/* Vertical Decorative Pipe lines */}
        <div className="absolute left-[8%] top-0 w-[1px] h-full bg-white/5"></div>
        <div className="absolute left-[8.5%] top-0 w-[1px] h-full bg-white/5"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20">

            <div className="sticky top-32 h-fit">
              <span className="text-primary font-black uppercase tracking-[0.4em] text-xs mb-4 block">Execution Model</span>
              <h2 className="text-5xl md:text-7xl font-black text-white leading-tight italic">
                A Legacy of <span className="text-primary NOT-italic">Execution</span>.
              </h2>
              <p className="text-white/40 max-w-md font-medium mt-8 text-lg">
                We followed our rigorous, five-tier execution model to ensure every handed-over site meets perfection.
              </p>

              {/* Achievement Badge */}
              <div className="mt-20 flex items-center gap-6">
                <div className="w-24 h-24 rounded-full border border-primary/30 flex items-center justify-center text-primary">
                  <Trophy size={48} />
                </div>
                <div>
                  <div className="text-white font-black uppercase tracking-widest text-sm">Awarded Best Structural Firm</div>
                  <div className="text-white/30 text-[10px] font-bold uppercase tracking-widest mt-1">Regional Excellence Hub</div>
                </div>
              </div>
            </div>

            <div className="space-y-16">
              {workProcess.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex gap-8 group"
                >
                  <div className="flex-shrink-0 flex flex-col items-center">
                    <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-secondary group-hover:rotate-12 transition-all duration-500 hover:shadow-[0_0_30px_rgba(114,214,86,0.3)]">
                      {item.icon}
                    </div>
                    {idx !== workProcess.length - 1 && (
                      <div className="w-[1px] flex-1 bg-gradient-to-b from-primary/30 to-transparent mt-4"></div>
                    )}
                  </div>
                  <div>
                    <div className="text-primary font-black text-xs tracking-widest uppercase mb-2">{item.step}</div>
                    <h4 className="text-3xl font-black text-white mb-4 group-hover:text-primary transition-colors tracking-tight italic">{item.title}</h4>
                    <p className="text-white/40 text-lg leading-relaxed max-w-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 4: CLEAN WHITE MODERN ACHIEVEMENT STATS */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">Our Capability</span>
            <h2 className="text-4xl md:text-6xl font-black text-secondary leading-none">
              Legacy in <br /><span className="text-primary italic">Numbers</span>
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mt-8"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievementStats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative bg-white p-10 rounded-[2rem] border border-slate-100 hover:border-primary/20 hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)] transition-all duration-500 overflow-hidden"
              >
                {/* Simple 4px Top Bar (Hover only) */}
                <div className="absolute top-0 left-0 w-full h-1 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

                <div className="relative z-10">
                  <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-secondary transition-all duration-500">
                    {stat.icon}
                  </div>

                  <h3 className="text-4xl font-black text-secondary mb-4 leading-tight group-hover:text-primary transition-colors tracking-tighter">
                    {stat.count}
                  </h3>

                  <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-6">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* SECTION 5: PREMIUM SIGNATURE CTA */}
      <section className="relative py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="max-w-5xl mx-auto"
          >
            {/* Minimalist DARK Card on Light BG */}
            <div className="bg-secondary p-12 md:p-20 rounded-[4rem] shadow-[0_50px_100px_-30px_rgba(0,0,0,0.4)] relative overflow-hidden text-center group border-t-8 border-primary">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px] opacity-30"></div>

              <h2 className="text-4xl md:text-7xl font-black text-white mb-8 tracking-tighter italic leading-none">
                Hand Over Your <span className="text-primary NOT-italic underline decoration-white/10 decoration-8 underline-offset-[12px]">Trust</span> To Us.
              </h2>
              <p className="text-white/40 text-xl md:text-2xl mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
                Join our legacy of 70+ successful residential projects and build your future with us.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-10">
                <Link to="/contact">
                  <button className="relative px-16 py-6 bg-primary text-secondary font-black text-xl rounded-full shadow-[0_15px_50px_rgba(114,214,86,0.35)] hover:scale-105 hover:shadow-[0_20px_70px_rgba(114,214,86,0.5)] transition-all duration-300 active:scale-95">
                    Start Your Consultation
                  </button>
                </Link>
                <div className="hidden lg:flex items-center gap-4 text-white/20">
                  <Target size={40} />
                  <div className="text-left font-black uppercase text-[10px] tracking-widest leading-tight">
                    End-To-End<br />Solutions
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Background Stamp */}
        <div className="absolute bottom-0 right-0 p-10 opacity-5">
          <Building2 size={300} strokeWidth={0.5} />
        </div>
      </section>

    </div>
  );
};

export default CompletedProjectsPage;
