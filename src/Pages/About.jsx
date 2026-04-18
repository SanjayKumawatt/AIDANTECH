import React from 'react';
import { motion } from 'framer-motion';
import { Eye, ShieldCheck, Rocket, MapPin, Calendar, Briefcase, Activity } from 'lucide-react';

const AboutUs = () => {
  // Framer motion variants for clean fade-ups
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

  return (
    <div className="w-full bg-white font-sans text-gray-900 pt-24 pb-20">
      
      {/* SECTION 1: Hero / Opening Observation */}
      <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-32">
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariant}
          className="max-w-4xl"
        >
          {/* Bold 2-line observation */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight mb-8">
            Technology is advancing rapidly, yet growing businesses are left grappling with <span className="text-[#E8363A]">fragmented, complex systems.</span>
          </h1>
          
          {/* Forward-looking solution statement */}
          <p className="text-lg md:text-xl text-gray-600 font-medium leading-relaxed max-w-3xl">
            AIDANTECH is being built to bridge this critical gap. We are actively engineering intelligent, scalable digital infrastructure designed to make true enterprise-grade technology accessible, actionable, and aligned with your operational reality.
          </p>
        </motion.div>

        {/* Hero Image - Matte finish overlay */}
        <motion.div 
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full h-64 md:h-96 mt-16 rounded-3xl overflow-hidden relative bg-gray-100"
        >
          <div className="absolute inset-0 bg-gray-900/10 mix-blend-multiply z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1400&auto=format&fit=crop" 
            alt="Modern IT Infrastructure Observation" 
            className="absolute inset-0 w-full h-full object-cover z-0 grayscale-[20%]"
          />
        </motion.div>
      </section>

      {/* SECTION 2: The Gap We're Filling */}
      <section className="w-full bg-gray-50 border-y border-gray-100 py-24 mb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-12 lg:gap-24 items-start">
            
            {/* Left: Heading */}
            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }}
              variants={fadeUpVariant}
              className="flex-1 md:max-w-sm"
            >
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
                The Problem <br className="hidden md:block" />
                <span className="text-[#E8363A]">We Saw.</span>
              </h2>
            </motion.div>

            {/* Right: Honest Gap Description */}
            <motion.div 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true }}
              variants={fadeUpVariant}
              className="flex-1"
            >
              <div className="border-l-2 border-[#E8363A] pl-6 py-1">
                <p className="text-lg text-gray-700 leading-relaxed font-medium mb-4">
                  The IT services market is saturated with agencies that prioritize flashy deliverables over actual operational impact. Growing businesses often find themselves trapped between rigid legacy software and overly complex enterprise tools they don't need or understand.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed font-medium">
                  We noticed a distinct lack of honest engineering partners. There is a missing middle layer: technology teams that speak plain business logic and build exclusively for scalability. That is the exact space AIDANTECH is being designed to occupy.
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* SECTION 3: What We Stand For */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-32">
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }}
          variants={fadeUpVariant}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
            What We Stand For
          </h2>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* Card 1 */}
          <motion.div variants={fadeUpVariant} className="border border-gray-200 bg-white rounded-2xl p-8 hover:border-[#E8363A] transition-colors">
            <div className="w-12 h-12 bg-rose-50 border border-rose-100 rounded-full flex items-center justify-center mb-6">
              <Eye className="w-6 h-6 text-[#E8363A]" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Clarity</h3>
            <p className="text-gray-600 leading-relaxed text-sm">
              Technology that is understandable, not just impressive. We translate complex software architectures into clear, transparent roadmaps so you always know what is being built.
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div variants={fadeUpVariant} className="border border-gray-200 bg-white rounded-2xl p-8 hover:border-[#E8363A] transition-colors">
            <div className="w-12 h-12 bg-rose-50 border border-rose-100 rounded-full flex items-center justify-center mb-6">
              <ShieldCheck className="w-6 h-6 text-[#E8363A]" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Accountability</h3>
            <p className="text-gray-600 leading-relaxed text-sm">
              A team that owns outcomes, not just deliverables. We are designing our processes to ensure that the systems we engineer drive measurable, real-world success for your operations.
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div variants={fadeUpVariant} className="border border-gray-200 bg-white rounded-2xl p-8 hover:border-[#E8363A] transition-colors">
            <div className="w-12 h-12 bg-rose-50 border border-rose-100 rounded-full flex items-center justify-center mb-6">
              <Rocket className="w-6 h-6 text-[#E8363A]" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Ambition</h3>
            <p className="text-gray-600 leading-relaxed text-sm">
              Building for where businesses are going, not where they are. Our infrastructure is being actively designed to scale seamlessly alongside your most aggressive growth targets.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* SECTION 4: Company Facts (Honest Data) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }}
          variants={fadeUpVariant}
          className="relative bg-gray-900 rounded-[3rem] overflow-hidden flex flex-col lg:flex-row"
        >
          {/* Subtle Matte Texture for Dark Card */}
          <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none"></div>

          {/* Content Side */}
          <div className="flex-1 p-10 md:p-16 lg:p-20 z-10 flex flex-col justify-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-10 tracking-tight">
              Company Facts
            </h2>
            
            <ul className="space-y-8">
              
              
              {/* Fact 2 */}
              <li className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-[#E8363A] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Registered Address</span>
                  <span className="text-lg font-medium text-white leading-relaxed">
                    502 Neptune Edge, Sarabhai Marg Village,<br />
                    Racecourse, Vadodara, Gujarat 390007
                  </span>
                </div>
              </li>

              {/* Fact 3 */}
              <li className="flex items-start gap-4">
                <Briefcase className="w-6 h-6 text-[#E8363A] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Activity</span>
                  <span className="text-lg font-medium text-white">IT Services</span>
                </div>
              </li>

              {/* Fact 4 */}
              <li className="flex items-start gap-4">
                <Activity className="w-6 h-6 text-[#E8363A] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Status</span>
                  <span className="inline-flex items-center gap-2 px-3 py-1 mt-1 rounded-full bg-[#E8363A]/10 border border-[#E8363A]/20 text-[#E8363A] text-sm font-semibold">
                    <span className="w-2 h-2 rounded-full bg-[#E8363A] animate-pulse"></span>
                    Actively building - pre-launch phase
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Image Side */}
          <div className="flex-1 relative min-h-[300px] lg:min-h-full">
            {/* Gradient overlay to blend image into the dark card */}
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-gray-900 to-transparent z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1000&auto=format&fit=crop" 
              alt="AIDANTECH Team Planning" 
              className="absolute inset-0 w-full h-full object-cover grayscale-[30%] opacity-80 z-0"
            />
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default AboutUs;