import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Building2, Target, Briefcase } from 'lucide-react';

// Massive Data Object for all 6 Services
const servicesData = {
  'ai-ml': {
    title: 'Advanced AI & ML Solutions',
    tagline: 'Elevating intelligence, powering decisions.',
    heroImage: 'https://plus.unsplash.com/premium_vector-1704297953235-1d4141e2c264?q=80&w=836&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    section2Image: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?w=800&auto=format&fit=crop',
    whatDescription: 'We are actively building artificial intelligence and machine learning architectures designed to help modern businesses process complex reasoning at scale. Rather than jumping on hype trains, our focus is entirely on engineering models that turn raw data into highly actionable, operational intelligence for your team.',
    capabilities: [
      'Designing predictive modeling systems for accurate forecasting',
      'Developing Natural Language Processing (NLP) engines for automation',
      'Architecting intelligent decision-support frameworks'
    ],
    whoDescription: [
      { title: 'Scaling Enterprises', desc: 'Aimed at large teams needing to automate complex reasoning and reduce manual cognitive load.' },
      { title: 'Data-Heavy Startups', desc: 'Designed for high-growth tech companies looking to build a moat around their proprietary data.' },
      { title: 'Legacy Transformers', desc: 'Built for traditional businesses transitioning into data-driven, intelligent operational models.' }
    ]
  },
  'rpa': {
    title: 'Robotic Process Automation',
    tagline: 'Designed to unlock unprecedented efficiency.',
    heroImage: 'https://plus.unsplash.com/premium_vector-1726335456056-42b6c2f9d11d?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    section2Image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop',
    whatDescription: 'Repetitive, rule-based work costs growing businesses far more than they realise. AIDANTECH is engineering RPA solutions intended to seamlessly bridge the gap between your disparate software systems. We are building digital workforces that handle the manual data entry, so your human team can focus on strategic growth.',
    capabilities: [
      'Engineering resilient, rule-based workflow automations',
      'Building secure bridges between legacy systems and modern APIs',
      'Designing transparent audit trails for automated processes'
    ],
    whoDescription: [
      { title: 'Operations Teams', desc: 'Designed for departments drowning in repetitive data transfer and manual synchronization.' },
      { title: 'Finance Departments', desc: 'Aimed at teams managing heavy invoice processing, reconciliation, and reporting.' },
      { title: 'HR & Administration', desc: 'Built to automate employee onboarding, payroll pipelines, and compliance tracking.' }
    ]
  },
  'app-dev': {
    title: 'Application Development',
    tagline: "Built for tomorrow's users and scale.",
    heroImage: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&auto=format&fit=crop',
    section2Image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop',
    whatDescription: 'We are developing custom, cloud-native web applications built strictly around how your business actually functions. We do not believe in forcing you to adapt to generic software. Our infrastructure is being designed for maximum security, zero-downtime deployments, and highly responsive user interfaces.',
    capabilities: [
      'Architecting scalable, cloud-native backend infrastructure',
      'Building performant, highly responsive frontend interfaces',
      'Designing secure API ecosystems and microservices'
    ],
    whoDescription: [
      { title: 'Platform Creators', desc: 'Designed for founders and teams building SaaS platforms from the ground up.' },
      { title: 'Digital-First Brands', desc: 'Aimed at companies requiring bespoke web experiences to stand out in crowded markets.' },
      { title: 'Legacy Upgraders', desc: 'Built for businesses needing to modernize their outdated internal software tools.' }
    ]
  },
  'mobile': {
    title: 'Mobile App Development',
    tagline: "Tomorrow's applications, being built today.",
    heroImage: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&auto=format&fit=crop',
    section2Image: 'https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?w=800&auto=format&fit=crop',
    whatDescription: 'A mobile-first approach is no longer optional. We are engineering mobile ecosystems designed to perform flawlessly under heavy loads. Whether native or cross-platform, our focus is on building frictionless, intuitive applications that your users will actually want to keep on their devices.',
    capabilities: [
      'Developing cross-platform ecosystems for iOS and Android',
      'Engineering high-performance native modules and device integrations',
      'Architecting offline-first capabilities for unreliable networks'
    ],
    whoDescription: [
      { title: 'Consumer Brands', desc: 'Aimed at B2C companies looking to deepen customer engagement through mobile.' },
      { title: 'B2B Field Teams', desc: 'Designed for logistics or sales teams needing robust, on-the-go data access.' },
      { title: 'Service Platforms', desc: 'Built for marketplace models requiring seamless two-sided mobile interactions.' }
    ]
  },
  'analytics': {
    title: 'Data Analytics & Insights',
    tagline: 'Turning raw data into strategic direction.',
    heroImage: 'https://plus.unsplash.com/premium_photo-1682126196145-d23f2022a8dd?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    section2Image: 'https://images.unsplash.com/photo-1542744173-05336fcc7ad4?q=80&w=802&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    whatDescription: 'Collecting data is easy; extracting truth from it is difficult. AIDANTECH is building analytics architectures designed to surface the exact insights needed to drive real business decisions. We are engineering dashboards that cut through the noise and highlight operational realities in real-time.',
    capabilities: [
      'Building real-time tracking and visualization dashboards',
      'Architecting centralized data warehousing solutions',
      'Designing automated reporting pipelines for stakeholders'
    ],
    whoDescription: [
      { title: 'E-commerce Platforms', desc: 'Designed to track user journeys, cart abandonment, and inventory forecasting.' },
      { title: 'Supply Chain Managers', desc: 'Aimed at teams needing deep visibility into logistics and bottleneck identification.' },
      { title: 'Financial Planners', desc: 'Built for departments requiring accurate historical data to project future trends.' }
    ]
  },
  'etl': {
    title: 'ETL (Extract, Transform, Load)',
    tagline: 'Your data pipeline, entirely reimagined.',
    heroImage: 'https://plus.unsplash.com/premium_photo-1661715626413-97025519e975?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    section2Image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&auto=format&fit=crop',
    whatDescription: 'Moving massive datasets between systems without losing structural integrity is a critical challenge. We are engineering secure, high-throughput ETL pipelines designed to make data migration predictable and maintainable. Our focus is on ensuring your information architecture remains completely connected and resilient.',
    capabilities: [
      'Engineering automated, low-latency data extraction protocols',
      'Building robust schema mapping and data cleansing transformations',
      'Architecting secure, zero-loss loading into modern data lakes'
    ],
    whoDescription: [
      { title: 'Multi-Platform Businesses', desc: 'Aimed at companies struggling to sync data across CRM, ERP, and marketing tools.' },
      { title: 'Merging Entities', desc: 'Designed for post-merger integration of distinct and conflicting databases.' },
      { title: 'Enterprise IT', desc: 'Built for tech leaders looking to transition from legacy servers to modern cloud infrastructure.' }
    ]
  }
};

