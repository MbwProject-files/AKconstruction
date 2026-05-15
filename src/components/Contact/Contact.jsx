import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      // In development, the API needs to be accessible. 
      // After build, the public/api/send-mail.php will be at api/send-mail.php
      const response = await fetch('./api/send-mail.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.status === 'success') {
        setStatus('success');
        setFormData({ fullName: '', phone: '', email: '', message: '' });
      } else {
        setStatus('error');
        setErrorMessage(result.message || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('error');
      setErrorMessage('Could not connect to the server. Please check your internet connection and try again.');
    }
  };

  return (
    <section id="contact" className="section-padding bg-white mb-6">
      <div className="container mx-auto px-3 md:px-6 lg:px-12">
        <div className="bg-secondary rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          {/* Contact Info */}
          <div className="lg:w-2/5 bg-primary p-12 md:p-16 flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-bold text-secondary mb-8">Get In Touch</h2>
              <p className="text-secondary/80 mb-12 text-lg">
                Have a project in mind? Let's build something great together. Reach out to us for a free consultation.
              </p>

              <div className="space-y-8">
                <div className="flex items-center space-x-6 group">
                  <div className="bg-secondary/10 p-4 rounded-xl group-hover:bg-secondary group-hover:text-primary transition-all duration-300">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-secondary/60 text-sm uppercase font-bold tracking-widest">Phone</p>
                    <div className="flex flex-col">
                      <a href="tel:+917373126061" className="text-secondary font-bold text-xl font-mono hover:text-secondary/70 transition-colors">
                        +91 73731 26061
                      </a>
                      <a href="tel:+919750059401" className="text-secondary font-bold text-xl font-mono hover:text-secondary/70 transition-colors">
                        +91 97500 59401
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-6 group">
                  <div className="bg-secondary/10 p-4 rounded-xl group-hover:bg-secondary group-hover:text-primary transition-all duration-300">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-secondary/60 text-sm uppercase font-bold tracking-widest">Email</p>
                    <a href="mailto:info@akconstructions.in" className="text-secondary font-bold text-xl hover:text-secondary/70 transition-colors">
                      info@akconstructions.in
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-6 group">
                  <div className="bg-secondary/10 p-4 rounded-xl group-hover:bg-secondary group-hover:text-primary transition-all duration-300">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-secondary/60 text-sm uppercase font-bold tracking-widest">Address</p>
                    <p className="text-secondary font-bold text-xl">97, AL. Usilampattai, Azagamanagari Post,<br />Sivagangai – 630553</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-secondary/10">
              <p className="text-secondary font-semibold italic">"Quality is our foundation."</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:w-3/5 p-12 md:p-16 bg-white flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-secondary mb-8">Send Us a Message</h3>

            {status === 'success' ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center animate-fade-in">
                <div className="bg-emerald-100 text-emerald-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={32} />
                </div>
                <h4 className="text-xl font-bold text-emerald-900 mb-2">Message Sent!</h4>
                <p className="text-emerald-700 mb-8">Thank you for reaching out. We'll get back to you shortly.</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="text-emerald-600 font-bold hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-500 uppercase tracking-wider">Full Name</label>
                    <input
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      type="text"
                      placeholder="John Doe"
                      className="w-full bg-slate-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-primary outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-500 uppercase tracking-wider">Phone</label>
                    <input
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      type="tel"
                      placeholder="+91"
                      className="w-full bg-slate-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-primary outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
                  <input
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    type="email"
                    placeholder="john@example.com"
                    className="w-full bg-slate-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-primary outline-none transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-500 uppercase tracking-wider">Your Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="4"
                    placeholder="Tell us about your project..."
                    className="w-full bg-slate-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-primary outline-none transition-all resize-none"
                  ></textarea>
                </div>

                {status === 'error' && (
                  <div className="bg-rose-50 border border-rose-100 text-rose-600 px-4 py-3 rounded-xl flex items-center gap-3 animate-shake">
                    <AlertCircle size={20} />
                    <span className="text-sm font-medium">{errorMessage}</span>
                  </div>
                )}

                <button
                  disabled={status === 'loading'}
                  className={`btn-primary w-full flex items-center justify-center space-x-3 py-4 shadow-xl transition-all duration-300 ${status === 'loading' ? 'opacity-70 cursor-not-allowed' : 'shadow-primary/20'}`}
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={20} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
