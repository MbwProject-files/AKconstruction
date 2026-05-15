import React, { useState } from 'react';
import { Link as ScrollLink } from 'react-scroll';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Phone, MapPin, ChevronDown } from 'lucide-react';
import logo from '../../assets/logo.png';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';

  const navLinks = [
    { name: 'Home', to: '/', isRoute: true },
    { name: 'About', to: '/about', isRoute: true },
    {
      name: 'Projects',
      to: '',
      isRoute: true,
      submenu: [
        { name: 'Ongoing projects', to: '/projects/ongoing' },
        { name: 'Completed projects', to: '/projects/completed' }
      ]
    },
    { name: 'Testimonials', to: '/testimonials', isRoute: true },
    { name: 'Contact', to: '/contact', isRoute: true },
  ];

  const handleNavClick = (to, isRoute) => {
    if (isRoute) {
      setIsMobileMenuOpen(false);
      return;
    }

    if (!isHomePage) {
      navigate('/');
      // Small timeout to allow navigation before scrolling
      setTimeout(() => {
        const element = document.getElementById(to);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
    setIsMobileMenuOpen(false);
  };

  const NavItem = ({ link, className }) => {
    if (link.isRoute) {
      return (
        <RouterLink
          to={link.to}
          className={`${className} flex items-center gap-1`}
          onClick={() => setIsMobileMenuOpen(false)}
        >
          {link.name}
        </RouterLink>
      );
    }

    if (isHomePage) {
      return (
        <ScrollLink
          to={link.to}
          smooth={true}
          duration={500}
          offset={-90}
          className={`${className} flex items-center gap-1`}
          onClick={() => setIsMobileMenuOpen(false)}
        >
          {link.name}
        </ScrollLink>
      );
    }

    return (
      <button
        onClick={() => handleNavClick(link.to, false)}
        className={`${className} flex items-center gap-1 bg-transparent border-none text-left`}
      >
        {link.name}
      </button>
    );
  };

  return (
    <header
      className="fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-white shadow-sm py-2"
    >
      <div className="container mx-auto px-3 md:px-6 lg:px-12 flex justify-between items-center">
        <RouterLink to="/" className="flex items-center cursor-pointer">
          <img src={logo} alt="AK Constructions" className="h-16 md:h-20 w-auto" />
        </RouterLink>

        {/* Desktop Menu */}
        <nav className="hidden xl:flex absolute left-1/2 -translate-x-1/2 space-x-8">
          {navLinks.map((link) => (
            <div key={link.name} className="relative group flex items-center h-full">
              <NavItem
                link={link}
                className="font-medium cursor-pointer transition-colors duration-300 hover:text-primary text-secondary"
              />

              {link.submenu && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-xl rounded-xl border border-slate-100 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  {link.submenu.map((sub) => (
                    <div key={sub.name} className="block w-full">
                      <RouterLink
                        to={sub.to}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block px-4 py-2 text-sm font-medium text-secondary hover:bg-primary/5 hover:text-primary transition-colors cursor-pointer"
                      >
                        {sub.name}
                      </RouterLink>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Contact Info - Desktop */}
        <div className="hidden md:flex items-center space-x-6 lg:space-x-10">
          <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => window.open('tel:+917373126061')}>
            <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary transition-colors duration-300">
              <Phone className="text-primary group-hover:text-secondary transition-colors duration-300" size={18} />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-tighter">Call Us Anytime</span>
              <span className="text-xs font-bold text-secondary">+91 73731 26061</span>
            </div>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-secondary"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white absolute top-full left-0 w-full shadow-xl border-t border-slate-100 flex flex-col items-center p-6 space-y-4 animate-fade-in-down max-h-[80vh] overflow-y-auto">
          {navLinks.map((link) => (
            <div key={link.name} className="w-full flex flex-col items-center">
              <div className="w-full flex items-center py-2">
                <NavItem
                  link={link}
                  className="flex-1 text-secondary font-medium text-lg hover:text-primary transition-colors cursor-pointer"
                />
                {link.submenu && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveDropdown(activeDropdown === link.name ? null : link.name);
                    }}
                    className="p-2 ml-2 hover:bg-slate-50 rounded-lg transition-colors"
                  >
                    <ChevronDown
                      size={20}
                      className={`text-slate-400 transition-transform duration-300 ${activeDropdown === link.name ? 'rotate-180' : ''}`}
                    />
                  </button>
                )}
              </div>

              {link.submenu && activeDropdown === link.name && (
                <div className="w-full pl-6 flex flex-col items-center space-y-4 pb-2 animate-fade-in">
                  {link.submenu.map((sub) => (
                    <div key={sub.name} className="w-full flex justify-center">
                      <RouterLink
                        to={sub.to}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-slate-500 font-medium text-base hover:text-primary transition-colors cursor-pointer"
                      >
                        {sub.name}
                      </RouterLink>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="w-full pt-8 mt-8 border-t border-slate-100 flex flex-col items-center space-y-6">
            <div className="flex items-center space-x-3 text-center">
              <MapPin className="text-primary flex-shrink-0" size={20} />
              <span className="text-secondary font-medium text-sm">AK Constructions, Region Hub, India</span>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="text-primary flex-shrink-0" size={20} />
              <span className="text-secondary font-bold text-lg">+91 73731 26061</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
