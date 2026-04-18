import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqData = [
  {
    question: "What does AIDANTECH do?",
    answer: "We are building IT service solutions designed to help businesses use technology more effectively. Our focus areas include AI & ML, automation, application development, and data services."
  },
  {
    question: "Is AIDANTECH currently taking on clients?",
    answer: "We are in our early building phase. If you are interested in working with us, we encourage you to reach out - early conversations help us shape what we build."
  },
  {
    question: "Where is AIDANTECH based?",
    answer: "We are registered and operating from Vadodara, Gujarat, India."
  },
  {
    question: "What industries do you work with?",
    answer: "We are designing our services to be applicable across industries - from retail and logistics to finance and healthcare. We will share more specific case studies as our work develops."
  },
  {
    question: "Do you work with startups or only established businesses?",
    answer: "Both. We believe growing businesses at every stage deserve access to good technology."
  },
  {
    question: "How do I get in touch?",
    answer: "Use the Reach Us page. We respond within one working day."
  },
  {
    question: "Are your services available outside India?",
    answer: "We are incorporated in India and currently focused on the Indian market. International enquiries are welcome and will be considered as we grow."
  },
  {
    question: "How do you price your services?",
    answer: "Pricing depends on scope and requirements. We do not publish fixed rates - reach out and we will have an honest conversation."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0); // Pehla question default open rakha hai

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full bg-white font-sans text-gray-900 pt-24 pb-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION 1: Opening */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          {/* Subtle Red Accent Line */}
          <div className="w-12 h-1.5 bg-[#E8363A] mx-auto mb-8 rounded-full"></div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight mb-6">
            Questions Worth Asking
          </h1>
          <p className="text-lg md:text-xl text-gray-600 font-medium max-w-2xl mx-auto">
            If you are thinking about working with us, these are the things most people want to know.
          </p>
        </motion.div>

        {/* SECTION 2: FAQ Accordion */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-4"
        >
          {faqData.map((faq, index) => (
            <div 
              key={index} 
              className={`border border-gray-200 rounded-2xl overflow-hidden transition-colors duration-300 ${
                openIndex === index ? 'bg-rose-50/30 border-[#E8363A]/30' : 'bg-white hover:border-gray-300'
              }`}
            >
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className={`text-lg font-bold transition-colors duration-300 pr-8 ${
                  openIndex === index ? 'text-[#E8363A]' : 'text-gray-900'
                }`}>
                  {faq.question}
                </span>
                <div className={`transition-colors duration-300 ${
                  openIndex === index ? 'text-[#E8363A]' : 'text-gray-400'
                }`}>
                  {openIndex === index ? <ChevronUp className="w-6 h-6 shrink-0" /> : <ChevronDown className="w-6 h-6 shrink-0" />}
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 text-gray-600 leading-relaxed font-medium text-base border-t border-gray-100 mt-1 pt-5">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </motion.div>

      </div>
    </div>
  );
};

export default FAQ;