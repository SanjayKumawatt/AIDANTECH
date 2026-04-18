import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const CtaSection = () => {
  return (
    <section className="w-full py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dark Matte CTA Card */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full bg-gray-900 rounded-[3rem] p-10 md:p-16 lg:p-24 flex flex-col items-center text-center relative overflow-hidden"
        >
          {/* Subtle dotted texture overlay - Completely matte, no glow */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"></div>

          <div className="relative z-10 max-w-3xl mx-auto">
            {/* Heading */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 tracking-tight leading-[1.1]">
              Ready to Engineer Your <br />
              <span className="text-[#E8363A]">Next Phase of Growth?</span>
            </h2>

            {/* Paragraph - Honest Startup Tone */}
            <p className="text-lg md:text-xl text-gray-400 mb-12 leading-relaxed font-medium">
              Partner with AIDANTECH to build intelligent, scalable digital infrastructure. We don't overpromise-we deliver robust technology designed specifically for your operational realities.
            </p>

            {/* Buttons Container */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              
              {/* Primary CTA - Solid White Matte with Red Circle */}
              <Link to="/reach-us">
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group flex items-center justify-between gap-6 px-2 py-2 pl-6 rounded-full bg-white transition-colors"
                >
                  <span className="text-base font-bold text-gray-900">
                    Start a Conversation
                  </span>
                  <div className="flex items-center justify-center w-12 h-12 bg-[#E8363A] rounded-full text-white transition-colors">
                    <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                  </div>
                </motion.button>
              </Link>

              {/* Secondary CTA - Dark Outline */}
              <Link to="/services">
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group flex items-center justify-center gap-3 px-8 py-4 rounded-full border border-gray-700 text-white hover:bg-gray-800 hover:border-gray-600 transition-colors"
                >
                  <Mail className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                  <span className="text-base font-semibold">
                    Email Our Team
                  </span>
                </motion.button>
              </Link>

            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default CtaSection;