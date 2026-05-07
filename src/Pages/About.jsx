// About.jsx - AIDANTECH About Page
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Target, Lightbulb, CheckCircle2, MapPin, Building, Rocket, Mail, LayoutTemplate, Briefcase, Server, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const About = () => {
  return (
    <div className="w-full bg-white pt-28 pb-16 overflow-hidden">
      
      {/* SECTION 1 - Hero */}
      <section className="relative w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center mb-24">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm font-bold text-[#E8363A] tracking-widest uppercase block mb-6"
        >
          Who We Are
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-[1.1] tracking-tight mb-8"
        >
          Built by Engineers. <br className="hidden md:block" />
          <span className="text-gray-900">Driven by Purpose.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-gray-600 font-medium leading-relaxed max-w-3xl mx-auto mb-10"
        >
          AIDANTECH is an early-stage, product-focused technology company building AIDAN - a unified business automation platform for modern SMBs and SaaS teams tired of managing fragmented tool stacks.
        </motion.p>
      </section>

      {/* SECTION 2 - Our Story */}
      <section className="w-full bg-gray-50 py-24 border-y border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-bold text-[#E8363A] tracking-widest uppercase block mb-4">
              Our Story
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
              We Built AIDAN Because We Lived the Problem.
            </h2>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6 text-lg text-gray-600 font-medium leading-relaxed"
          >
            <p>
              AIDANTECH was founded after observing firsthand how operational complexity compounds as businesses grow. The tools that help a team of ten become obstacles at fifty - and liabilities at two hundred.
            </p>
            <p className="border-l-4 border-[#E8363A] pl-5 bg-white p-4 rounded-r-lg shadow-sm">
              Stitching together CRMs, spreadsheets, project managers, and communication tools creates an invisible tax on every team - paid in lost time, missed context, and decisions made on incomplete data.
            </p>
            <p>
              AIDAN is our answer. We are building the operational backbone that businesses can grow into - not out of.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3 - Mission & Vision */}
      <section className="w-full py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {/* Mission Card */}
            <motion.div variants={itemVariants} className="bg-rose-50/50 border border-rose-100 p-10 rounded-3xl hover:border-[#E8363A] transition-colors duration-300">
              <div className="w-14 h-14 bg-white rounded-2xl border border-gray-200 flex items-center justify-center mb-8">
                <Target className="w-7 h-7 text-[#E8363A]" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h3>
              <p className="text-gray-600 text-lg leading-relaxed font-medium">
                To eliminate operational fragmentation in modern businesses by delivering a unified, intelligent platform that connects people, processes, and data - all built on scalable cloud infrastructure.
              </p>
            </motion.div>

            {/* Vision Card */}
            <motion.div variants={itemVariants} className="bg-gray-50 border border-gray-200 p-10 rounded-3xl hover:border-gray-300 transition-colors duration-300">
              <div className="w-14 h-14 bg-white rounded-2xl border border-gray-200 flex items-center justify-center mb-8">
                <Lightbulb className="w-7 h-7 text-gray-700" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Vision</h3>
              <p className="text-gray-600 text-lg leading-relaxed font-medium">
                To become the operational backbone for businesses of every size - a single intelligent platform on which teams can build, manage, and scale their entire operation without friction.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 4 - What We Believe */}
      <section className="w-full py-24 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-sm font-bold text-[#E8363A] tracking-widest uppercase block mb-4">
              Our Beliefs
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
              The Principles Behind Every Decision We Make.
            </h2>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              "Software should reduce complexity, not add to it.",
              "Every business deserves enterprise-grade operational infrastructure - regardless of size.",
              "AI should be embedded into workflows, not bolted on as a separate product.",
              "Cloud infrastructure is the foundation of scalable, reliable, and globally accessible software.",
              "The best tools are the ones teams actually want to use."
            ].map((belief, idx) => (
              <motion.div 
                key={idx}
                variants={itemVariants}
                className={`bg-white border border-gray-200 rounded-2xl p-8 flex flex-col items-start ${idx >= 3 ? 'lg:col-span-1.5' : ''}`}
              >
                <div className="text-[#E8363A] mb-4 bg-red-50 p-3 rounded-xl">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 leading-snug">{belief}</h4>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECTION 5 - Team */}
      <section className="w-full py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-sm font-bold text-[#E8363A] tracking-widest uppercase block mb-4">
            The Team
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-8">
            A Focused Team of Engineers and Product Builders.
          </h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-lg md:text-xl text-gray-600 font-medium leading-relaxed mb-12 max-w-3xl mx-auto"
          >
            AIDANTECH is being built by engineers and product thinkers with hands-on experience designing automation systems, AI integrations, and scalable web applications. We are a lean, execution-driven team oriented around shipping, learning, and iterating quickly.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4"
          >
            <div className="bg-gray-50 border border-gray-200 px-6 py-3 rounded-xl text-sm font-bold text-gray-800 flex items-center gap-2">
              <Server className="w-4 h-4 text-[#E8363A]" /> Full-Stack Engineering
            </div>
            <div className="bg-gray-50 border border-gray-200 px-6 py-3 rounded-xl text-sm font-bold text-gray-800 flex items-center gap-2">
              <LayoutTemplate className="w-4 h-4 text-[#E8363A]" /> B2B Product Design
            </div>
            <div className="bg-gray-50 border border-gray-200 px-6 py-3 rounded-xl text-sm font-bold text-gray-800 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#E8363A]" /> Cloud & AI Architecture
            </div>
          </motion.div>
        </div>
      </section>

    

      {/* SECTION 7 - CTA */}
      <section className="w-full py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-rose-50/50 border border-rose-100 rounded-3xl p-10 md:p-16"
          >
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
              We Are Just Getting Started.
            </h2>
            <p className="text-gray-600 text-lg mb-10 font-medium">
              Join our early access program and help shape the future of AIDAN.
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

export default About;