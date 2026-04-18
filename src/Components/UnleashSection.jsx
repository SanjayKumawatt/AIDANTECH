import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';

const UnleashSection = () => {
  return (
    <section className="relative w-full py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Left Side Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex-1 flex flex-col items-start"
          >
            {/* Main Heading */}
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6 tracking-tight">
              Architecting the Future. <br />
              <span className="text-[#E8363A]">Engineering Success.</span>
            </h2>

            {/* Paragraph - Honest Startup Tone */}
            <p className="text-lg text-gray-600 mb-10 leading-relaxed max-w-xl">
              AIDANTECH is actively developing robust digital infrastructure that empowers businesses to scale without limits. We are building intelligent systems to transform complex operational challenges into streamlined, modern workflows.
            </p>

            {/* Rich Content Area - Forward Looking Blocks instead of fake stats */}
            <div className="flex flex-col sm:flex-row gap-8 mb-12 w-full max-w-xl">
              {/* Block 1 */}
              <div className="flex-1 bg-gray-50 border border-gray-100 p-6 rounded-2xl">
                <div className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center mb-4">
                  <Layers className="w-5 h-5 text-[#E8363A]" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Built for Tomorrow</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Designing scalable, cloud-ready architecture for ambitious teams preparing for their next phase of expansion.
                </p>
              </div>

              {/* Block 2 */}
              <div className="flex-1 bg-gray-50 border border-gray-100 p-6 rounded-2xl">
                <div className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center mb-4">
                  <Code2 className="w-5 h-5 text-[#E8363A]" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Customised Solutions</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Every application and platform we build is meticulously tailored to fit your exact operational requirements.
                </p>
              </div>
            </div>

            {/* CTA Button - Matte Outline with Dark Circle */}
            <Link to="/services">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group flex items-center justify-between gap-5 px-2 py-2 pl-6 border border-gray-300 rounded-full bg-white hover:bg-gray-50 transition-colors"
              >
                <span className="text-base font-semibold text-gray-800">
                  Explore Our Services
                </span>
                <div className="flex items-center justify-center w-10 h-10 bg-gray-900 rounded-full text-white group-hover:bg-black transition-colors">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </motion.button>
            </Link>
          </motion.div>

          {/* Right Side - Image Grid */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="flex-1 relative w-full mt-10 lg:mt-0"
          >
            {/* Main Big Image */}
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden bg-gray-100">
              {/* Soft Matte Gradient Overlay - NO GLOW */}
              <div className="absolute inset-0 bg-gradient-to-tr from-pink-200/50 to-purple-300/40 z-10 mix-blend-multiply"></div>
              
              <img 
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800" 
                alt="AIDANTECH Development Workspace" 
                className="absolute inset-0 w-full h-full object-cover z-0"
              />
            </div>

            {/* Secondary Floating Image (Added based on request for more images) */}
            <div className="absolute -bottom-8 -left-8 md:-bottom-12 md:-left-12 w-48 md:w-64 aspect-[4/3] rounded-2xl overflow-hidden border-8 border-white bg-gray-100 z-20 hidden sm:block">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-900/10 to-gray-900/30 z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400" 
                alt="Code and Engineering" 
                className="absolute inset-0 w-full h-full object-cover z-0"
              />
            </div>

            {/* Simple geometric accent behind the image (Matte finish, no shadow) */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-gray-50 rounded-full z-[-1]"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default UnleashSection;