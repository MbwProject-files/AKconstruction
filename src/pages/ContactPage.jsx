import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  Send,
  ChevronRight,
  MessageSquare,
  Globe,
  Headphones,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  Loader2
} from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = React.useState({
    fullName: '',
    phone: '',
    email: '',
    projectType: 'Residential Villa',
    message: ''
  });
  const [status, setStatus] = React.useState('idle'); // idle, loading, success, error
  const [errorMessage, setErrorMessage] = React.useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const submissionData = {
        fullName: formData.fullName,
        phone: formData.phone,
        email: formData.email,
        message: `Project Type: ${formData.projectType}\n\nVision: ${formData.message}`
      };

      const response = await fetch('/api/send-mail.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submissionData),
      });

      const result = await response.json();

      if (result.status === 'success') {
        setStatus('success');
        setFormData({ fullName: '', phone: '', email: '', projectType: 'Residential Villa', message: '' });
      } else {
        setStatus('error');
        setErrorMessage(result.message || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('error');
      setErrorMessage('Could not connect to the server. Please check your internet connection.');
    }
  };

  const contactInfo = [
    // ... (rest of contactInfo array)
    {
      title: 'Our Headquarters',
      desc: 'Sivagangai District Locations',
      items: [
        '97, AL. Usilampattai, Azagamanagari Post, Sivagangai District – 630553',
        // '[One more address to be added]'
      ],
      icon: <MapPin size={32} />
    },
    {
      title: 'Direct Hotlines',
      desc: '24/7 Engineering Support',
      items: [
        '+91 73731 26061',
        '+91 97500 59401'
      ],
      icon: <Phone size={32} />
    },
    {
      title: 'Official Email',
      desc: 'Project Consultations',
      items: [
        'info@akconstructions.in',
        // 'support@akconstructions.in'
      ],
      icon: <Mail size={32} />
    }
  ];

  return (
    <div className="bg-white min-h-screen font-['Outfit'] pt-0 overflow-x-hidden">

      {/* SECTION 1: CINEMATIC HERO */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden bg-secondary">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-30"></div>
          <div className="absolute inset-0 bg-secondary/80"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Get In <span className="text-primary italic">Touch</span>
            </h1>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
            <div className="flex items-center justify-center gap-4 text-slate-300 font-bold uppercase tracking-widest text-xs">
              <span className="hover:text-primary transition-colors cursor-pointer">Home</span>
              <div className="w-8 h-[1px] bg-white/20"></div>
              <span className="text-primary">Contact Architecture</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: COMMUNICATION GRID */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactInfo.map((info, idx) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group p-10 rounded-[2.5rem] bg-white border border-slate-100 hover:border-primary/20 hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)] transition-all duration-500"
              >
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-secondary transition-all duration-500">
                  {info.icon}
                </div>
                <h3 className="text-2xl font-bold text-secondary mb-2">{info.title}</h3>
                <p className="text-primary font-bold text-[10px] uppercase tracking-widest mb-6">{info.desc}</p>
                <div className="space-y-4">
                  {info.items.map((item, i) => (
                    <div key={i} className="text-slate-500 font-medium text-sm leading-relaxed">
                      {item}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: STRATEGIC INQUIRY FORM */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="bg-white rounded-[4rem] shadow-[0_50px_100px_-30px_rgba(0,0,0,0.05)] overflow-hidden flex flex-col lg:flex-row shadow-2xl transition-all duration-500">
            {/* Form Side */}
            <div className="lg:w-3/5 p-12 md:p-20">
              <div className="mb-12">
                <span className="text-primary font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">Consultation Request</span>
                <h2 className="text-4xl md:text-5xl font-black text-secondary leading-tight italic">
                  Start Your <br /><span className="text-primary NOT-italic">Legacy</span> Project.
                </h2>
              </div>

              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-emerald-50 border border-emerald-100 rounded-[3rem] p-12 text-center"
                >
                  <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-emerald-200/50">
                    <CheckCircle size={40} />
                  </div>
                  <h4 className="text-3xl font-black text-emerald-900 mb-4 italic">Message Sent!</h4>
                  <p className="text-emerald-700/80 font-medium text-lg leading-relaxed mb-10">
                    Your vision has been successfully received. <br />Our engineering team will contact you within 24 hours.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="px-10 py-4 bg-emerald-600 text-white rounded-full font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200/50"
                  >
                    Send Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2 text-left">
                      <label className="text-[10px] font-black text-secondary uppercase tracking-widest ml-4">Full Name</label>
                      <input
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        type="text"
                        placeholder="John Doe"
                        className="w-full px-8 py-5 bg-slate-50 border border-slate-100 rounded-full focus:outline-none focus:border-primary transition-colors text-secondary font-medium"
                      />
                    </div>
                    <div className="space-y-2 text-left">
                      <label className="text-[10px] font-black text-secondary uppercase tracking-widest ml-4">Phone Number</label>
                      <input
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        type="tel"
                        placeholder="+91 00000 00000"
                        className="w-full px-8 py-5 bg-slate-50 border border-slate-100 rounded-full focus:outline-none focus:border-primary transition-colors text-secondary font-medium"
                      />
                    </div>
                  </div>

                  <div className="space-y-2 text-left text-left">
                    <label className="text-[10px] font-black text-secondary uppercase tracking-widest ml-4">Email Address</label>
                    <input
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      type="email"
                      placeholder="john@example.com"
                      className="w-full px-8 py-5 bg-slate-50 border border-slate-100 rounded-full focus:outline-none focus:border-primary transition-colors text-secondary font-medium"
                    />
                  </div>

                  <div className="space-y-2 text-left">
                    <label className="text-[10px] font-black text-secondary uppercase tracking-widest ml-4">Project Type</label>
                    <select
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-8 py-5 bg-slate-50 border border-slate-100 rounded-full focus:outline-none focus:border-primary transition-colors text-secondary font-medium appearance-none cursor-pointer"
                    >
                      <option>Residential Villa</option>
                      <option>Commercial Complex</option>
                      <option>Structural Renovation</option>
                      <option>Independent House</option>
                    </select>
                  </div>

                  <div className="space-y-2 text-left">
                    <label className="text-[10px] font-black text-secondary uppercase tracking-widest ml-4">Your Vision</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="4"
                      placeholder="Describe your requirement..."
                      className="w-full px-8 py-6 bg-slate-50 border border-slate-100 rounded-[2rem] focus:outline-none focus:border-primary transition-colors text-secondary font-medium resize-none shadow-inner"
                    ></textarea>
                  </div>

                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-rose-50 border border-rose-100 text-rose-600 px-6 py-4 rounded-2xl flex items-center gap-3"
                    >
                      <AlertCircle size={20} />
                      <span className="text-sm font-bold">{errorMessage}</span>
                    </motion.div>
                  )}

                  <button
                    disabled={status === 'loading'}
                    className={`flex items-center gap-4 px-12 py-6 bg-primary text-secondary font-black text-lg rounded-full shadow-[0_15px_40px_rgba(114,214,86,0.3)] transition-all duration-300 group active:scale-95 ${status === 'loading' ? 'opacity-70 cursor-not-allowed' : 'hover:scale-105'}`}
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="animate-spin" size={24} /> Sending...
                      </>
                    ) : (
                      <>
                        Send Inquiry <Send size={20} className="group-hover:translate-x-2 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Visual Side */}
            <div className="lg:w-2/5 bg-secondary p-12 md:p-20 flex flex-col justify-between relative overflow-hidden text-white">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px] opacity-30"></div>

              <div className="relative z-10">
                <Trophy className="text-primary mb-8" size={64} />
                <h4 className="text-3xl font-black italic mb-6">Expert <br />Guidance.</h4>
                <p className="text-white/40 font-medium leading-relaxed">
                  Our structural engineers and project managers are ready to assist you in every phase of development.
                </p>
              </div>

              <div className="relative z-10 p-8 bg-white/5 border border-white/10 rounded-[2rem] backdrop-blur-xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-secondary">
                    <Headphones size={20} />
                  </div>
                  <span className="font-bold text-sm tracking-tight text-white/80 italic">Support Excellence</span>
                </div>
                <p className="text-xs text-white/40 leading-relaxed font-medium capitalize">
                  "We don't just build structures; we build relationships grounded in engineering precision."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: INTERACTIVE LOCATION HUB (MAP PLACEHOLDER) */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-primary font-black uppercase tracking-widest text-xs">Our Location</span>
            <h2 className="text-4xl md:text-5xl font-black text-secondary italic mt-4">Visit Our <span className="text-primary">Studio</span></h2>
          </div>

          <div className="w-full h-[500px] bg-slate-100 rounded-[3rem] overflow-hidden relative group shadow-inner">
            {/* Live Google Maps Integration */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15724.84654526543!2d78.483478!3d9.832943!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00ef4e37f6a6b5%3A0x6a0a09a5a3a2a2a2!2sSivagangai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1712411600000!5m2!1sen!2sin"
              className="w-full h-full border-0 grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="AK Construction Location"
            ></iframe>

            {/* Address Overlay */}
            <div className="absolute bottom-8 left-8 right-8 lg:left-12 lg:right-auto lg:w-[400px]">
              <div className="bg-white p-8 rounded-[2rem] shadow-2xl border border-slate-100">
                <div className="flex items-center gap-3 text-primary font-black text-[10px] uppercase tracking-widest mb-4">
                  <MapPin size={16} /> Technical Headquarters
                </div>
                <p className="text-secondary font-black text-lg leading-tight mb-4">
                  Sivagangai District – 630553, Tamil Nadu.
                </p>
                {/* <button className="text-primary font-bold text-sm flex items-center gap-2 hover:gap-4 transition-all">
                  Get Directions <ArrowRight size={16} />
                </button> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: SWIFT RESPONSE ASSURANCE (SEPARATE ARCHITECTURAL BLOCK) */}
      <section className="py-32 bg-slate-50 relative overflow-hidden border-t border-slate-200/60">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center max-w-3xl mx-auto"
          >
            <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center text-primary mb-12 shadow-[0_10px_30px_rgba(114,214,86,0.15)]">
              <Clock size={40} />
            </div>

            <h3 className="text-4xl md:text-6xl font-black text-secondary italic leading-tight mb-8 tracking-tight">
              The <span className="text-primary NOT-italic underline decoration-primary/20 decoration-8 underline-offset-[12px]">24-Hour</span> <br />Engineering Response.
            </h3>

            <p className="text-slate-500 text-xl font-medium leading-relaxed mb-12 max-w-xl">
              We understand that your project cannot wait. Our team guarantees a structural feasibility response within 24 business hours.
            </p>

            <div className="flex items-center gap-4 py-4 px-10 bg-white shadow-[0_15px_40px_rgba(0,0,0,0.03)] border border-slate-100 rounded-full text-slate-400 font-bold text-[10px] uppercase tracking-[0.3em] italic">
              <ShieldCheck size={18} className="text-primary" /> Guaranteed Quality Support Excellence
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

// Simple Trophy for Section 3 (if not in imports)
const Trophy = ({ className, size }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>
    <path d="M4 22h16"></path>
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path>
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path>
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path>
  </svg>
);

export default ContactPage;
