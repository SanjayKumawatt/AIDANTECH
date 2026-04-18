import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, TrendingUp, ShieldCheck } from 'lucide-react';

const WhyChooseUs = () => {
  // Framer motion variants for clean, matte animations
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
      
      {/* SECTION 1: Opening & Honest Approach */}
      <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariant}
            className="flex-1 max-w-2xl"
          >
            {/* Provocative Question Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.15] tracking-tight mb-8">
              What makes a technology partner <br className="hidden lg:block" />
              <span className="text-[#E8363A]">worth trusting?</span>
            </h1>
            
            {/* Honest Answer & Approach */}
            <div className="space-y-6 text-lg md:text-xl text-gray-600 font-medium leading-relaxed">
              <p>
                It is not about parading a list of generic features or making exaggerated claims about decades of experience. Trust is built on transparency, deep contextual understanding, and an unwavering commitment to your specific operational reality.
              </p>
              <p>
                AIDANTECH is designed from the ground up to be the partner that growing businesses actually need. We are building technology systems that prioritize clarity over complexity, ensuring that every line of code we write translates directly into measurable business value for your team.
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
              {/* Soft overlay to maintain matte aesthetic */}
              <div className="absolute inset-0 bg-gray-900/10 mix-blend-multiply z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="AIDANTECH Team Collaboration" 
                className="absolute inset-0 w-full h-full object-cover z-0 grayscale-[15%]"
              />
            </div>
          </motion.div>

        </div>
      </section>

      {/* SECTION 2: 4 Reason Cards (2x2 Grid) */}
      <section className="w-full bg-white mb-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {/* Card 1: Context */}
          <motion.div variants={fadeUpVariant} className="group p-10 bg-rose-50/40 border border-rose-100 rounded-2xl hover:border-[#E8363A] transition-all duration-300 hover:-translate-y-2">
            <div className="w-14 h-14 bg-white border border-rose-200 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#E8363A] transition-colors duration-300">
              <Target className="w-6 h-6 text-[#E8363A] group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="text-2xl font-extrabold text-gray-900 mb-4">We Build for Your Context</h3>
            <p className="text-gray-600 leading-relaxed text-base font-medium">
              We do not believe in forcing generic, one-size-fits-all solutions onto unique businesses. Our architecture is designed entirely around your specific operational bottlenecks, ensuring the technology actively serves your distinct growth model.
            </p>
          </motion.div>

          {/* Card 2: Transparency */}
          <motion.div variants={fadeUpVariant} className="group p-10 bg-rose-50/40 border border-rose-100 rounded-2xl hover:border-[#E8363A] transition-all duration-300 hover:-translate-y-2">
            <div className="w-14 h-14 bg-white border border-rose-200 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#E8363A] transition-colors duration-300">
              <Eye className="w-6 h-6 text-[#E8363A] group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="text-2xl font-extrabold text-gray-900 mb-4">Transparent by Default</h3>
            <p className="text-gray-600 leading-relaxed text-base font-medium">
              There will be no hidden scopes, no surprise costs, and no technical jargon used to mask delays. We are building a communication pipeline that ensures complete clarity at every stage of the development lifecycle.
            </p>
          </motion.div>

          {/* Card 3: Scalability */}
          <motion.div variants={fadeUpVariant} className="group p-10 bg-rose-50/40 border border-rose-100 rounded-2xl hover:border-[#E8363A] transition-all duration-300 hover:-translate-y-2">
            <div className="w-14 h-14 bg-white border border-rose-200 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#E8363A] transition-colors duration-300">
              <TrendingUp className="w-6 h-6 text-[#E8363A] group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="text-2xl font-extrabold text-gray-900 mb-4">Technology That Scales</h3>
            <p className="text-gray-600 leading-relaxed text-base font-medium">
              We are not just solving today's immediate problems. Our systems are actively built to absorb increased loads, integrate with future platforms, and grow seamlessly alongside your most ambitious business targets.
            </p>
          </motion.div>

          {/* Card 4: Accountability */}
          <motion.div variants={fadeUpVariant} className="group p-10 bg-rose-50/40 border border-rose-100 rounded-2xl hover:border-[#E8363A] transition-all duration-300 hover:-translate-y-2">
            <div className="w-14 h-14 bg-white border border-rose-200 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#E8363A] transition-colors duration-300">
              <ShieldCheck className="w-6 h-6 text-[#E8363A] group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="text-2xl font-extrabold text-gray-900 mb-4">A Team That Stays Accountable</h3>
            <p className="text-gray-600 leading-relaxed text-base font-medium">
              We take ownership of outcomes, not just task completion. If a solution does not drive the intended efficiency or revenue optimization, we consider our engineering incomplete. We stand by the architecture we deploy.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* SECTION 3: Honest Differentiator Statement (Full Width Band) */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="w-full bg-rose-50 py-24 border-y border-rose-100 relative overflow-hidden"
      >
        {/* Subtle Matte Background Image */}
        <div className="absolute inset-0 z-0 opacity-[0.05] grayscale mix-blend-multiply">
           <img 
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1600&auto=format&fit=crop" 
              alt="Technology Background" 
              className="w-full h-full object-cover"
            />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          {/* Small red accent line */}
          <div className="w-12 h-1.5 bg-[#E8363A] mx-auto mb-10 rounded-full"></div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-8 leading-[1.15] tracking-tight">
            We are a new company. <br />
            <span className="text-gray-400">We will not pretend otherwise.</span>
          </h2>
          
          <p className="text-xl md:text-2xl text-gray-700 font-medium leading-relaxed mt-6">
            We don't rely on a fabricated history to earn your business. What we bring is a clear-eyed understanding of what businesses desperately need from technology today-and the uncompromising commitment to build exactly that.
          </p>
        </div>
      </motion.section>

    </div>
  );
};

export default WhyChooseUs;