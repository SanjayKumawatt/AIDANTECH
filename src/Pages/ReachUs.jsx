// EarlyAccess.jsx - AIDAN Early Access Page
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Star, Lock, Users, Zap, Building2, Rocket, AppWindow, Activity } from 'lucide-react';

const EarlyAccess = () => {
  // Form State Setup
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    role: '',
    teamSize: '',
    tools: '',
    challenge: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  // Handle Input Changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle Form Submission (No <form> tag, so no e.preventDefault() needed)
  const handleSubmit = () => {
    // Basic validation to ensure required fields are filled before submitting
    if (formData.fullName && formData.email) {
      // API Call would go here
      setIsSubmitted(true);
    } else {
      alert("Please fill in your name and email to continue.");
    }
  };

  // Animation Variants
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
    exit: { opacity: 0, scale: 0.95, transition: { duration: 0.3 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  return (
    <div className="w-full bg-white font-sans text-gray-900 pt-28 pb-32">
      
      {/* SECTION 1 - Hero */}
      <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24 text-center flex flex-col items-center">
        <motion.div 
          initial="hidden" 
          animate="visible" 
          variants={fadeUpVariant}
          className="max-w-3xl flex flex-col items-center"
        >
          <span className="text-sm font-bold text-[#E8363A] tracking-widest uppercase block mb-6">
            Early Access
          </span>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight mb-8">
            Join the AIDAN <br className="hidden md:block" />
            <span className="text-[#E8363A]">Early Access Program.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 font-medium leading-relaxed mb-10">
            We are opening AIDAN to a select group of businesses before general launch. Early access partners shape the product, influence the roadmap, and lock in founding pricing - permanently.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <div className="flex items-center gap-2 bg-red-50 border border-red-100 px-5 py-2 rounded-full">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E8363A] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E8363A]"></span>
              </span>
              <span className="text-xs font-bold text-[#E8363A] tracking-wider uppercase">
                Waitlist Open
              </span>
            </div>
            <div className="flex items-center gap-2 bg-gray-100 border border-gray-200 px-5 py-2 rounded-full">
              <Lock className="w-4 h-4 text-gray-600" />
              <span className="text-xs font-bold text-gray-800 tracking-wider uppercase">
                Limited Spots
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* SECTION 2 - What You Get */}
      <section className="w-full bg-gray-50 border-y border-gray-100 py-24 mb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }}
            variants={fadeUpVariant}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="text-sm font-bold text-[#E8363A] tracking-widest uppercase block mb-4">
              Early Access Benefits
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
              Why Apply Now?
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
              { title: "Direct Product Influence", icon: <Star />, body: "Your feedback shapes features, module priorities, and the product roadmap - built around your real operational needs." },
              { title: "Founding Pricing - Locked Forever", icon: <Lock />, body: "Early access partners get the lowest pricing AIDAN will ever offer - locked in permanently, even after general launch." },
              { title: "Priority Onboarding", icon: <Users />, body: "Dedicated support from our founding team during onboarding - not a help article, a real person." },
              { title: "First Access to New Modules", icon: <Zap />, body: "Every new module and integration reaches early access partners first - before general availability." }
            ].map((benefit, index) => (
              <motion.div key={index} variants={fadeUpVariant} className="border border-gray-200 bg-white rounded-2xl p-8 hover:border-[#E8363A] transition-colors">
                <div className="w-12 h-12 bg-rose-50 border border-rose-100 rounded-full flex items-center justify-center mb-6">
                  <div className="w-6 h-6 text-[#E8363A]">{benefit.icon}</div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm font-medium">
                  {benefit.body}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECTION 3 - Who Should Apply */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }}
          variants={fadeUpVariant}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-bold text-[#E8363A] tracking-widest uppercase block mb-4">
            Is This For You?
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
            AIDAN Early Access Is Best For:
          </h2>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {[
            { title: "Growing SMBs managing 10+ SaaS tools", icon: <Building2 className="w-6 h-6 text-[#E8363A]" /> },
            { title: "Founders building scalable ops from day one", icon: <Rocket className="w-6 h-6 text-[#E8363A]" /> },
            { title: "SaaS teams needing unified internal tooling", icon: <AppWindow className="w-6 h-6 text-[#E8363A]" /> },
            { title: "Ops leaders eliminating manual processes", icon: <Activity className="w-6 h-6 text-[#E8363A]" /> }
          ].map((item, index) => (
            <motion.div key={index} variants={fadeUpVariant} className="bg-gray-50 border border-gray-200 rounded-2xl p-6 hover:-translate-y-1 transition-transform duration-300 flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-white rounded-xl border border-gray-200 flex items-center justify-center mb-4">
                {item.icon}
              </div>
              <h3 className="text-base font-bold text-gray-900 leading-snug">{item.title}</h3>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* SECTION 4 - Application Form */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }}
          variants={fadeUpVariant}
          className="text-center mb-10"
        >
          <span className="text-sm font-bold text-[#E8363A] tracking-widest uppercase block mb-4">
            Apply Now
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900 mb-4">
            Tell Us About Your Business.
          </h2>
          <p className="text-lg text-gray-600 font-medium">
            We review every application personally. No automated rejections.
          </p>
        </motion.div>

        <div className="bg-white border border-gray-200 rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden min-h-[600px] flex flex-col justify-center shadow-sm">
          <AnimatePresence mode="wait">
            
            {!isSubmitted ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
              >
                {/* Form wrapper using div instead of <form> */}
                <div className="space-y-6">
                  
                  {/* Grid for two-column inputs */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        Full Name <span className="text-[#E8363A]">*</span>
                      </label>
                      <input 
                        type="text" 
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900 focus:outline-none focus:border-[#E8363A] focus:bg-white transition-colors"
                        placeholder="Your full name"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        Email Address <span className="text-[#E8363A]">*</span>
                      </label>
                      <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900 focus:outline-none focus:border-[#E8363A] focus:bg-white transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Company Name */}
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        Company Name <span className="text-[#E8363A]">*</span>
                      </label>
                      <input 
                        type="text" 
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900 focus:outline-none focus:border-[#E8363A] focus:bg-white transition-colors"
                        placeholder="Your company name"
                      />
                    </div>

                    {/* Role */}
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">
                        Your Role <span className="text-[#E8363A]">*</span>
                      </label>
                      <input 
                        type="text" 
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900 focus:outline-none focus:border-[#E8363A] focus:bg-white transition-colors"
                        placeholder="e.g. Founder, Head of Ops"
                      />
                    </div>
                  </div>

                  {/* Team Size */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Team Size <span className="text-[#E8363A]">*</span>
                    </label>
                    <select 
                      name="teamSize"
                      value={formData.teamSize}
                      onChange={handleChange}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900 focus:outline-none focus:border-[#E8363A] focus:bg-white transition-colors appearance-none cursor-pointer"
                    >
                      <option value="" disabled>Select team size</option>
                      <option value="1-10">1–10 people</option>
                      <option value="11-50">11–50 people</option>
                      <option value="51-200">51–200 people</option>
                      <option value="200+">200+ people</option>
                    </select>
                  </div>

                  {/* Tools Currently Used */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Tools Currently Used <span className="text-gray-400 font-normal">(Optional)</span>
                    </label>
                    <textarea 
                      name="tools"
                      value={formData.tools}
                      onChange={handleChange}
                      rows="2" 
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900 focus:outline-none focus:border-[#E8363A] focus:bg-white transition-colors resize-y"
                      placeholder="e.g. HubSpot, Notion, Jira, Slack, Excel..."
                    ></textarea>
                  </div>

                  {/* Primary Challenge */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Primary Challenge <span className="text-[#E8363A]">*</span>
                    </label>
                    <textarea 
                      name="challenge"
                      value={formData.challenge}
                      onChange={handleChange}
                      rows="3" 
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900 focus:outline-none focus:border-[#E8363A] focus:bg-white transition-colors resize-y"
                      placeholder="What operational problem are you most frustrated by right now?"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button 
                    onClick={handleSubmit}
                    className="w-full bg-[#E8363A] hover:bg-red-700 text-white font-bold text-lg py-4 rounded-full transition-colors duration-300 mt-4 focus:outline-none"
                  >
                    Submit Application
                  </button>

                </div>
              </motion.div>
            ) : (
              
              /* STATE 2: Success Message */
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex flex-col items-center justify-center text-center h-full py-12"
              >
                <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center mb-6 border border-rose-100">
                  <CheckCircle2 className="w-10 h-10 text-[#E8363A]" />
                </div>
                <h3 className="text-3xl font-black text-gray-900 mb-4 tracking-tight">
                  Application Received
                </h3>
                <p className="text-lg text-gray-600 font-medium leading-relaxed max-w-md mb-8">
                  Thank you for applying to the AIDAN Early Access Program. We will review your details and respond within 48 business hours.
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="text-sm font-bold text-gray-500 hover:text-[#E8363A] transition-colors border-b border-transparent hover:border-[#E8363A] pb-0.5"
                >
                  Submit another application
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* SECTION 5 - Below Form Trust Lines */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-sm font-bold text-gray-500">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-gray-400" />
            No commitment required to apply.
          </span>
          <span className="hidden sm:inline text-gray-300">•</span>
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-gray-400" />
            We respond within 48 business hours.
          </span>
          <span className="hidden sm:inline text-gray-300">•</span>
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-gray-400" />
            Limited early access spots available.
          </span>
        </div>
      </section>

    </div>
  );
};

export default EarlyAccess;