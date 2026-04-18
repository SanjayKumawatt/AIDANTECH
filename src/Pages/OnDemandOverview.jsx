import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Cpu, Database, Layers, MessageSquare, Crosshair, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const OnDemandOverview = () => {
  // Animation Variants (Clean Matte Fade Ups)
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  return (
    <div className="w-full bg-white font-sans text-gray-900 pt-24 pb-0">
      
      {/* SECTION 1: Opening Hero */}
      <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-32">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariant}
            className="flex-1 max-w-2xl"
          >
            {/* Subtle red accent line */}
            <div className="w-12 h-1.5 bg-[#E8363A] mb-8 rounded-full"></div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.15] tracking-tight mb-8">
              Solutions When <br />
              <span className="text-gray-400">You Need Them.</span>
            </h1>
            
            <div className="space-y-6 text-lg md:text-xl text-gray-600 font-medium leading-relaxed">
              <p>
                Not every business need requires a massive, multi-year retainer. AIDANTECH's on-demand solutions are being actively designed for specific, targeted problems that demand fast, focused engineering.
              </p>
              <p>
                We are building a flexible deployment model. Whether you need a sudden infrastructure patch, a fast AI integration, or a rapid feature sprint, our team is structuring itself to deliver exact technical expertise right when the problem arises.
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
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Agile Team Collaboration" 
                className="absolute inset-0 w-full h-full object-cover z-0 grayscale-[15%]"
              />
            </div>
          </motion.div>

        </div>
      </section>

      {/* SECTION 2: 3 On-Demand Solution Cards */}
      <section className="w-full bg-white mb-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }}
          variants={fadeUpVariant}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
            Targeted Engineering Sprints
          </h2>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {/* Card 1: AI Integration */}
          <motion.div variants={fadeUpVariant} className="group p-10 bg-rose-50/40 border border-rose-100 rounded-2xl hover:border-[#E8363A] transition-all duration-300 hover:-translate-y-2">
            <div className="w-14 h-14 bg-white border border-rose-200 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#E8363A] transition-colors duration-300">
              <Cpu className="w-6 h-6 text-[#E8363A] group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="text-2xl font-extrabold text-gray-900 mb-4">On Demand AI Integration</h3>
            <p className="text-gray-600 leading-relaxed text-base font-medium">
              We are structuring our AI capabilities to be plug-and-play. Instead of rebuilding your entire platform, this service is designed to inject specific, intelligent automation directly into your existing legacy systems to solve immediate bottlenecks.
            </p>
          </motion.div>

          {/* Card 2: Data Pipeline */}
          <motion.div variants={fadeUpVariant} className="group p-10 bg-rose-50/40 border border-rose-100 rounded-2xl hover:border-[#E8363A] transition-all duration-300 hover:-translate-y-2">
            <div className="w-14 h-14 bg-white border border-rose-200 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#E8363A] transition-colors duration-300">
              <Database className="w-6 h-6 text-[#E8363A] group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="text-2xl font-extrabold text-gray-900 mb-4">On Demand Data Pipeline</h3>
            <p className="text-gray-600 leading-relaxed text-base font-medium">
              Data silos kill momentum. We are engineering rapid-deployment ETL services aimed at cleaning, connecting, and migrating your fragmented data exactly when a critical project demands it, without locking you into long-term retainers.
            </p>
          </motion.div>

          {/* Card 3: App Feature Build */}
          <motion.div variants={fadeUpVariant} className="group p-10 bg-rose-50/40 border border-rose-100 rounded-2xl hover:border-[#E8363A] transition-all duration-300 hover:-translate-y-2">
            <div className="w-14 h-14 bg-white border border-rose-200 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#E8363A] transition-colors duration-300">
              <Layers className="w-6 h-6 text-[#E8363A] group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="text-2xl font-extrabold text-gray-900 mb-4">On Demand App Feature Build</h3>
            <p className="text-gray-600 leading-relaxed text-base font-medium">
              Sometimes you just need a feature, not a completely new application. Our on-demand development sprints will be structured to scope, build, and deploy specific functionalities into your active codebase with zero disruption to operations.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* SECTION 3: How It Works */}
      <section className="w-full bg-gray-50 border-y border-gray-100 py-24 mb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            
            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUpVariant}
              className="flex-1"
            >
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-12 tracking-tight">
                How It Works
              </h2>

              <div className="space-y-10">
                {/* Step 1 */}
                <div className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center text-gray-500 z-10">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div className="w-0.5 h-full bg-gray-200 my-2"></div>
                  </div>
                  <div className="pb-4">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">1. Tell us what you need</h3>
                    <p className="text-gray-600 font-medium leading-relaxed">
                      A short, sharp scoping conversation. We don't waste time on endless discovery calls. You present the operational problem, and our engineering team assesses the immediate technical requirements to solve it.
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-white border-2 border-[#E8363A] flex items-center justify-center text-[#E8363A] z-10">
                      <Crosshair className="w-5 h-5" />
                    </div>
                    <div className="w-0.5 h-full bg-gray-200 my-2"></div>
                  </div>
                  <div className="pb-4">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">2. We scope it honestly</h3>
                    <p className="text-gray-600 font-medium leading-relaxed">
                      Clear timelines, clear costs, and zero surprises. If a problem cannot be solved quickly, we will tell you upfront. We are building our pricing model to be entirely transparent, so you know exactly what the engagement looks like.
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-[#E8363A] flex items-center justify-center text-white z-10">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">3. We build and deliver</h3>
                    <p className="text-gray-600 font-medium leading-relaxed">
                      Focused execution with a defined output. Our team will deploy the specific solution, ensure it integrates safely with your current systems, and hand it back over to your team without lingering retainer dependencies.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Steps Image */}
            <motion.div 
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex-1 w-full"
            >
              <div className="relative w-full aspect-[4/5] md:aspect-square rounded-3xl overflow-hidden bg-gray-200 border border-gray-200">
                <img 
                  src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&auto=format&fit=crop" 
                  alt="Scoping and Execution" 
                  className="absolute inset-0 w-full h-full object-cover z-0 grayscale-[20%]"
                />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* SECTION 4: CTA (Dark Matte) */}
      <section className="w-full py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }}
            variants={fadeUpVariant}
            className="w-full bg-gray-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden"
          >
            {/* Subtle Texture */}
            <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]"></div>
            
            <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
              <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight">
                Have a specific problem? <br className="hidden md:block" /> Tell us about it.
              </h2>
              <p className="text-lg text-gray-400 mb-12 font-medium max-w-2xl">
                Skip the bloated agency discovery phases. Let's discuss your immediate technical roadblock and how an on-demand sprint can resolve it efficiently.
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

export default OnDemandOverview;