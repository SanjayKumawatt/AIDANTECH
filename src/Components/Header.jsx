import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { name: 'home', path: '/' },
  {
    name: 'company',
    path: '#',
    dropdown: [
      { label: 'About Us', path: '/about' },
      { label: 'Why Choose Us', path: '/why-choose-us' },
      { label: 'FAQ', path: '/faq' }
    ]
  },
  
  {
    name: 'services',
    path: '#',
    dropdown: [
      { label: 'Advanced AI and ML Solutions', path: '/services/ai-ml' },
      { label: 'Robotic Process Automation (RPA)', path: '/services/rpa' },
      { label: 'Application Development', path: '/services/app-dev' },
      { label: 'Mobile App Development', path: '/services/mobile' },
      { label: 'Data Analytics and Insights', path: '/services/analytics' },
      { label: 'ETL (Extract, Transform, Load)', path: '/services/etl' },
    ]
  },
  {
    name: 'on demand solutions',
    path: '/ondemand',
   
  },
  { name: 'career', path: '/career' },
  { name: 'reach us', path: '/reach-us' }
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  // Handle sticky header on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-sm py-3' : 'bg-white py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Logo Section */}
        <Link to="/" className="flex items-center gap-3 group">
          {/* Stylized AS Mark - Matte Finish, No Glow */}
          <div className="relative flex items-center justify-center w-11 h-11 bg-[#E8363A] rounded-br-xl rounded-tl-xl overflow-hidden">
             {/* Simple geometric swirl illusion using CSS shapes (matte) */}
             <div className="absolute inset-0 bg-black/10 transform rotate-45 translate-x-3 -translate-y-3"></div>
             <span className="relative text-white font-black text-xl tracking-tighter">AS</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold leading-none text-gray-900 tracking-tight">
              AIDANTECH
            </span>
            <span className="text-[9px] text-gray-500 font-semibold tracking-widest mt-1">
              SOLUTIONS PRIVATE LIMITED
            </span>
          </div>
        </Link>

        {/* Desktop Navigation - Pill Shaped Wrapper */}
        <nav className="hidden lg:flex items-center border border-gray-200 rounded-full px-6 py-2.5 bg-gray-50/50">
          <ul className="flex items-center gap-8">
            {navItems.map((item, index) => (
              <li 
                key={index} 
                className="relative"
                onMouseEnter={() => setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  to={item.path}
                  className={`flex items-center gap-1 text-sm font-medium lowercase transition-colors duration-200 ${
                    location.pathname === item.path || activeDropdown === item.name
                      ? 'text-[#E8363A]'
                      : 'text-gray-700 hover:text-[#E8363A]'
                  }`}
                >
                  {item.name}
                  {item.dropdown && (
                    <ChevronDown className="w-3.5 h-3.5 mt-0.5" />
                  )}
                </Link>

                {/* Desktop Dropdown with Framer Motion (Matte White Card) */}
                {item.dropdown && (
                  <AnimatePresence>
                    {activeDropdown === item.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 top-full pt-4 w-64"
                      >
                        <div className="bg-white border border-gray-100 shadow-sm rounded-lg py-2 overflow-hidden">
                          {item.dropdown.map((dropItem, idx) => (
                            <Link
                              key={idx}
                              to={dropItem.path}
                              className="block px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-[#E8363A] transition-colors"
                            >
                              {dropItem.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden p-2 text-gray-600 hover:text-[#E8363A] transition-colors focus:outline-none"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1 max-h-[80vh] overflow-y-auto">
              {navItems.map((item, index) => (
                <div key={index} className="border-b border-gray-50 last:border-0">
                  {item.dropdown ? (
                    <div className="py-1">
                      <div className="flex items-center justify-between px-3 py-3 text-sm font-medium lowercase text-gray-800">
                        {item.name}
                      </div>
                      <div className="pl-6 pb-2 space-y-1">
                        {item.dropdown.map((dropItem, idx) => (
                          <Link
                            key={idx}
                            to={dropItem.path}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block px-3 py-2 text-sm text-gray-500 hover:text-[#E8363A]"
                          >
                            {dropItem.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-3 py-4 text-sm font-medium lowercase text-gray-800 hover:text-[#E8363A]"
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;