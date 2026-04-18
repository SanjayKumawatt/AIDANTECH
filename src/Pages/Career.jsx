import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Users, Target, TrendingUp, Code2, BrainCircuit, Briefcase, PenTool } from 'lucide-react';
import { Link } from 'react-router-dom';

const openPositions = [
  {
    title: 'Full Stack Developer',
    icon: <Code2 className="w-6 h-6" />,
    description: 'We are looking for an engineer who thinks in systems, not just components. You will be working with React, Node.js, and modern databases to architect applications from the ground up. The focus is on building robust, scalable products, not just fulfilling tickets.',
  },
  {
    title: 'AI/ML Engineer',
    icon: <BrainCircuit className="w-6 h-6" />,
    description: 'Move beyond simple API wrappers. We need someone strong in Python and model development who wants to apply real intelligence to actual business problems. You will be helping us design the foundational data pipelines and predictive models for our clients.',
  },
  {
    title: 'Business Development Associate',
    icon: <Briefcase className="w-6 h-6" />,
    description: 'We need a bridge between our technical execution and the market. You must understand technology enough to have honest, realistic conversations with potential clients, avoiding the trap of overpromising. Your job is to find businesses that actually need what we build.',
  },
  {
    title: 'UI/UX Designer',
    icon: <PenTool className="w-6 h-6" />,
    description: 'Design for clarity, not just aesthetics. We need a designer who understands that enterprise and B2B software must be frictionless and intuitive. You will be defining the visual language and user experience for complex operational tools.',
  }
];

const Career = () => {
  // Animation Variants (Matte Fade Ups)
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
            <div className="w-12 h-1.5 bg-[#E8363A] mb-8 rounded-full"></div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.15] tracking-tight mb-8">
              Build Something <br className="hidden lg:block" />
              <span className="text-[#E8363A]">Real With Us.</span>
            </h1>
            
            <div className="space-y-6 text-lg md:text-xl text-gray-600 font-medium leading-relaxed">
              <p>
                AIDANTECH is at the absolute beginning of its journey. We are not offering a comfortable corporate desk or a legacy codebase to maintain. We are offering a blank canvas.
              </p>
              <p>
                We are actively looking for people who want to be part of the grueling, rewarding process of building something from the ground up-not just joining a machine that is already built.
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
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1000&auto=format&fit=crop" 
                alt="Startup Team Planning" 
                className="absolute inset-0 w-full h-full object-cover z-0 grayscale-[20%]"
              />
            </div>
          </motion.div>

        </div>
      </section>

      {/* SECTION 2: Why Join Early (3 Cards) */}
      <section className="w-full bg-gray-50 border-y border-gray-100 py-24 mb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }}
            variants={fadeUpVariant}
            className="mb-16 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
              Why Join An Early-Stage Startup?
            </h2>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {/* Card 1 */}
            <motion.div variants={fadeUpVariant} className="bg-white p-10 border border-gray-200 rounded-2xl hover:border-[#E8363A] transition-colors duration-300">
              <div className="w-14 h-14 bg-rose-50 border border-rose-100 rounded-full flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-[#E8363A]" />
              </div>
              <h3 className="text-xl font-extrabold text-gray-900 mb-4">Shape the Culture</h3>
              <p className="text-gray-600 leading-relaxed text-sm font-medium">
                The first ten people in a company do not just write code or make sales; they define the DNA of the organization. You will have a direct hand in deciding how we work, how we communicate, and what we value.
              </p>
            </motion.div>

            {/* Card 2 */}
            <motion.div variants={fadeUpVariant} className="bg-white p-10 border border-gray-200 rounded-2xl hover:border-[#E8363A] transition-colors duration-300">
              <div className="w-14 h-14 bg-rose-50 border border-rose-100 rounded-full flex items-center justify-center mb-6">
                <Target className="w-6 h-6 text-[#E8363A]" />
              </div>
              <h3 className="text-xl font-extrabold text-gray-900 mb-4">Own Real Problems</h3>
              <p className="text-gray-600 leading-relaxed text-sm font-medium">
                There is no room for busywork or corporate theater here. Every role is critical, and every problem you solve will have a direct, measurable impact on the survival and growth of the business.
              </p>
            </motion.div>

            {/* Card 3 */}
            <motion.div variants={fadeUpVariant} className="bg-white p-10 border border-gray-200 rounded-2xl hover:border-[#E8363A] transition-colors duration-300">
              <div className="w-14 h-14 bg-rose-50 border border-rose-100 rounded-full flex items-center justify-center mb-6">
                <TrendingUp className="w-6 h-6 text-[#E8363A]" />
              </div>
              <h3 className="text-xl font-extrabold text-gray-900 mb-4">Grow With the Company</h3>
              <p className="text-gray-600 leading-relaxed text-sm font-medium">
                Joining early is a massive risk, but it carries the highest upside. The people who help build the foundation will naturally have the most room to accelerate their careers as the company scales.
              </p>
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* SECTION 3: Open Positions */}
      <section className="w-full bg-white mb-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }}
          variants={fadeUpVariant}
          className="mb-12 flex flex-col md:flex-row items-start md:items-end justify-between gap-6"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
              Current Openings
            </h2>
            <p className="text-lg text-gray-600 font-medium max-w-2xl">
              We are currently scouting for foundational talent. 
            </p>
          </div>
          
          {/* Subtle Note */}
          <div className="bg-gray-50 border border-gray-200 px-4 py-2 rounded-lg text-sm text-gray-500 font-medium">
            <span className="text-[#E8363A] font-bold mr-2">*</span>
            Specific requirements will be shared during our first conversation.
          </div>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {openPositions.map((job, index) => (
            <motion.div key={index} variants={fadeUpVariant} className="flex flex-col h-full p-8 md:p-10 bg-white border border-gray-200 rounded-2xl hover:border-gray-300 transition-colors duration-300">
              
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gray-50 border border-gray-100 rounded-full flex items-center justify-center text-gray-600">
                  {job.icon}
                </div>
                <h3 className="text-2xl font-extrabold text-gray-900">{job.title}</h3>
              </div>
              
              <p className="text-gray-600 text-base leading-relaxed font-medium mb-8 flex-grow">
                {job.description}
              </p>

              <div className="mt-auto pt-6 border-t border-gray-100">
                <Link to="/reach-us">
                  <button className="group flex items-center gap-3 text-sm font-bold text-gray-900 hover:text-[#E8363A] transition-colors uppercase tracking-wider">
                    Express Interest
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </Link>
              </div>

            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* SECTION 4: General Application CTA (Dark Matte) */}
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
            <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]"></div>
            
            <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
              <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight">
                Don't see your role?
              </h2>
              <p className="text-lg text-gray-400 mb-12 font-medium max-w-2xl leading-relaxed">
                Startups need all kinds of operational, creative, and technical talent. If you believe you can bring real value to a growing IT services company, write to us anyway. We read every email.
              </p>
              
              <Link to="/reach-us">
                <button className="group flex items-center justify-between gap-6 px-2 py-2 pl-8 rounded-full bg-white transition-colors border border-transparent">
                  <span className="text-base font-bold text-gray-900">Send An Open Application</span>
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

export default Career;