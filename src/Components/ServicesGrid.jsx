import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    number: '01',
    title: 'Advanced AI & ML Solutions',
    description: 'Engineering intelligent systems designed to automate complex reasoning and optimize operational decision-making at scale.',
    tagline: 'Elevating intelligence, powering decisions',
    path: '/services/ai-ml'
  },
  {
    number: '02',
    title: 'Robotic Process Automation (RPA)',
    description: 'Architecting digital workforces aimed at eliminating repetitive tasks and streamlining enterprise workflows for maximum output.',
    tagline: 'Designed to unlock efficiency',
    path: '/services/rpa'
  },
  {
    number: '03',
    title: 'Application Development',
    description: 'Crafting robust, cloud-native web applications engineered for high performance, security, and seamless user experiences.',
    tagline: "Built for tomorrow's users",
    path: '/services/app-dev'
  },
  {
    number: '04',
    title: 'Mobile App Development',
    description: 'Developing intuitive, cross-platform mobile ecosystems focused on deep engagement and frictionless accessibility.',
    tagline: "Tomorrow's apps, being built today",
    path: '/services/mobile'
  },
  {
    number: '05',
    title: 'Data Analytics & Insights',
    description: 'Building robust data infrastructures to process massive datasets and reveal actionable business patterns for future growth.',
    tagline: 'Turning data into direction',
    path: '/services/analytics'
  },
  {
    number: '06',
    title: 'ETL (Extract, Transform, Load)',
    description: 'Designing secure, high-throughput data migration pipelines to ensure structural integrity across disparate platforms.',
    tagline: 'Your data pipeline, reimagined',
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
            What We Are Building
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-gray-600 font-medium"
          >
            Developing scalable foundations for the next generation of digital enterprise.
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