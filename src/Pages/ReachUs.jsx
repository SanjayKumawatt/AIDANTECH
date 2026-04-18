import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Mail, Clock, Info, CheckCircle2 } from 'lucide-react';

const ReachUs = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Yahan tera backend API call aayega (e.g., fetch ya axios)
    // Abhi UI demo ke liye direct state change kar rahe hain
    setIsSubmitted(true);
  };

  // Animation Variants
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
    exit: { opacity: 0, scale: 0.95, transition: { duration: 0.3 } }
  };

  return (
    <div className="w-full bg-white font-sans text-gray-900 pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* LEFT SIDE: Opening & Direct Contact */}
          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={fadeUpVariant}
            className="flex-1 lg:max-w-xl flex flex-col"
          >
            {/* Heading */}
            <div className="w-12 h-1.5 bg-[#E8363A] mb-8 rounded-full"></div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight mb-12">
              Let's Start A <br />
              <span className="text-gray-400">Conversation.</span>
            </h1>

            {/* 3 Honest Pre-notes */}
            <div className="space-y-8 mb-16">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center shrink-0 mt-1">
                  <span className="text-sm font-bold text-gray-500">1</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">We are early stage</h3>
                  <p className="text-gray-600 font-medium leading-relaxed">
                    We are building, not yet launched. Your enquiry helps shape what we ultimately build.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center shrink-0 mt-1">
                  <span className="text-sm font-bold text-gray-500">2</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">Fast, real responses</h3>
                  <p className="text-gray-600 font-medium leading-relaxed">
                    We respond within one working day. Every message gets a real reply, not an automated template.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center shrink-0 mt-1">
                  <span className="text-sm font-bold text-gray-500">3</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">No commitment needed</h3>
                  <p className="text-gray-600 font-medium leading-relaxed">
                    Reaching out is just a conversation. Nothing more. We don't do aggressive sales pitches.
                  </p>
                </div>
              </div>
            </div>

            {/* SECTION 3: Direct Contact Information */}
            <div className="mt-auto bg-gray-50 border border-gray-100 p-8 rounded-3xl">
              <h4 className="text-sm font-black text-gray-900 uppercase tracking-widest mb-6">
                Direct Contact
              </h4>
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-[#E8363A] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Email</span>
                    {/* Placeholder as requested, client to confirm */}
                    <a href="mailto:contact@aidantechsolutions.in" className="text-base font-semibold text-gray-900 hover:text-[#E8363A] transition-colors">
                      contact@aidantechsolutions.in
                    </a>
                  </div>
                </li>
                
                <li className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#E8363A] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Registered Office</span>
                    <span className="text-base font-medium text-gray-700 leading-relaxed">
                      502 Neptune Edge, Sarabhai Marg Village,<br />
                      Racecourse, Vadodara, Gujarat 390007
                    </span>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-[#E8363A] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Response Time</span>
                    <span className="text-base font-medium text-gray-700">
                      We respond within one working day.
                    </span>
                  </div>
                </li>
              </ul>
            </div>

          </motion.div>

          {/* RIGHT SIDE: Dynamic Form Area */}
          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={fadeUpVariant}
            className="flex-1 w-full"
          >
            <div className="bg-white border border-gray-200 rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden min-h-[600px] flex flex-col justify-center">
              
              <AnimatePresence mode="wait">
                
                {/* STATE 1: The Form */}
                {!isSubmitted ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4 }}
                  >
                    <h3 className="text-2xl font-extrabold text-gray-900 mb-8">
                      Send us a message
                    </h3>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      
                      {/* Full Name */}
                      <div>
                        <label htmlFor="fullName" className="block text-sm font-bold text-gray-700 mb-2">
                          Full Name <span className="text-[#E8363A]">*</span>
                        </label>
                        <input 
                          type="text" 
                          id="fullName" 
                          required
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900 focus:outline-none focus:border-[#E8363A] focus:bg-white transition-colors"
                          placeholder="Jane Doe"
                        />
                      </div>

                      {/* Email Address */}
                      <div>
                        <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2">
                          Email Address <span className="text-[#E8363A]">*</span>
                        </label>
                        <input 
                          type="email" 
                          id="email" 
                          required
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900 focus:outline-none focus:border-[#E8363A] focus:bg-white transition-colors"
                          placeholder="jane@company.com"
                        />
                      </div>

                      {/* Organisation Name (Optional) */}
                      <div>
                        <label htmlFor="organisation" className="block text-sm font-bold text-gray-700 mb-2">
                          Organisation Name <span className="text-gray-400 font-normal">(Optional)</span>
                        </label>
                        <input 
                          type="text" 
                          id="organisation" 
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900 focus:outline-none focus:border-[#E8363A] focus:bg-white transition-colors"
                          placeholder="Your Company Ltd."
                        />
                      </div>

                      {/* Nature of Enquiry */}
                      <div>
                        <label htmlFor="enquiryType" className="block text-sm font-bold text-gray-700 mb-2">
                          Nature of Enquiry <span className="text-[#E8363A]">*</span>
                        </label>
                        <select 
                          id="enquiryType" 
                          required
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900 focus:outline-none focus:border-[#E8363A] focus:bg-white transition-colors appearance-none cursor-pointer"
                        >
                          <option value="" disabled selected>Select an option</option>
                          <option value="general">General Enquiry</option>
                          <option value="service">Service Interest</option>
                          <option value="career">Career</option>
                          <option value="partnership">Partnership</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      {/* Message */}
                      <div>
                        <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-2">
                          Your Message <span className="text-[#E8363A]">*</span>
                        </label>
                        <textarea 
                          id="message" 
                          rows="4" 
                          required
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-base text-gray-900 focus:outline-none focus:border-[#E8363A] focus:bg-white transition-colors resize-y"
                          placeholder="Tell us what you're building..."
                        ></textarea>
                      </div>

                      {/* Submit Button */}
                      <button 
                        type="submit"
                        className="w-full bg-[#E8363A] hover:bg-red-700 text-white font-bold text-lg py-4 rounded-full transition-colors duration-300 mt-4 focus:outline-none"
                      >
                        Start The Conversation
                      </button>

                    </form>
                  </motion.div>
                ) : (
                  
                  /* STATE 2: Modern Success Message (No Alert) */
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
                      Message Received
                    </h3>
                    <p className="text-lg text-gray-600 font-medium leading-relaxed max-w-sm mb-8">
                      Thank you for reaching out. We have received your details and will get back to you within one working day.
                    </p>
                    <button 
                      onClick={() => setIsSubmitted(false)}
                      className="text-sm font-bold text-gray-500 hover:text-[#E8363A] transition-colors border-b border-transparent hover:border-[#E8363A] pb-0.5"
                    >
                      Send another message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
              
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default ReachUs;