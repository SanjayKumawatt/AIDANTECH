import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative w-full pt-28 md:pt-30 bg-white overflow-hidden flex flex-col items-center">
      {/* Top Content Container */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-4 flex flex-col md:flex-row items-start justify-between gap-12 lg:gap-10">
        
        {/* Left Side Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex-1 flex flex-col items-start"
        >
          {/* Pill Badge */}
          <motion.div 
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            className="flex items-center gap-2 bg-gray-100 px-4 py-1.5 rounded-full mb-8"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-gray-500"></div>
            <span className="text-xs font-semibold text-gray-600 tracking-wider uppercase">
              Shaping Tomorrow's Technology
            </span>
          </motion.div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-[1.1] tracking-tight mb-10">
            Where Intelligence  
            <span className="bg-gradient-to-r from-[#E8363A] to-[#9B59B6] bg-clip-text text-transparent">
              <span> </span> Meets Innovation
            </span>
          </h1>

          {/* CTA Button - Matte, No Glow, Outline + Black Circle with ArrowUpRight */}
          <Link to="/reach-us">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group flex items-center justify-between gap-5 px-2 py-2 pl-6 border border-gray-300 rounded-full bg-white hover:bg-gray-50 transition-colors"
            >
              <span className="text-base font-semibold text-gray-800">
                Discover What We're Building
              </span>
              <div className="flex items-center justify-center w-10 h-10 bg-gray-900 rounded-full text-white group-hover:bg-black transition-colors">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </motion.button>
          </Link>
        </motion.div>

        {/* Right Side Content */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="flex-1 md:mt-24 lg:mt-32"
        >
          {/* Right Paragraph - Forward Looking, Honest Startup Tone */}
          <div className="border-l-2 border-gray-200 pl-6 py-2">
            <p className="text-base md:text-lg text-gray-600 font-medium leading-relaxed">
              AIDANTECH is actively engineering scalable, intelligent IT infrastructure for the next generation of business. We are building systems to ensure advanced technology is accessible and actionable for every ambitious team ready to grow.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Bottom Image Banner with Arch Cutout */}
      <motion.div 
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full mt-20 md:mt-20"
      >
        <div className="relative w-full h-64 md:h-96 overflow-hidden">
          
          {/* White arch overlay at top of image */}
          <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-20">
            <svg 
              viewBox="0 0 1200 120" 
              preserveAspectRatio="none" 
              className="w-full h-16 md:h-24"
            >
              <path 
                d="M0,0 L500,0 Q600,120 700,0 L1200,0 Z" 
                fill="white" 
              />
            </svg>
          </div>

          {/* Soft Pink/Purple Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-pink-200/40 to-purple-200/40 z-10 mix-blend-multiply"></div>
          
          {/* Real workspace image */}
          <img 
            src="https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=1400" 
            alt="AIDANTECH Workspace" 
            className="absolute inset-0 w-full h-full object-cover z-0"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;