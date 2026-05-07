// Platform.jsx - AIDAN Platform Page
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Database, Clock, XOctagon, Cloud, Cpu, Blocks, Zap, ShieldCheck, Activity, Users,CheckCircle2, LayoutTemplate } from 'lucide-react';
import { Link } from 'react-router-dom';

const modulesData = [
  {
    number: '01',
    title: 'AI & ML Engine',
    description: 'Embeds intelligent automation directly into your workflows - enabling natural language querying, predictive signals, and AI-driven decision support.',
    tagline: 'Core Module',
    path: '/services/ai-ml'
  },
  {
    number: '02',
    title: 'RPA Workforce',
    description: 'Deploys digital workers to eliminate repetitive manual tasks - from data entry to multi-step process execution - without human intervention.',
    tagline: 'Core Module',
    path: '/services/rpa'
  },
  {
    number: '03',
    title: 'Application Layer',
    description: 'Cloud-native web applications engineered for high performance, clean backend integrations, and seamless user experiences across every team.',
    tagline: 'Core Module',
    path: '/services/app-dev'
  },
  {
    number: '04',
    title: 'Mobile Interface',
    description: "Cross-platform mobile ecosystems that connect your team to AIDAN's intelligence - on any device, anywhere, in real time.",
    tagline: 'Core Module',
    path: '/services/mobile'
  },
  {
    number: '05',
    title: 'Data Intelligence',
    description: 'Processes and structures large datasets into actionable business patterns - surfacing the insights that drive confident, real-time decisions.',
    tagline: 'Core Module',
    path: '/services/analytics'
  },
  {
    number: '06',
    title: 'ETL Pipeline',
    description: 'Secure, high-throughput data migration infrastructure ensuring structural integrity and consistency across all connected platforms and sources.',
    tagline: 'Core Module',
    path: '/services/etl'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const Platform = () => {
  return (
    <div className="w-full bg-white pt-28 pb-16 overflow-hidden">
      
      {/* SECTION 1 - Hero */}
      <section className="relative w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center mb-28">
        {/* Badges */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-8"
        >
          <div className="flex items-center gap-2 bg-gray-100 px-4 py-1.5 rounded-full">
            <div className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-pulse"></div>
            <span className="text-xs font-semibold text-gray-600 tracking-wider uppercase">
              MVP - Active Development
            </span>
          </div>
          <div className="flex items-center gap-2 bg-red-50 border border-red-100 px-4 py-1.5 rounded-full">
            <span className="text-xs font-bold text-[#E8363A] tracking-wider uppercase">
              Early Access Open
            </span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-[1.1] tracking-tight mb-8"
        >
          AIDAN Platform - One System. <br className="hidden md:block" />
          <span className="bg-gradient-to-r from-[#E8363A] to-[#9B59B6] bg-clip-text text-transparent">
            Complete Operational Control.
          </span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-gray-600 font-medium leading-relaxed max-w-4xl mx-auto mb-10"
        >
          AIDAN is a modular, cloud-native automation platform that connects AI intelligence, robotic process automation, and data analytics into a single unified environment - built for businesses ready to scale without limits.
        </motion.p>

        {/* CTAs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link to="/early-access">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group flex items-center justify-between gap-5 px-2 py-2 pl-6 border border-transparent rounded-full bg-[#E8363A] hover:bg-[#c92e31] transition-colors"
            >
              <span className="text-base font-bold text-white">Apply for Early Access</span>
              <div className="flex items-center justify-center w-10 h-10 bg-white/20 rounded-full text-white group-hover:bg-white/30 transition-colors">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </motion.button>
          </Link>
          <button 
            onClick={() => document.getElementById('modules').scrollIntoView({ behavior: 'smooth' })}
            className="group flex items-center justify-between gap-5 px-2 py-2 pl-6 border border-gray-300 rounded-full bg-white hover:bg-gray-50 transition-colors"
          >
            <span className="text-base font-semibold text-gray-800">Explore Modules ↓</span>
            <div className="flex items-center justify-center w-10 h-10 bg-gray-900 rounded-full text-white group-hover:bg-black transition-colors">
              <ChevronDown className="w-5 h-5" />
            </div>
          </button>
        </motion.div>
      </section>

      {/* SECTION 2 - The Problem */}
      <section className="w-full bg-gray-50 py-24 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-sm font-bold text-[#E8363A] tracking-widest uppercase block mb-4">
              Why We Are Building This
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
              Businesses Run on Disconnected Tools. AIDAN Changes That.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Database className="w-6 h-6 text-gray-700" />, title: 'Data Silos', body: 'Customer data in CRM. Financial data in ERP. Support data in helpdesk. No one has the full picture.' },
              { icon: <Clock className="w-6 h-6 text-gray-700" />, title: 'Manual Overhead', body: 'Teams spend hours each week copy-pasting between tools, generating reports that should produce themselves.' },
              { icon: <XOctagon className="w-6 h-6 text-gray-700" />, title: 'Broken Decisions', body: 'Leaders make critical calls on stale, partial data - because a unified view requires effort that rarely happens.' },
            ].map((card, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mb-6">
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{card.title}</h3>
                <p className="text-gray-600 font-medium leading-relaxed">{card.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 - Platform Modules */}
      <section id="modules" className="w-full py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16 max-w-3xl">
            <span className="text-sm font-bold text-[#E8363A] tracking-widest uppercase block mb-4">
              Platform Modules
            </span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4"
            >
              Six Modules. One Unified Platform.
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-gray-600 font-medium"
            >
              Each module is independently powerful - and designed to work together as a single compounding operational system.
            </motion.p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {modulesData.map((module, index) => (
              <motion.div key={index} variants={cardVariants} className="h-full">
                <Link 
                  to={module.path}
                  className="group flex flex-col h-full p-8 rounded-2xl bg-rose-50/50 border border-rose-100 hover:border-[#E8363A] transition-all duration-300 hover:-translate-y-2 relative overflow-hidden"
                >
                  <div className="flex justify-end mb-6">
                    <div className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center group-hover:bg-[#E8363A] group-hover:border-[#E8363A] group-hover:text-white text-gray-400 transition-colors duration-300">
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="flex-grow mb-12">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 leading-snug pr-4 group-hover:text-[#E8363A] transition-colors duration-300">
                      {module.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {module.description}
                    </p>
                  </div>
                  <div className="flex items-end justify-between mt-auto">
                    <span className="text-5xl font-black text-[#E8363A] opacity-90 leading-none tracking-tighter">
                      {module.number}
                    </span>
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider text-right max-w-[120px] leading-tight">
                      {module.tagline}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECTION 4 - Architecture Principles */}
      <section className="w-full py-24 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-sm font-bold text-[#E8363A] tracking-widest uppercase block mb-4">
              How We Built It
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
              Architected for Scale from Day One.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: <Cloud />, title: 'Cloud-Native First', body: 'All services run natively on cloud infrastructure - no legacy dependencies, no performance ceilings.' },
              { icon: <Cpu />, title: 'API-First Design', body: 'Every module exposes a clean, versioned API - enabling seamless integrations and future extensibility.' },
              { icon: <Blocks />, title: 'Modular Microservices', body: 'Independently deployable services allow rapid iteration, fault isolation, and targeted scaling.' },
              { icon: <Zap />, title: 'Event-Driven Processing', body: 'Asynchronous event streams power real-time data sync, workflow triggers, and AI pipeline execution.' },
              { icon: <ShieldCheck />, title: 'Security by Design', body: 'Authentication, encryption, and audit logging are foundational - not afterthoughts.' },
            ].map((principle, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`bg-white border border-gray-200 rounded-2xl p-8 ${idx >= 3 ? 'lg:col-span-1.5' : ''}`}
              >
                <div className="text-gray-400 mb-4">{principle.icon}</div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">{principle.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{principle.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 - Current Stage / Traction */}
      <section className="w-full py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="text-sm font-bold text-[#E8363A] tracking-widest uppercase block mb-4">
              Where We Are
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
              MVP Under Active Development.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {[
              { status: 'Active', label: 'MVP Development', icon: <Activity className="w-5 h-5" />, color: 'bg-green-100 text-green-700 border-green-200' },
              { status: 'Open', label: 'Early Access Waitlist', icon: <Users className="w-5 h-5" />, color: 'bg-blue-100 text-blue-700 border-blue-200' },
              { status: 'In Progress', label: 'Design Partner Onboarding', icon: <LayoutTemplate className="w-5 h-5" />, color: 'bg-amber-100 text-amber-700 border-amber-200' },
              { status: 'Underway', label: 'Problem Validation Sessions', icon: <CheckCircle2 className="w-5 h-5" />, color: 'bg-purple-100 text-purple-700 border-purple-200' }
            ].map((stat, idx) => (
              <div key={idx} className="bg-gray-50 border border-gray-200 rounded-xl p-6 flex flex-col items-start">
                <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border mb-6 flex items-center gap-1.5 ${stat.color}`}>
                  {stat.icon} {stat.status}
                </div>
                <p className="text-gray-900 font-bold leading-snug">{stat.label}</p>
              </div>
            ))}
          </div>
          
          <p className="text-gray-600 font-medium text-lg border-l-4 border-[#E8363A] pl-5">
            We are currently onboarding a select group of early access partners to validate core modules against real operational challenges.
          </p>
        </div>
      </section>

      {/* SECTION 6 - Final CTA */}
      <section className="w-full py-12 pb-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gray-900 rounded-3xl p-10 md:p-16 text-center border border-gray-800"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6">
              Ready to Be Part of What We Are Building?
            </h2>
            <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto font-medium">
              AIDAN early access is open to a select group of SMBs, SaaS teams, and ops-heavy companies. Join now and directly shape the platform before general launch.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/early-access">
                <button className="bg-[#E8363A] hover:bg-[#c92e31] text-white px-8 py-4 rounded-full font-bold transition-colors inline-flex items-center justify-center gap-2 w-full sm:w-auto">
                  Apply for Early Access <ArrowUpRight className="w-5 h-5" />
                </button>
              </Link>
              <Link to="/reach-us">
                <button className="bg-transparent border border-gray-600 hover:bg-gray-800 text-white px-8 py-4 rounded-full font-bold transition-colors w-full sm:w-auto">
                  Contact Us
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default Platform;