const ServiceDetail = () => {
  const { slug } = useParams();
  const service = servicesData[slug];

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white">
        <h1 className="text-4xl font-black text-gray-900 mb-4">Service Not Found</h1>
        <Link to="/services" className="text-[#E8363A] font-bold hover:underline">
          Return to Services Overview
        </Link>
      </div>
    );
  }

  // Animation Variants
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  return (
    <div className="w-full bg-white font-sans text-gray-900 pt-24 pb-0">
      
      {/* SECTION 1: Hero */}
      <section className="relative w-full border-b border-gray-100 overflow-hidden">
        {/* Subtle Rose Gradient Background Band */}
        <div className="absolute inset-0 bg-gradient-to-b from-rose-50/80 to-white z-0"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 relative z-10 flex flex-col lg:flex-row items-center gap-16">
          
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <Link to="/services" className="inline-flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-[#E8363A] uppercase tracking-wider mb-8 transition-colors">
              <span>←</span> Back to Services
            </Link>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight mb-6">
              {service.title}
            </h1>
            <p className="text-xl md:text-2xl text-[#E8363A] font-bold tracking-tight">
              {service.tagline}
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 w-full"
          >
            {/* Matte Hero Image */}
            <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden bg-gray-200 border border-gray-200 relative">
              <div className="absolute inset-0 bg-gray-900/10 mix-blend-multiply z-10"></div>
              <img 
                src={service.heroImage} 
                alt={service.title} 
                className="absolute inset-0 w-full h-full object-cover z-0 grayscale-[15%]"
              />
            </div>
          </motion.div>

        </div>
      </section>

      {/* SECTION 2: What This Service Is Designed To Do */}
      <section className="w-full py-24 bg-white max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          
          {/* Left Text & Capabilities */}
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariant}
            className="flex-1"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-8 tracking-tight">
              What This Service Is <br />
              <span className="text-gray-400">Designed To Do.</span>
            </h2>
            
            <p className="text-lg text-gray-600 font-medium leading-relaxed mb-10">
              {service.whatDescription}
            </p>

            <div className="space-y-5">
              <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest mb-4">
                Core Capabilities Being Built
              </h3>
              {service.capabilities.map((item, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-[#E8363A] shrink-0" />
                  <p className="text-base font-semibold text-gray-700 leading-snug">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Matte Image */}
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariant}
            className="flex-1 w-full lg:mt-12"
          >
            <div className="w-full aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden bg-gray-100 border border-gray-100 relative">
              <img 
                src={service.section2Image} 
                alt="Engineering process" 
                className="absolute inset-0 w-full h-full object-cover z-0 grayscale-[10%]"
              />
            </div>
          </motion.div>

        </div>
      </section>

      {/* SECTION 3: Who This Is Built For */}
      <section className="w-full bg-gray-50 border-t border-gray-100 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }}
            variants={fadeUpVariant}
            className="mb-16 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
              Who This Is Built For
            </h2>
            <p className="text-lg text-gray-600 font-medium">
              We are designing our architecture to serve ambitious teams aiming for measurable growth.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {service.whoDescription.map((item, idx) => {
              const icons = [<Building2 />, <Target />, <Briefcase />];
              return (
                <motion.div key={idx} variants={fadeUpVariant} className="bg-white border border-gray-200 p-8 rounded-2xl hover:border-[#E8363A] transition-colors duration-300">
                  <div className="w-12 h-12 bg-rose-50 rounded-full flex items-center justify-center text-[#E8363A] mb-6 border border-rose-100">
                    {React.cloneElement(icons[idx], { className: "w-5 h-5" })}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 font-medium text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>

        </div>
      </section>

      {/* SECTION 4: CTA (Honest Startup Tone) */}
      <section className="w-full py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }}
            variants={fadeUpVariant}
            className="w-full bg-gray-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden"
          >
            {/* Matte Texture */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"></div>
            
            <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
              <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight">
                Interested in what we are building?
              </h2>
              <p className="text-lg text-gray-400 mb-12 font-medium max-w-2xl">
                Let's have an honest conversation about your operational bottlenecks and how this specific technology can be designed to solve them.
              </p>
              
              <Link to="/reach-us">
                <button className="group flex items-center justify-between gap-6 px-2 py-2 pl-8 rounded-full bg-white transition-colors border border-transparent">
                  <span className="text-base font-bold text-gray-900">Start The Conversation</span>
                  <div className="flex items-center justify-center w-12 h-12 bg-[#E8363A] rounded-full text-white">
                    <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                  </div>
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default ServiceDetail;