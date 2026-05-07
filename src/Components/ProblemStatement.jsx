// NEW COMPONENT - ProblemStatement.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowRightLeft, Database, LayoutDashboard } from 'lucide-react';

const ProblemStatement = () => {
  return (
    <section className="w-full bg-white py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Side - Visual Representation of "The Problem" */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Central Hub (Broken) */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-gray-100 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center z-10">
                <AlertCircle className="w-8 h-8 text-gray-400" />
              </div>

              {/* Floating Tool Nodes (Matte Style) */}
              <div className="absolute top-10 left-10 w-16 h-16 bg-white border border-gray-200 shadow-sm rounded-xl flex items-center justify-center animate-[bounce_4s_infinite]">
                <Database className="w-6 h-6 text-gray-600" />
              </div>
              <div className="absolute top-20 right-10 w-16 h-16 bg-white border border-gray-200 shadow-sm rounded-xl flex items-center justify-center animate-[bounce_5s_infinite_reverse]">
                <LayoutDashboard className="w-6 h-6 text-gray-600" />
              </div>
              <div className="absolute bottom-16 left-20 w-16 h-16 bg-white border border-gray-200 shadow-sm rounded-xl flex items-center justify-center animate-[bounce_6s_infinite]">
                <ArrowRightLeft className="w-6 h-6 text-gray-600" />
              </div>

              {/* Connecting Lines (Tangled/Broken representation) */}
              <svg className="absolute inset-0 w-full h-full text-gray-200" style={{ zIndex: 0 }}>
                <path d="M 120 120 Q 200 150 250 250" fill="transparent" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
                <path d="M 300 100 Q 250 180 200 220" fill="transparent" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
                <path d="M 150 300 Q 220 280 260 220" fill="transparent" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
              </svg>
            </div>
          </motion.div>

          {/* Right Side - Problem Copy */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="w-full lg:w-1/2"
          >
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
              Your Business Runs on <br />
              <span className="text-[#E8363A]">10+ Disconnected Tools.</span>
            </h2>
            
            <p className="text-lg text-gray-600 font-medium leading-relaxed mb-6">
              Businesses waste hundreds of hours every month on manual data entry, constant context-switching between CRMs, spreadsheets, helpdesks, and communication platforms. Every new tool you add creates a new data silo and slows your team down.
            </p>
            
            <p className="text-lg text-gray-600 font-medium leading-relaxed">
              <strong className="text-gray-900 font-bold">AIDAN is built to eliminate this chaos.</strong> We are replacing fragmented tech stacks with a single, intelligent operational layer that talks to your entire business ecosystem seamlessly.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ProblemStatement;