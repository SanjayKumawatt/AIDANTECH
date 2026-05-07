// NEW COMPONENT - ProductIntro.jsx
// Insert this right below your Hero section in your Home/Index page.

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Cpu, Layers } from 'lucide-react';

const ProductIntro = () => {
  return (
    <section className="w-full bg-gray-50 border-y border-gray-200 py-16 md:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Left Content - Intro & Copy */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex-1 lg:max-w-2xl"
          >
            {/* MVP Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-50 border border-red-100 rounded-full mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E8363A] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E8363A]"></span>
              </span>
              <span className="text-[11px] font-bold text-[#E8363A] tracking-widest uppercase">
                MVP • Active Development
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
              AIDAN - The Intelligent Business Automation Platform
            </h2>
            
            <p className="text-lg md:text-xl text-gray-600 font-medium leading-relaxed border-l-4 border-[#E8363A] pl-5">
              Stop stitching together fragmented software. AIDAN provides a centralized operational brain that autonomously executes complex, multi-step workflows across your entire organization. <br/><br/>
              <strong className="text-gray-900 font-bold">One platform. Every workflow. Zero manual overhead.</strong>
            </p>
          </motion.div>

          {/* Right Content - Architecture Pillars (Makes it look feature-heavy) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="w-full lg:w-auto flex flex-col sm:flex-row lg:flex-col gap-4"
          >
            {/* Pillar 1 */}
            <div className="flex items-center gap-4 bg-white px-6 py-4 rounded-xl border border-gray-200 shadow-sm w-full lg:w-72">
              <div className="flex-shrink-0 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-700">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">Cloud-Native Core</h4>
                <p className="text-xs text-gray-500 mt-0.5">Scalable multitenant architecture</p>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="flex items-center gap-4 bg-white px-6 py-4 rounded-xl border border-gray-200 shadow-sm w-full lg:w-72">
              <div className="flex-shrink-0 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-700">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">API-First Logic</h4>
                <p className="text-xs text-gray-500 mt-0.5">Seamless third-party integrations</p>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="flex items-center gap-4 bg-white px-6 py-4 rounded-xl border border-gray-200 shadow-sm w-full lg:w-72">
              <div className="flex-shrink-0 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-700">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">Enterprise Security</h4>
                <p className="text-xs text-gray-500 mt-0.5">End-to-end data encryption</p>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProductIntro;