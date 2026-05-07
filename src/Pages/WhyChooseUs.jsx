// WhyChooseUs.jsx - Why Choose AIDAN Page
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, XCircle, Layers, Cpu, Cloud, Unlock, Star, MapPin, Building2, AppWindow, Activity, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';

const WhyChooseUs = () => {
  // Framer motion variants mapped exactly from the existing design system
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const comparisonData = [
    {
      traditional: "10–20 disconnected SaaS subscriptions",
      aidan: "One unified platform for all operations"
    },
    {
      traditional: "Manual data entry between systems",
      aidan: "Automated data flow across every module"
    },
    {
      traditional: "Decisions made on incomplete data",
      aidan: "Real-time unified dashboard - full picture always"
    },
    {
      traditional: "AI as a separate, bolted-on tool",
      aidan: "AI embedded directly into every workflow"
    },
    {
      traditional: "High integration cost and complexity",
      aidan: "Pre-built connectors - plug in and operate"
    },
    {
      traditional: "Grows more expensive as you scale",
      aidan: "Built to scale with you - cost-efficiently"
    }
  ];

  return (
    <div className="w-full bg-white font-sans text-gray-900 pt-24 pb-20">
      
      {/* SECTION 1: Hero */}
      <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-32 text-center flex flex-col items-center">
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariant}
          className="max-w-4xl flex flex-col items-center"
        >
          <span className="text-sm font-bold text-[#E8363A] tracking-widest uppercase block mb-6">
            Why AIDAN
          </span>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight mb-8">
            Not Another Tool. <br className="hidden md:block" />
            <span className="text-[#E8363A]">A Better Way to Operate.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 font-medium leading-relaxed max-w-3xl mb-10">
            Most businesses don't need more software. They need their existing operations to finally work together. AIDAN is built to be the last operational platform a growing business will ever need.
          </p>
        </motion.div>
      </section>

      {/* SECTION 2: AIDAN vs Traditional Approach */}
      <section className="w-full bg-gray-50 border-y border-gray-100 py-24 mb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }}
            variants={fadeUpVariant}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-sm font-bold text-[#E8363A] tracking-widest uppercase block mb-4">
              The Difference
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
              Why AIDAN Over Stitching Tools Together?
            </h2>
          </motion.div>

          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeUpVariant}
            className="max-w-5xl mx-auto bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm"
          >
            {/* Table Header */}
            <div className="grid grid-cols-2 bg-gray-100 border-b border-gray-200">
              <div className="p-6 text-center md:text-left md:pl-10">
                <h3 className="text-lg font-bold text-gray-500 uppercase tracking-wider">Traditional Tool Stack</h3>
              </div>
              <div className="p-6 text-center md:text-left md:pl-10 bg-rose-50/50 border-l border-gray-200">
                <h3 className="text-lg font-bold text-[#E8363A] uppercase tracking-wider">AIDAN Platform</h3>
              </div>
            </div>

            {/* Table Rows */}
            <div className="divide-y divide-gray-100">
              {comparisonData.map((row, index) => (
                <div key={index} className="grid grid-cols-2 group hover:bg-gray-50/50 transition-colors">
                  <div className="p-6 md:pl-10 flex items-start gap-4">
                    <XCircle className="w-5 h-5 text-gray-400 shrink-0 mt-0.5 hidden sm:block" />
                    <p className="text-gray-600 font-medium text-sm md:text-base">{row.traditional}</p>
                  </div>
                  <div className="p-6 md:pl-10 flex items-start gap-4 bg-rose-50/30 border-l border-gray-100 group-hover:bg-rose-50/60 transition-colors">
                    <CheckCircle2 className="w-5 h-5 text-[#E8363A] shrink-0 mt-0.5 hidden sm:block" />
                    <p className="text-gray-900 font-bold text-sm md:text-base">{row.aidan}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3: Core Advantages */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-32">
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }}
          variants={fadeUpVariant}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-bold text-[#E8363A] tracking-widest uppercase block mb-4">
            Our Advantages
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
            Six Reasons Teams Choose AIDAN.
          </h2>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {[
            { title: "Unified by Design", icon: <Layers />, body: "AIDAN is not an integration layer - it is a platform designed from the ground up for every module to work as one coherent system." },
            { title: "AI-Native, Not AI-Added", icon: <Cpu />, body: "Artificial intelligence is embedded into every workflow layer - not offered as an optional add-on after the fact." },
            { title: "Cloud-Native Infrastructure", icon: <Cloud />, body: "Built entirely on scalable cloud infrastructure - elastic, fault-tolerant, and globally accessible from day one." },
            { title: "No Long-Term Lock-In", icon: <Unlock />, body: "Flexible engagement model with zero forced long-term commitments - grow at your own pace and scale modules as needed." },
            { title: "Early Access Advantage", icon: <Star />, body: "Early access partners directly influence the roadmap - getting features built around their real operational needs, not generic assumptions." },
            { title: "Built for Indian SMBs", icon: <MapPin />, body: "AIDAN is designed with the operational realities of Indian SMBs and SaaS teams in mind - practical, affordable, and built to scale locally and globally." }
          ].map((adv, index) => (
            <motion.div key={index} variants={fadeUpVariant} className="border border-gray-200 bg-white rounded-2xl p-8 hover:border-[#E8363A] transition-colors">
              <div className="w-12 h-12 bg-rose-50 border border-rose-100 rounded-full flex items-center justify-center mb-6">
                <div className="w-6 h-6 text-[#E8363A]">{adv.icon}</div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{adv.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm font-medium">
                {adv.body}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* SECTION 4: Who AIDAN Is For */}
      <section className="w-full bg-gray-900 border-y border-gray-800 py-24 mb-32 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }}
            variants={fadeUpVariant}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-sm font-bold text-[#E8363A] tracking-widest uppercase block mb-4">
              Who It's For
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              Built for Teams Like Yours.
            </h2>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {[
              { title: "Growing SMBs", icon: <Building2 />, body: "Businesses frustrated by the cost and complexity of managing 10+ SaaS tools and the manual overhead that comes with them." },
              { title: "SaaS Companies", icon: <AppWindow />, body: "Teams that want to embed unified operational tooling into their own workflows without building internal infrastructure from scratch." },
              { title: "Ops-Heavy Teams", icon: <Activity />, body: "Operations leaders looking to eliminate manual processes and build scalable systems that work without constant maintenance." },
              { title: "Founders Scaling Fast", icon: <Rocket />, body: "Early-stage founders who want operational infrastructure that grows with them - not one they will outgrow in six months." }
            ].map((target, index) => (
              <motion.div key={index} variants={fadeUpVariant} className="bg-gray-800 border border-gray-700 rounded-2xl p-8 hover:border-gray-500 transition-colors">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gray-700 rounded-xl flex items-center justify-center shrink-0">
                    <div className="w-6 h-6 text-gray-300">{target.icon}</div>
                  </div>
                  <h3 className="text-xl font-bold text-white">{target.title}</h3>
                </div>
                <p className="text-gray-400 leading-relaxed text-base font-medium">
                  {target.body}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECTION 5: CTA */}
      <section className="w-full">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }}
            variants={fadeUpVariant}
            className="bg-rose-50/50 border border-rose-100 rounded-3xl p-10 md:p-16"
          >
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
              See AIDAN in Action Before Anyone Else.
            </h2>
            <p className="text-gray-600 text-lg mb-10 font-medium">
              We are onboarding a select group of early access partners right now. Apply and get direct product influence, priority onboarding, and early adopter pricing.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/early-access">
                <button className="bg-[#E8363A] hover:bg-[#c92e31] text-white px-8 py-4 rounded-full font-bold transition-colors inline-flex items-center justify-center gap-2 w-full sm:w-auto">
                  Apply for Early Access <ArrowUpRight className="w-5 h-5" />
                </button>
              </Link>
              <Link to="/platform">
                <button className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-900 px-8 py-4 rounded-full font-bold transition-colors w-full sm:w-auto">
                  Explore the Platform
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default WhyChooseUs;