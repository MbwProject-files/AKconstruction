import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Users, 
  HardHat, 
  ClipboardCheck, 
  Quote, 
  ShieldCheck, 
  CheckCircle, 
  Star,
  Award,
  Clock,
  ArrowRight
} from 'lucide-react';

const TestimonialsPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const teamStats = [
    {
      title: '100+ Skilled Workers',
      desc: 'The backbone of our precise execution and on-site efficiency.',
      icon: <Users className="text-primary" size={32} />
    },
    {
      title: 'Experienced Engineers',
      desc: 'Masters of structural integrity and modern architectural design.',
      icon: <HardHat className="text-primary" size={32} />
    },
    {
      title: 'Dedicated Site Supervisors',
      desc: 'Ensuring zero-compromise safety and consistent quality checks.',
      icon: <ClipboardCheck className="text-primary" size={32} />
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: 'Residential Client',
      location: 'Sivagangai District',
      quote: "AK Construction delivered our dream home exactly as we imagined. The quality of work and attention to detail were excellent. The team was very professional and completed the project on time.",
      size: 'large'
    },
    {
      id: 2,
      name: 'Project Owner',
      location: 'City Hub',
      quote: "I am really impressed with their commitment and transparency. From planning to execution, everything was handled smoothly. Highly recommended for anyone looking for reliable construction services.",
      size: 'medium'
    },
    {
      id: 3,
      name: 'Dream Home Owner',
      location: 'South View',
      quote: "The elevation design they provided was unique and modern. The finishing quality and materials used were top-notch. We are very satisfied with the overall outcome.",
      size: 'small'
    },
    {
      id: 4,
      name: 'Happy Client',
      location: 'East Plaza',
      quote: "AK Construction maintained great communication throughout the project. They updated us regularly and ensured everything was done as per our expectations. A trustworthy team to work with.",
      size: 'medium'
    },
    {
      id: 5,
      name: 'Technical Consultant',
      location: 'Elite Enclave',
      quote: "Their workmanship and quality checks like cube test and slump test gave us confidence in the construction. The project was delivered on time with excellent finishing.",
      size: 'large'
    },
    {
      id: 6,
      name: 'Satisfied Family',
      location: 'North Park',
      quote: "AK Construction delivered our dream home with excellent quality and timely completion. Professional approach, good design ideas, and strong execution.",
      size: 'medium'
    }
  ];

  return (
    <div className="bg-white min-h-screen font-['Outfit'] pt-0 overflow-x-hidden text-secondary">
      
      {/* SECTION 1: CINEMATIC HERO */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden bg-secondary">
        <div className="absolute inset-0 z-0 opacity-40">
           <div className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-secondary via-transparent to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4 italic tracking-tight">
              Client <span className="text-primary NOT-italic">Success</span>
            </h1>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
            <div className="flex items-center justify-center gap-4 text-slate-400 font-bold uppercase tracking-widest text-[10px]">
              <Link to="/" className="hover:text-primary transition-colors cursor-pointer capitalize text-xs">Home</Link>
              <div className="w-8 h-[1px] bg-white/20"></div>
              <span className="text-primary capitalize text-xs">Testimonials</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: TEAM STRENGTH GRID */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mb-16">
            <span className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">Our Foundation</span>
            <h2 className="text-4xl md:text-5xl font-black text-secondary leading-tight italic">
              Human <span className="text-primary NOT-italic">Excellence</span> Behind Every Structure.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamStats.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group p-10 rounded-[3rem] bg-slate-50 hover:bg-white border border-transparent hover:border-slate-100 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.06)] transition-all duration-500"
              >
                <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center text-primary mb-10 group-hover:bg-primary group-hover:text-secondary transition-all duration-500 shadow-sm">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-black text-secondary mb-4 tracking-tight">{item.title}</h3>
                <p className="text-slate-500 font-medium leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-16 p-8 border-l-4 border-primary rounded-r-3xl bg-slate-50 italic text-xl font-medium text-slate-600"
          >
            "Our team ensures every project is executed with precision, safety, and quality."
          </motion.div>
        </div>
      </section>

      {/* SECTION 3: MASONRY CLIENT VOICES */}
      <section className="py-24 bg-slate-50 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-primary font-black uppercase tracking-widest text-xs">Success Stories</span>
            <h2 className="text-4xl md:text-5xl font-black text-secondary italic mt-4">Voices of our <span className="text-primary">Partners</span></h2>
          </div>

          <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
            {/* Left Column */}
            <div className="flex-1 space-y-8 lg:space-y-12">
               {testimonials.filter((_, i) => i % 2 === 0).map((t, idx) => (
                  <motion.div
                    key={t.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className={`bg-white p-10 rounded-[4rem] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] border border-slate-100 relative group overflow-hidden`}
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-[4rem] flex items-center justify-center text-primary/20 transition-all duration-500 group-hover:bg-primary group-hover:text-secondary">
                       <Quote size={40} />
                    </div>
                    
                    <div className="flex items-center gap-3 mb-8">
                       {[...Array(5)].map((_, i) => (
                          <Star key={i} size={14} className="fill-primary text-primary" />
                       ))}
                    </div>

                    <p className="text-lg md:text-xl font-medium text-slate-600 mb-10 leading-relaxed relative z-10 italic">
                      "{t.quote}"
                    </p>

                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-primary font-black text-lg">
                          {t.id}
                       </div>
                       <div>
                          <p className="font-black text-secondary uppercase tracking-widest text-xs">{t.name}</p>
                          <p className="text-primary font-bold text-[10px] tracking-widest uppercase">{t.location}</p>
                       </div>
                    </div>
                  </motion.div>
               ))}
            </div>

            {/* Right Column (Staggered Offset) */}
            <div className="flex-1 space-y-8 lg:space-y-12 md:mt-24">
               {testimonials.filter((_, i) => i % 2 !== 0).map((t, idx) => (
                  <motion.div
                    key={t.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className={`bg-white p-10 rounded-[4rem] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] border border-slate-100 relative group overflow-hidden`}
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-[4rem] flex items-center justify-center text-primary/20 transition-all duration-500 group-hover:bg-primary group-hover:text-secondary">
                       <Quote size={40} />
                    </div>

                    <div className="flex items-center gap-3 mb-8">
                       {[...Array(5)].map((_, i) => (
                          <Star key={i} size={14} className="fill-primary text-primary" />
                       ))}
                    </div>

                    <p className="text-lg md:text-xl font-medium text-slate-600 mb-10 leading-relaxed relative z-10 italic">
                      "{t.quote}"
                    </p>

                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-primary font-black text-lg">
                          {t.id}
                       </div>
                       <div>
                          <p className="font-black text-secondary uppercase tracking-widest text-xs">{t.name}</p>
                          <p className="text-primary font-bold text-[10px] tracking-widest uppercase">{t.location}</p>
                       </div>
                    </div>
                  </motion.div>
               ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: TECHNICAL QA FOCUS */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="container mx-auto px-6">
           <div className="bg-secondary rounded-[4rem] p-12 md:p-24 overflow-hidden relative shadow-2xl">
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3"></div>
              
              <div className="relative z-10 flex flex-col lg:flex-row items-center gap-16">
                 <div className="lg:w-1/2">
                    <div className="w-20 h-20 bg-primary rounded-3xl flex items-center justify-center text-secondary mb-10 shadow-lg shadow-primary/20">
                       <ShieldCheck size={40} />
                    </div>
                    <h2 className="text-4xl md:text-6xl font-black text-white leading-[1.1] mb-8 italic">
                       Scientific <br /><span className="text-primary NOT-italic">Validation.</span>
                    </h2>
                    <p className="text-white/40 text-xl font-medium leading-relaxed max-w-xl">
                       We verify every batch of material. Our commitment to quality includes rigorous standard checks like **Cube Tests** for compressive strength and **Slump Tests** for workability.
                    </p>
                 </div>

                 <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
                    {[
                       { label: 'Compressive Cube Test', val: '100% Verified' },
                       { label: 'Concrete Slump Check', val: 'Grade A Quality' },
                       { label: 'Timely Completion', val: 'Zero Delay Polish' },
                       { label: 'Finishing Excellence', val: 'Master Class' }
                    ].map((item, idx) => (
                       <div key={idx} className="p-8 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-colors">
                          <CheckCircle className="text-primary mb-4" size={24} />
                          <p className="text-white font-black text-sm uppercase tracking-widest mb-1">{item.label}</p>
                          <p className="text-primary font-bold italic text-sm">{item.val}</p>
                       </div>
                    ))}
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="py-24 bg-slate-50 border-t border-slate-200/60">
        <div className="container mx-auto px-6 text-center">
           <div className="max-w-4xl mx-auto">
              <Award className="text-primary mx-auto mb-8" size={64} />
              <h2 className="text-4xl md:text-6xl font-black text-secondary leading-tight italic mb-8">
                 Experience the <span className="text-primary NOT-italic underline decoration-primary/20 decoration-8 underline-offset-[12px]">AK Distinction</span> Today.
              </h2>
              <Link to="/contact">
                <button className="flex items-center gap-4 px-12 py-6 bg-secondary text-white font-black text-lg rounded-full shadow-2xl hover:scale-105 transition-all duration-300 mx-auto group">
                   Start Your Project <ArrowRight size={20} className="text-primary group-hover:translate-x-2 transition-transform" />
                </button>
              </Link>
           </div>
        </div>
      </section>

    </div>
  );
};

export default TestimonialsPage;
