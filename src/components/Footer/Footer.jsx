import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, ArrowUp, Phone, Mail, MapPin } from 'lucide-react';
import { Link as ScrollLink } from 'react-scroll';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import logo from '../../assets/logo.png';

const Footer = () => {
  const [showScroll, setShowScroll] = React.useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScroll(true);
      } else {
        setShowScroll(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (to) => {
    if (!isHomePage) {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(to);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  const navLinks = [
    { name: 'Home', to: '/', isRoute: true },
    { name: 'About', to: '/about', isRoute: true },
    { name: 'Projects', to: 'projects', isRoute: false },
    { name: 'Testimonials', to: 'testimonials', isRoute: false },
    { name: 'Contact', to: 'contact', isRoute: false },
  ];

  return (
    <footer className="bg-secondary text-white pt-20 pb-10">
      <div className="container mx-auto px-3 md:px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="lg:col-span-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start mb-6">
              <img src={logo} alt="AK Constructions" className="h-10 w-auto" />
              <span className="ml-3 font-bold text-xl tracking-tight text-white uppercase">
                AK Constructions
              </span>
            </div>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Excellence in construction, infrastructure, and real estate development. Building landmarks that stand the test of time since 2019.
            </p>
            <div className="flex justify-center md:justify-start space-x-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="bg-white/5 p-3 rounded-full hover:bg-primary hover:text-secondary transition-all duration-300 transform hover:scale-110"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-left">
            <h4 className="text-xl font-bold mb-6 border-l-4 border-primary pl-4 inline-block md:block">Quick Links</h4>
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  {link.isRoute ? (
                    <RouterLink
                      to={link.to}
                      className="text-slate-400 hover:text-primary transition-colors cursor-pointer"
                    >
                      {link.name}
                    </RouterLink>
                  ) : isHomePage ? (
                    <ScrollLink
                      to={link.to}
                      smooth={true}
                      duration={500}
                      offset={-90}
                      className="text-slate-400 hover:text-primary transition-colors cursor-pointer"
                    >
                      {link.name}
                    </ScrollLink>
                  ) : (
                    <button
                      onClick={() => handleNavClick(link.to)}
                      className="text-slate-400 hover:text-primary transition-colors cursor-pointer bg-transparent border-none p-0"
                    >
                      {link.name}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="text-center md:text-left">
            <h4 className="text-xl font-bold mb-6 border-l-4 border-primary pl-4 inline-block md:block">Our Services</h4>
            <ul className="space-y-4">
              {[
                "Residential Works",
                "Commercial Projects",
                "Infrastructure",
                "Renovations",
                "Interior Design",
                "Structural Engineering"
              ].map((item) => (
                <li key={item} className="text-slate-400">{item}</li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="text-center md:text-left">
            <h4 className="text-xl font-bold mb-6 border-l-4 border-primary pl-4 inline-block md:block">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start justify-center md:justify-start space-x-3 text-slate-400">
                <MapPin className="text-primary mt-1 shrink-0" size={20} />
                <span>97, AL. Usilampattai, Azagamanagari Post,<br />Sivagangai District – 630553</span>
              </li>
              <li className="flex items-center justify-center md:justify-start space-x-3 text-slate-400">
                <Phone className="text-primary shrink-0" size={20} />
                <div className="flex flex-col">
                  <a href="tel:+917373126061" className="hover:text-primary transition-colors duration-300">
                    +91 73731 26061
                  </a>
                  <a href="tel:+919750059401" className="hover:text-primary transition-colors duration-300">
                    +91 97500 59401
                  </a>
                </div>
              </li>
              <li className="flex items-center justify-center md:justify-start space-x-3 text-slate-400">
                <Mail className="text-primary shrink-0" size={20} />
                <a href="mailto:info@akconstructions.in" className="hover:text-primary transition-colors duration-300">
                  info@akconstructions.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm gap-4">
          <p className="text-center md:text-left">© 2026 AK Constructions. All rights reserved. Powered by <a href="https://mbwit.net" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-white transition-colors duration-300">MBW</a></p>
        </div>
      </div>

      {/* Scroll to Top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-8 right-8 bg-primary text-secondary p-4 rounded-full shadow-2xl shadow-primary/30 cursor-pointer hover:scale-110 active:scale-95 transition-all duration-300 z-40 hidden md:flex border-none outline-none ${showScroll ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
      >
        <ArrowUp size={24} />
      </button>
    </footer>
  );
};

export default Footer;
