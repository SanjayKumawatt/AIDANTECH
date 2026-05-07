// FAQ.jsx - AIDAN FAQ Page
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const faqData = [
  {
    label: "ABOUT THE PLATFORM",
    questions: [
      {
        q: "What is AIDAN?",
        a: "AIDAN is a cloud-native, modular business automation platform being built by AIDANTECH. It unifies AI and ML intelligence, robotic process automation, data analytics, and application infrastructure into a single operational environment - eliminating the need for disconnected tool stacks."
      },
      {
        q: "What stage is AIDAN currently at?",
        a: "AIDAN is currently at the MVP development stage. Core architecture, cloud infrastructure, and integration frameworks are under active development. We are simultaneously onboarding early access design partners to validate modules against real operational needs."
      },
      {
        q: "Who is AIDAN built for?",
        a: "AIDAN is built for growing SMBs, SaaS companies, and ops-heavy teams that are managing too many disconnected tools and want a unified, scalable platform to run their operations from."
      },
      {
        q: "What makes AIDAN different from other tools?",
        a: "Most tools solve one narrow problem. AIDAN is built as a unified operating layer - connecting CRM, automation, AI, data analytics, and application infrastructure in one coherent environment. AI is embedded into every workflow, not added as an optional extra."
      }
    ]
  },
  {
    label: "EARLY ACCESS PROGRAM",
    questions: [
      {
        q: "What is the Early Access Program?",
        a: "The Early Access Program is how we are onboarding our first users. Early access partners work directly with our team to use AIDAN's core modules, provide structured feedback, and shape the product roadmap before general availability."
      },
      {
        q: "Who should apply for early access?",
        a: "You should apply if you are a founder, operations leader, or SaaS team managing 10 or more software tools and spending significant time on manual processes. We are looking for teams with real operational challenges that AIDAN is designed to solve."
      },
      {
        q: "What do early access partners get?",
        a: "Early access partners receive direct product influence over features and priorities, priority onboarding with dedicated support from our founding team, early adopter pricing locked in for life, and first access to new modules before general release."
      },
      {
        q: "Is there a cost to join early access?",
        a: "Early access pricing details are shared directly with approved applicants. We offer flexible models designed for early-stage and growing teams. There is no commitment required to apply."
      }
    ]
  },
  {
    label: "TECHNICAL QUESTIONS",
    questions: [
      {
        q: "What is AIDAN built on?",
        a: "AIDAN is built on a modern cloud-native stack - React and TypeScript on the frontend, Node.js on the backend, PostgreSQL for data storage, and leading cloud infrastructure for compute, storage, and managed services. AI capabilities are powered by LLM APIs with custom processing pipelines."
      },
      {
        q: "Is AIDAN secure?",
        a: "Security is foundational to AIDAN's architecture - not an afterthought. We are implementing JWT and OAuth 2.0 authentication, role-based access controls, encrypted data storage, and audit logging across all modules from day one."
      },
      {
        q: "Will AIDAN integrate with tools I already use?",
        a: "Yes. AIDAN's Integration Framework includes pre-built connectors for popular CRMs, communication tools, project managers, and finance platforms - plus REST API and webhook support for custom integrations with any system."
      },
      {
        q: "When will AIDAN be generally available?",
        a: "We are not announcing a general availability date yet. Our focus right now is on completing the MVP, validating core modules with early access partners, and shipping a product that genuinely solves the problem. We will announce timelines when we are confident in them."
      }
    ]
  }
];

const FAQ = () => {
  // State to track which accordion item is open (only one at a time)
  const [openId, setOpenId] = useState(null);

  const toggleAccordion = (id) => {
    setOpenId(openId === id ? null : id);
  };

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="w-full bg-white font-sans text-gray-900 pt-28 pb-20">
      
      {/* SECTION 1: Hero */}
      <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20 text-center flex flex-col items-center">
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }}
          variants={fadeUpVariant}
          className="max-w-3xl flex flex-col items-center"
        >
          <span className="text-sm font-bold text-[#E8363A] tracking-widest uppercase block mb-6">
            FAQ
          </span>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight mb-8">
            Everything You Need to Know <br className="hidden md:block" />
            <span className="text-[#E8363A]">About AIDAN.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 font-medium leading-relaxed">
            We have answered the most common questions about our platform, early access program, and what we are building.
          </p>
        </motion.div>
      </section>

      {/* SECTION 2: FAQ Accordion */}
      <section className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-32">
        {faqData.map((group, groupIdx) => (
          <motion.div 
            key={groupIdx}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeUpVariant}
            className="mb-16"
          >
            {/* Group Label */}
            <h2 className="text-sm font-bold text-gray-400 tracking-widest uppercase mb-8 ml-2">
              {group.label}
            </h2>
            
            {/* Questions List */}
            <div className="space-y-4">
              {group.questions.map((item, qIdx) => {
                const uniqueId = `g${groupIdx}-q${qIdx}`;
                const isOpen = openId === uniqueId;

                return (
                  <div 
                    key={uniqueId} 
                    className={`border rounded-2xl transition-colors duration-300 overflow-hidden ${
                      isOpen 
                        ? 'border-[#E8363A] bg-rose-50/30' 
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <button 
                      onClick={() => toggleAccordion(uniqueId)} 
                      className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-[#E8363A] focus:ring-inset rounded-2xl"
                    >
                      <span className={`text-lg font-bold pr-8 transition-colors ${isOpen ? 'text-[#E8363A]' : 'text-gray-900'}`}>
                        {item.q}
                      </span>
                      <ChevronDown 
                        className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-[#E8363A]' : 'text-gray-400'
                        }`} 
                      />
                    </button>
                    
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                        >
                          <div className="px-6 pb-6 pt-2 text-gray-600 font-medium leading-relaxed">
                            {item.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        ))}
      </section>

      {/* SECTION 3: Still Have Questions CTA */}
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
              Still Have Questions?
            </h2>
            <p className="text-gray-600 text-lg mb-10 font-medium">
              Reach out directly - we respond within 48 business hours.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/reach-us">
                <button className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-900 px-8 py-4 rounded-full font-bold transition-colors w-full sm:w-auto">
                  Contact Us
                </button>
              </Link>
              <Link to="/early-access">
                <button className="bg-[#E8363A] hover:bg-[#c92e31] text-white px-8 py-4 rounded-full font-bold transition-colors inline-flex items-center justify-center gap-2 w-full sm:w-auto">
                  Apply for Early Access <ArrowUpRight className="w-5 h-5" />
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default FAQ;