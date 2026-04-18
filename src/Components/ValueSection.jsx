import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const valuesData = [
  {
    title: 'Client-First Thinking',
    content: 'We prioritize understanding your operational bottlenecks before writing a single line of code. Our approach is deeply consultative, ensuring the software we build directly addresses your core business challenges with practical, scalable solutions rather than unnecessary complexity.'
  },
  {
    title: 'Ethical Foundation',
    content: 'Transparency is our default setting. We believe in setting realistic timelines, maintaining clear communication about technical constraints, and delivering solutions that uphold the highest standards of data integrity, security, and privacy for your business.'
  },
  {
    title: 'Collaborative Innovation',
    content: 'We don’t just work for you; we build with you. By fostering a culture of continuous feedback and agile iteration, we ensure the final product evolves alongside your rapidly changing business needs, never locking you into rigid, outdated architectures.'
  }
];

const ValuesSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* PART A: Our Values (Left & Right Split) */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 mb-24">
          
          {/* Left Side: Accordion */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex-1"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-10 tracking-tight">
              Our Values
            </h2>
            
            <div className="space-y-4">
              {valuesData.map((item, index) => (
                <div 
                  key={index} 
                  className={`border border-gray-200 rounded-2xl overflow-hidden transition-colors duration-300 ${
                    openIndex === index ? 'bg-gray-50 border-gray-300' : 'bg-white'
                  }`}
                >
                  <button
                    onClick={() => toggleAccordion(index)}
                    className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                  >
                    <span className={`text-lg font-bold transition-colors ${
                      openIndex === index ? 'text-[#E8363A]' : 'text-gray-900'
                    }`}>
                      {item.title}
                    </span>
                    <div className="text-gray-400">
                      {openIndex === index ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </div>
                  </button>
                  
                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 mt-2 pt-4">
                          {item.content}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Side: Statement, Image, 2-Col Text, CTA */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="flex-1 flex flex-col"
          >
            <h3 className="text-3xl font-extrabold text-gray-900 mb-8 leading-tight">
              Built on trust. <br /> Driven by purpose.
            </h3>

            {/* Added Image per your request */}
            <div className="w-full h-48 sm:h-64 rounded-2xl overflow-hidden mb-8 bg-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop" 
                alt="AIDANTECH Team Collaboration" 
                className="w-full h-full object-cover grayscale-[20%] mix-blend-multiply opacity-90"
              />
            </div>

            {/* Two Column Paragraphs */}
            <div className="flex flex-col sm:flex-row gap-6 mb-10">
              <div className="flex-1">
                <p className="text-sm text-gray-600 leading-relaxed">
                  <strong className="text-gray-900 block mb-1">Engineering Quality</strong>
                  Quality isn't an afterthought; it's engineered into our process from day one. Every line of code, architectural decision, and UI component is rigorously tested to ensure unparalleled stability and performance in real-world scenarios.
                </p>
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600 leading-relaxed">
                  <strong className="text-gray-900 block mb-1">Team & Culture</strong>
                  Beyond software, we are building a culture of continuous learning. We invest heavily in our team's growth, fostering an environment where technical excellence meets genuine empathy for the end-user experience.
                </p>
              </div>
            </div>

            {/* Matte CTA Button */}
            <div className="mt-auto items-start">
              <Link to="/about">
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group inline-flex items-center justify-between gap-4 px-2 py-2 pl-6 border border-gray-300 rounded-full bg-white hover:bg-gray-50 transition-colors"
                >
                  <span className="text-sm font-bold text-gray-800 uppercase tracking-wide">
                    Learn More
                  </span>
                  <div className="flex items-center justify-center w-8 h-8 bg-gray-900 rounded-full text-white group-hover:bg-black transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* PART B: Honest Startup Statement Card (Replacing Testimonial) */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full rounded-3xl overflow-hidden relative"
        >
          {/* Card Background - Rose to Purple Gradient (Matte) */}
          <div className="absolute inset-0 bg-gradient-to-r from-rose-50 to-purple-50 z-0"></div>
          
          {/* Subtle grid pattern overlay for texture without shine */}
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px] z-10"></div>

          <div className="relative z-20 px-6 py-16 md:py-24 max-w-4xl mx-auto text-center">
            {/* Minimalist Accent Line */}
            <div className="w-12 h-1 bg-[#E8363A] mx-auto mb-10 rounded-full"></div>
            
            <h4 className="text-2xl md:text-4xl lg:text-5xl font-black text-gray-900 leading-[1.3] tracking-tight mb-8">
              "We are not here to overpromise. We are here to build technology that genuinely works for the businesses that need it most."
            </h4>
            
            <p className="text-sm md:text-base font-bold text-gray-500 uppercase tracking-[0.2em]">
              - The AIDANTECH Team
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default ValuesSection;