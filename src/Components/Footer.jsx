import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="w-full bg-white border-t border-gray-100">
      
      {/* Top Section - Light Rose Background */}
      <div className="bg-rose-50/50 py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
          
          {/* Left Side: Logo & Company Name */}
          <div className="flex items-center gap-3">
            {/* Same Matte AS Logo from Header */}
            <div className="relative flex items-center justify-center w-12 h-12 bg-[#E8363A] rounded-br-xl rounded-tl-xl overflow-hidden">
              <div className="absolute inset-0 bg-black/10 transform rotate-45 translate-x-3 -translate-y-3"></div>
              <span className="relative text-white font-black text-xl tracking-tighter">AS</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-bold leading-none text-gray-900 tracking-tight">
                AIDANTECH
              </span>
              <span className="text-[10px] md:text-xs text-gray-500 font-bold tracking-widest mt-1">
                SOLUTIONS PRIVATE LIMITED
              </span>
            </div>
          </div>

          {/* Right Side: Honest Tagline & Subtext */}
          <div className="max-w-md md:text-right">
            <h3 className="text-xl md:text-2xl font-black text-gray-900 mb-3 leading-snug">
              Driving business excellence through intelligent IT solutions.
            </h3>
            <p className="text-sm text-gray-600 font-medium leading-relaxed">
              Engineering robust digital infrastructure to support the next era of scalable growth and innovation.
            </p>
          </div>

        </div>
      </div>

      {/* Bottom Nav Row & Copyright */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Left: Nav Links */}
          <div className="flex items-center gap-4 text-sm font-bold lowercase tracking-wide text-gray-700">
            <Link to="/" className="hover:text-[#E8363A] transition-colors duration-200">home</Link>
            <span className="text-gray-300">•</span>
            <Link to="/about" className="hover:text-[#E8363A] transition-colors duration-200">about</Link>
            <span className="text-gray-300">•</span>
            <Link to="/services" className="hover:text-[#E8363A] transition-colors duration-200">services</Link>
          </div>

          {/* Right: Legal & Privacy (Footer Only) */}
          <Link 
            to="/legal" 
            className="text-sm font-semibold text-gray-500 hover:text-[#E8363A] transition-colors duration-200"
          >
            Legal & Privacy
          </Link>
        </div>

        {/* Divider & Copyright Row */}
        <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-center md:justify-start">
          <p className="text-xs font-medium text-gray-400">
            © 2026 AIDANTECH SOLUTIONS PRIVATE LIMITED. All Rights Reserved.
          </p>
        </div>
      </div>

    </footer>
  );
};

export default Footer;