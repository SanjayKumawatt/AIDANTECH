import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    number: '01',
    title: 'Advanced AI & ML Solutions',
    description: 'We are building AI and machine learning capabilities designed to help businesses make faster, smarter decisions. From predictive models to intelligent automation, the goal is actionable intelligence that integrates smoothly into your future workflows.',
    path: '/services/ai-ml'
  },
  {
    number: '02',
    title: 'Robotic Process Automation (RPA)',
    description: "Repetitive work costs businesses more than they realise. AIDANTECH's RPA solutions will be designed to automate rule-based tasks so your team can focus on what matters. We are engineering these workflows to be resilient, manageable, and highly transparent.",
    path: '/services/rpa'
  },
  {
    number: '03',
    title: 'Application Development',
    description: 'We are developing custom applications built around how your business actually works - not generic software that forces you to adapt. Our architecture is intended to be cloud-native, highly secure, and exceptionally scalable from day one.',
    path: '/services/app-dev'
  },
  {
    number: '04',
    title: 'Mobile App Development',
    description: 'Mobile-first is not optional anymore. We are building mobile solutions designed to work reliably, look clean, and scale with demand. The focus will be on creating frictionless, intuitive experiences across all major devices and platforms.',
    path: '/services/mobile'
  },
  {
    number: '05',
    title: 'Data Analytics & Insights',
    description: 'Raw data is only valuable when it tells you something useful. We are building analytics services designed to surface the insights that drive real decisions. Our processing systems will be geared toward accuracy, speed, and clear visualization.',
    path: '/services/analytics'
  },
  {
    number: '06',
    title: 'ETL (Extract, Transform, Load)',
    description: 'Moving data between systems cleanly is harder than it looks. Our ETL solutions will be designed to make data pipelines reliable and maintainable. We are building robust integration layers to ensure your information architecture remains entirely connected.',
    path: '/services/etl'
  }
];

const ServicesOverview = () => {
  // Animation Variants
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  return (
    <div className="w-full bg-white font-sans text-gray-900 pt-24 pb-0">
      
      {/* SECTION 1: Opening */}
      <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariant}
            className="flex-1 max-w-2xl"
          >
            <div className="w-12 h-1.5 bg-[#E8363A] mb-8 rounded-full"></div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.15] tracking-tight mb-8">
              Technology Built <br className="hidden lg:block" />
              <span className="text-gray-400">Around Your Business</span>
            </h1>
            
            <div className="space-y-6 text-lg md:text-xl text-gray-600 font-medium leading-relaxed">
              <p>
                AIDANTECH is actively engineering digital infrastructure designed to solve real operational bottlenecks. Our services are being built to ensure your business has the precise tools it needs to scale efficiently.
              </p>
              <p>
                We do not believe in forcing arbitrary technology onto complex workflows. Everything we are designing is intended to integrate seamlessly and deliver measurable clarity.
              </p>
            </div>
          </motion.div>

          {/* Premium Matte Image */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 w-full"
          >
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden bg-gray-100 border border-gray-200">
              <div className="absolute inset-0 bg-gray-900/10 mix-blend-multiply z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1000&auto=format&fit=crop" 
                alt="Technology Architecture Planning" 
                className="absolute inset-0 w-full h-full object-cover z-0 grayscale-[10%]"
              />
            </div>
          </motion.div>

        </div>
      </section>

      {/* SECTION 2: Services Grid (Expanded) */}
      <section className="w-full bg-white mb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div key={index} variants={fadeUpVariant} className="h-full">
              <Link 
                to={service.path}
                className="group flex flex-col h-full p-8 md:p-10 bg-rose-50/40 border border-rose-100 rounded-2xl hover:border-[#E8363A] transition-all duration-300 hover:-translate-y-2 relative overflow-hidden focus:outline-none focus:ring-2 focus:ring-[#E8363A] focus:ring-offset-2"
              >
                
                {/* Number & Icon Row */}
                <div className="flex items-center justify-between mb-8">
                  <span className="text-4xl font-black text-[#E8363A] opacity-90 leading-none tracking-tighter">
                    {service.number}
                  </span>
                  <div className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center group-hover:bg-[#E8363A] group-hover:border-[#E8363A] group-hover:text-white text-gray-400 transition-colors duration-300">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>

                {/* Title & Description */}
                <div className="flex-grow">
                  <h3 className="text-2xl font-extrabold text-gray-900 mb-4 leading-snug group-hover:text-[#E8363A] transition-colors duration-300 pr-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm md:text-base leading-relaxed font-medium">
                    {service.description}
                  </p>
                </div>
                
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* SECTION 3: Bottom Minimal Image Banner (To add visual weight) */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="w-full bg-gray-50 border-t border-gray-100 py-20 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 flex flex-col items-center">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 tracking-tight">
            Ready to explore specific solutions?
          </h2>
          <p className="text-lg text-gray-600 font-medium mb-10 max-w-2xl">
            We are structuring our technology stacks to ensure every piece of software we write is a strategic asset for your business. Let's discuss your requirements.
          </p>
          <Link to="/reach-us">
            <button className="group flex items-center justify-between gap-5 px-2 py-2 pl-6 border border-gray-300 rounded-full bg-white hover:bg-gray-100 transition-colors">
              <span className="text-base font-bold text-gray-800">Reach Out to Our Team</span>
              <div className="flex items-center justify-center w-10 h-10 bg-gray-900 rounded-full text-white group-hover:bg-black transition-colors">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </button>
          </Link>
        </div>
      </motion.section>

    </div>
  );
};

export default ServicesOverview;