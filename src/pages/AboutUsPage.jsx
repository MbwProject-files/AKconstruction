import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Check, Target, Eye, Award, Shield, Clock, MessageSquare, Users, Home, Briefcase, GraduationCap, Building2 } from 'lucide-react';
import { motion } from 'framer-motion';
import aboutImg from '../assets/about.png';
import ctaBg from '../assets/cta-bg-new.png';

const AboutUsPage = () => {
  const navigate = useNavigate();
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const features = [
    {
      title: "High Construction Standards",
      description: "We never compromise on the quality of our work, ensuring every structure meets or exceeds industry standards.",
      icon: <Award className="text-primary" size={24} />
    },
    {
      title: "Attention to Detail",
      description: "From the foundation to the finishing touches, we maintain meticulous attention to every aspect of construction.",
      icon: <Shield className="text-primary" size={24} />
    },
    {
      title: "Transparent Communication",
      description: "We keep our clients informed at every stage, building trust through honesty and clear updates.",
      icon: <MessageSquare className="text-primary" size={24} />
    },
    {
      title: "On-time Completion",
      description: "We respect our clients' time and are committed to delivering projects within the agreed timeframe.",
      icon: <Clock className="text-primary" size={24} />
    }
  ];

  const differences = [
    "Unique and modern elevation designs",
    "Strong focus on structural quality",
    "Use of tested materials and methods",
    "Commitment to customer satisfaction"
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <img
            //src={aboutImg}
            alt="AK Construction Hero"
            className="w-full h-full object-cover transform scale-110 blur-[2px] opacity-40"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        <div className="container mx-auto px-3 md:px-6 lg:px-12 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 animate-fade-in-down">
            About <span className="text-primary">Us</span>
          </h1>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>

          <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto mb-8">
            Building dreams with technical excellence and unwavering dedication since 2019.
          </p>
          <div className="flex items-center justify-center gap-4 text-slate-300 font-bold uppercase tracking-widest text-xs mb-8">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <div className="w-8 h-[1px] bg-white/20"></div>
            <span className="text-primary">About Us</span>
          </div>
        </div>
      </section>

      {/* Who We Are Section - Redesigned */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Architectural Background Pattern */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#1A1A1A 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50/50 -skew-x-12 transform translate-x-20"></div>

        <div className="container mx-auto px-3 md:px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

            {/* Image Side with Floating Elements */}
            <div className="lg:col-span-6 relative">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="relative"
              >
                {/* Main Image Container */}
                <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white group">
                  <img
                    src={aboutImg}
                    alt="Who We Are - AK Construction"
                    className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                {/* Decorative background element */}
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
                <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-primary/5 rounded-full blur-3xl -z-10"></div>

                {/* Floating Info Cards */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="absolute -bottom-8 -right-4 lg:-right-12 bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 max-w-[240px] z-20"
                >
                  <div className="flex items-center gap-4 mb-2">
                    <div className="bg-primary/20 p-3 rounded-2xl">
                      <GraduationCap className="text-primary" size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400 tracking-tighter">Founder</p>
                      <p className="text-secondary font-bold text-sm">B.E Civil Graduate</p>
                    </div>
                  </div>
                  <p className="text-slate-500 text-xs leading-relaxed">Technical foundation combined with practical site experience.</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8, type: "spring" }}
                  className="absolute -top-6 -left-4 lg:-left-8 bg-secondary text-white py-4 px-6 rounded-2xl shadow-xl z-20 flex items-center gap-3"
                >
                  <div className="text-primary font-black text-2xl">06+</div>
                  <div className="text-[10px] uppercase font-bold text-slate-400 leading-tight">Years of <br /> Excellence</div>
                </motion.div>

                {/* Founder Highlight Sticker */}
                <div className="absolute top-1/2 -right-8 -translate-y-1/2 hidden xl:block">
                  <div className="bg-primary text-secondary py-3 px-8 rounded-full shadow-lg transform rotate-90 font-black tracking-widest uppercase text-xs">
                    AK Construction
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Content Side with More Modern Typography */}
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="inline-block bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.2em] mb-6">
                  Who We Are
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-secondary mb-8 leading-[1.1] tracking-tight">
                  We Build Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-dark">Vision</span> Into Reality.
                </h2>

                <div className="space-y-6 text-slate-600">
                  <p className="text-xl font-medium text-secondary italic border-l-4 border-primary pl-6 py-2 leading-relaxed">
                    Founded in 2019, AK Construction was born from a passion for high-quality, dependable structural solutions.
                  </p>

                  <p className="text-lg leading-relaxed">
                    The company is led by <strong>Ajith</strong>, a Civil Engineering graduate (B.E Civil Engineering), whose technical expertise ensures every project is executed with precision. We believe a building is more than just concrete; it's a testament to strength and aesthetics.
                  </p>

                  <p className="text-lg leading-relaxed">
                    With deep expertise in construction practices, tested materials, and meticulous site management, we have evolved into a trusted partner for clients across the region, consistently maintaining standards that reflect our name.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-6 mt-12 pt-8 border-t border-slate-100">
                  <div className="flex items-start gap-4">
                    <div className="bg-slate-50 p-2 rounded-lg group-hover:bg-primary transition-all">
                      <Building2 className="text-primary" size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-secondary text-base">Strong Tech</h4>
                      <p className="text-slate-500 text-xs">Modern engineering practices</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-slate-50 p-2 rounded-lg">
                      <Briefcase className="text-primary" size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-secondary text-base">Site Execution</h4>
                      <p className="text-slate-500 text-xs">Direct supervisor control</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* Mission & Vision Section - Redesigned */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        {/* Background Decorative Element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -z-0"></div>

        <div className="container mx-auto px-3 md:px-6 lg:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-0">

            {/* Mission Card */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-[450px] relative z-20 group"
            >
              <div className="bg-white/80 backdrop-blur-xl p-10 md:p-14 rounded-[3rem] shadow-2xl border border-white hover:shadow-primary/20 transition-all duration-500 transform hover:-translate-y-2">
                <div className="relative mb-10">
                  <div className="bg-primary/20 w-20 h-20 rounded-2xl flex items-center justify-center relative z-10 group-hover:scale-110 transition-transform">
                    <Target className="text-primary" size={40} />
                  </div>
                  <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-primary/30 rounded-tl-xl"></div>
                </div>

                <h3 className="text-3xl font-black text-secondary mb-6 tracking-tight relative">
                  Our <span className="text-primary italic">Mission</span>
                  <span className="absolute -top-6 -left-2 text-7xl font-black text-slate-100 -z-10 select-none">M</span>
                </h3>

                <p className="text-slate-600 text-lg leading-relaxed font-medium">
                  To deliver durable, cost-effective, and aesthetically pleasing construction solutions while maintaining the highest standards of quality.
                </p>

                <div className="mt-10 h-1.5 w-16 bg-primary rounded-full"></div>
              </div>
            </motion.div>

            {/* Connecting Element (Desktop Only) */}
            <div className="hidden lg:flex w-24 h-[1px] bg-gradient-to-r from-primary/30 to-secondary/30 relative z-10">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full border border-primary/50 bg-white"></div>
            </div>

            {/* Vision Card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-[450px] relative z-20 lg:-ml-12 lg:mt-24 group"
            >
              <div className="bg-secondary p-10 md:p-14 rounded-[3rem] shadow-2xl border border-white/5 hover:shadow-primary/10 transition-all duration-500 transform hover:-translate-y-2 text-white">
                <div className="relative mb-10">
                  <div className="bg-primary/10 w-20 h-20 rounded-2xl flex items-center justify-center relative z-10 shadow-[0_0_30px_rgba(114,214,86,0.15)] group-hover:shadow-[0_0_40px_rgba(114,214,86,0.25)] transition-all">
                    <Eye className="text-primary" size={40} />
                  </div>
                  <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-primary/30 rounded-br-xl"></div>
                </div>

                <h3 className="text-3xl font-black mb-6 tracking-tight relative">
                  Our <span className="text-primary italic">Vision</span>
                  <span className="absolute -top-6 -left-2 text-7xl font-black text-white/5 -z-10 select-none">V</span>
                </h3>

                <p className="text-slate-300 text-lg leading-relaxed font-medium">
                  To become a trusted and recognized construction company known for reliability, innovation, and excellence in every project we undertake.
                </p>

                <div className="mt-10 h-1.5 w-16 bg-primary rounded-full shadow-[0_0_10px_rgba(114,214,86,0.5)]"></div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Reputation / Features Section */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-3 md:px-6 lg:px-12 text-center mb-16">
          <h4 className="text-primary font-bold uppercase tracking-widest mb-3">Our Core Values</h4>
          <h2 className="text-3xl md:text-5xl font-bold text-secondary mb-6">Built on a Solid Reputation</h2>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="container mx-auto px-3 md:px-6 lg:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-slate-50 transition-colors duration-300">
                <div className="bg-primary/10 p-4 rounded-xl mb-6">
                  {React.cloneElement(feature.icon, { size: 32 })}
                </div>
                <h4 className="text-xl font-bold text-secondary mb-3">{feature.title}</h4>
                <p className="text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes Us Different Section - Redesigned */}
      <section className="py-24 bg-secondary relative overflow-hidden">
        {/* Large Decorative Text Background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-black text-white/[0.02] uppercase select-none pointer-events-none whitespace-nowrap z-0">
          Why AK?
        </div>

        {/* Subtle Architectural Grid Lines */}
        <div className="absolute inset-0 opacity-10 pointer-events-none z-0">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="smallGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#smallGrid)" />
          </svg>
        </div>

        <div className="container mx-auto px-3 md:px-6 lg:px-12 relative z-10">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.2em] mb-4"
            >
              Unique Advantage
            </motion.div>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6">What Makes Us <span className="text-primary italic">Different?</span></h2>
            <div className="w-24 h-1 bg-primary mx-auto opacity-50"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {[
              {
                title: "Modern Elevation Designs",
                description: "We specialize in unique, contemporary facades that make your building stand out with architectural elegance.",
                icon: <Building2 size={32} />,
                delay: 0.1
              },
              {
                title: "Structural Quality Focus",
                description: "Zero compromises on foundational strength. We follow rigorous engineering standards for lifelong durability.",
                icon: <Shield size={32} />,
                delay: 0.2
              },
              {
                title: "Tested Materials only",
                description: "Using only lab-tested concrete, high-grade steel, and premium finishings to ensure top-tier results.",
                icon: <Award size={32} />,
                delay: 0.3
              },
              {
                title: "Customer Satisfaction",
                description: "A customer-centric approach that ensures your vision is precisely translated into a physical masterpiece.",
                icon: <Users size={32} />,
                delay: 0.4
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: item.delay, duration: 0.6 }}
                className="group relative"
              >
                <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 md:p-12 rounded-[2.5rem] hover:bg-white/10 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5">
                  <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                    <div className="bg-primary/20 w-20 h-20 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-secondary transition-all duration-500 shadow-lg shadow-primary/10">
                      {React.cloneElement(item.icon, { size: 40 })}
                    </div>
                    <div className="flex-1 text-center md:text-left">
                      <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors">{item.title}</h3>
                      <p className="text-slate-400 text-lg leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                  {/* Decorative corner accent */}
                  <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-8 h-8 border-t-2 border-r-2 border-primary/30 rounded-tr-xl"></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Compact CTA - Dark Card on Light Background */}
      <section className="relative py-16 bg-[#F8FAFC] overflow-hidden">
        {/* Decorative Grid Accent for the Light Background */}
        <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(#CBD5E1 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

        {/* Subtle Gradient Glow for depth */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px]"></div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            {/* Minimalist DARK Card */}
            <div className="bg-[#0B101B] p-10 md:p-14 rounded-[3rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.3)] relative overflow-hidden text-center group border border-white/5">

              {/* Particle-like accents inside the dark card */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl opacity-50"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl opacity-50"></div>

              {/* Breathing Top-Border Accent (Neon Green) */}
              <motion.div
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-primary to-transparent"
              />

              <h2 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight">
                Start Your <span className="text-primary italic">Landmark Project</span> Today
              </h2>

              <p className="text-white/60 text-lg md:text-xl mb-10 max-w-xl mx-auto font-medium">
                Engineer your vision with AK Construction's premium precision.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                <button
                  onClick={() => navigate('/contact')}
                  className="relative px-12 py-5 bg-primary text-secondary font-black text-lg rounded-full shadow-[0_15px_40px_rgba(114,214,86,0.4)] hover:shadow-[0_20px_60px_rgba(114,214,86,0.6)] hover:translate-y-[-4px] transition-all duration-300 active:scale-95 group overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Let's Connect <Building2 size={20} />
                  </span>
                  <div className="absolute inset-0 bg-white/30 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12"></div>
                </button>

                <div className="flex items-center gap-4 text-white/40">
                  <span className="text-sm font-bold uppercase tracking-[0.3em] leading-none">Complimentary Consultation</span>
                </div>
              </div>

              {/* Minimal AK Stamp */}
              <div className="absolute -top-6 -left-6 text-7xl font-black text-white/[0.03] select-none pointer-events-none uppercase">
                AK
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutUsPage;
