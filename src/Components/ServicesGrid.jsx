// UPDATED - ServicesGrid.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    number: '01',
    title: 'AI & ML Engine',
    description: 'The cognitive core of the platform. Continuously processes historical and real-time operational data to automate complex reasoning, predict bottlenecks, and execute intelligent, autonomous decision-making at scale.',
    tagline: 'Predictive Cognitive Core',
    path: '/services/ai-ml'
  },
  {
    number: '02',
    title: 'RPA Workforce',
    description: 'A scalable fleet of background automation scripts that seamlessly interact with legacy systems and third-party APIs. Eliminates manual data entry and executes repetitive, high-volume tasks with zero error.',
    tagline: 'Autonomous Task Execution',
    path: '/services/rpa'
  },
  {
    number: '03',
    title: 'Application Layer',
    description: 'A highly customizable, cloud-native operational dashboard. Provides your team with secure, role-based access to manage workflows, monitor system health, and interface with the underlying automation engines.',
    tagline: 'Centralized Control Hub',
    path: '/services/app-dev'
  },
  {
    number: '04',
    title: 'Mobile Interface',
    description: 'Full platform accessibility from any device. A frictionless cross-platform mobile ecosystem that allows your management team to approve workflows, track data pipelines, and monitor AI insights on the go.',
    tagline: 'On-The-Go Operations',
    path: '/services/mobile'
  },
  {
    number: '05',
    title: 'Data Intelligence',
    description: 'Transforms fragmented data sets into unified, actionable visualization boards. By processing massive operational inputs, this module reveals hidden business patterns and suggests immediate optimization strategies.',
    tagline: 'Actionable Business Metrics',
    path: '/services/analytics'
  },
  {
    number: '06',
    title: 'ETL Pipeline',
    description: 'The foundational data ingestion module. Secure, high-throughput architecture that automatically extracts information from your isolated CRMs, cleanses the structural formats, and loads it into the AIDAN central nervous system.',
    tagline: 'Automated Data Sync',
    path: '/services/etl'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.6, 
      ease: "easeOut" 
    } 
  }
};

const ServicesGrid = () => {
  return (
    <section className="w-full py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16 max-w-2xl">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4"
          >
            Platform Modules
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-gray-600 font-medium"
          >
            AIDAN is composed of six deeply integrated modules. Powerful as standalone components, transformative when unified into a single operational brain.
          </motion.p>
        </div>

        {/* Services Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div key={index} variants={cardVariants} className="h-full">
              <Link 
                to={service.path}
                className="group flex flex-col h-full p-8 rounded-2xl bg-rose-50/50 border border-rose-100 hover:border-[#E8363A] transition-all duration-300 hover:-translate-y-2 relative overflow-hidden focus:outline-none focus:ring-2 focus:ring-[#E8363A] focus:ring-offset-2"
              >
                {/* Top Row: Icon */}
                <div className="flex justify-end mb-6">
                  <div className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center group-hover:bg-[#E8363A] group-hover:border-[#E8363A] group-hover:text-white text-gray-400 transition-colors duration-300">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>

                {/* Middle Row: Title & Description */}
                <div className="flex-grow mb-12">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 leading-snug pr-4 group-hover:text-[#E8363A] transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Bottom Row: Number & Tagline */}
                <div className="flex items-end justify-between mt-auto">
                  <span className="text-5xl font-black text-[#E8363A] opacity-90 leading-none tracking-tighter">
                    {service.number}
                  </span>
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider text-right max-w-[120px] leading-tight">
                    {service.tagline}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default ServicesGrid;