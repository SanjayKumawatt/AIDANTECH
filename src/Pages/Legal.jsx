import React from 'react';
import { motion } from 'framer-motion';

const LegalPage = () => {
  // Animation Variants for a simple, clean fade-in
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="w-full bg-white font-sans text-gray-900 pt-24 pb-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <motion.div 
          initial="hidden" 
          animate="visible" 
          variants={fadeUpVariant}
          className="mb-16"
        >
          {/* Subtle red accent line to match site aesthetic */}
          <div className="w-12 h-1.5 bg-[#E8363A] mb-8 rounded-full"></div>
          
          <h1 className="text-3xl md:text-5xl font-black leading-tight tracking-tight text-gray-900">
            SITE TERMS & DATA PRACTICES
          </h1>
        </motion.div>

        {/* Legal Prose Content */}
        <motion.div 
          initial="hidden" 
          animate="visible" 
          variants={fadeUpVariant}
          className="space-y-12"
        >
          
          {/* About This Page */}
          <section>
            <h2 className="text-xl font-extrabold text-gray-900 mb-4 tracking-tight">
              About This Page
            </h2>
            <p className="text-base md:text-lg text-gray-600 font-medium leading-relaxed">
              This document outlines the framework guiding our data collection and handling practices, alongside the terms that govern your interaction with our digital presence. We value clarity and aim to present our operational practices without unnecessary legal jargon.
            </p>
          </section>

          {/* Who We Are */}
          <section>
            <h2 className="text-xl font-extrabold text-gray-900 mb-4 tracking-tight">
              Who We Are
            </h2>
            <p className="text-base md:text-lg text-gray-600 font-medium leading-relaxed">
              We operate as AIDANTECH SOLUTIONS PRIVATE LIMITED. Our registered business operations are located at 502 Neptune Edge, Sarabhai Marg Village, Racecourse, Vadodara, Gujarat 390007.
            </p>
          </section>

          {/* Information We Collect */}
          <section>
            <h2 className="text-xl font-extrabold text-gray-900 mb-4 tracking-tight">
              Information We Collect
            </h2>
            <p className="text-base md:text-lg text-gray-600 font-medium leading-relaxed">
              We only collect the information that you voluntarily choose to share with us through our contact mechanisms. This is limited strictly to your full name, email address, optional organisation name, and the specific contents of the message you submit.
            </p>
          </section>

          {/* How We Use Your Information */}
          <section>
            <h2 className="text-xl font-extrabold text-gray-900 mb-4 tracking-tight">
              How We Use Your Information
            </h2>
            <p className="text-base md:text-lg text-gray-600 font-medium leading-relaxed">
              The information we gather is utilised exclusively to respond to your direct enquiries and to facilitate meaningful business conversations. Your data is strictly internal to our operations; it is never sold, rented, or shared with third parties for marketing or promotional purposes.
            </p>
          </section>

          {/* Data Retention */}
          <section>
            <h2 className="text-xl font-extrabold text-gray-900 mb-4 tracking-tight">
              Data Retention
            </h2>
            <p className="text-base md:text-lg text-gray-600 font-medium leading-relaxed">
              We retain your contact information and communication history only for the duration necessary to adequately fulfill the purpose of your enquiry, or to maintain an active, ongoing professional relationship between our organisations.
            </p>
          </section>

          {/* Your Rights */}
          <section>
            <h2 className="text-xl font-extrabold text-gray-900 mb-4 tracking-tight">
              Your Rights
            </h2>
            <p className="text-base md:text-lg text-gray-600 font-medium leading-relaxed">
              You maintain control over your personal data. You have the right to request access to view the information we hold about you. Furthermore, you may request that we correct any inaccuracies or completely delete your data from our systems. To exercise these rights, please email us directly at contact@aidantechsolutions.in. We will review and respond to all such requests within 30 days.
            </p>
          </section>

          {/* Cookies */}
          <section>
            <h2 className="text-xl font-extrabold text-gray-900 mb-4 tracking-tight">
              Cookies
            </h2>
            <p className="text-base md:text-lg text-gray-600 font-medium leading-relaxed">
              Our website may utilize basic cookies that are essential for the underlying site functionality and to help us understand broad, non-identifiable traffic patterns. We do not deploy intrusive tracking mechanisms or third-party advertising cookies.
            </p>
          </section>

          {/* Security Commitment */}
          <section>
            <h2 className="text-xl font-extrabold text-gray-900 mb-4 tracking-tight">
              Security Commitment
            </h2>
            <p className="text-base md:text-lg text-gray-600 font-medium leading-relaxed">
              We are committed to applying appropriate security measures on launch.
            </p>
          </section>

          {/* Governing Law */}
          <section>
            <h2 className="text-xl font-extrabold text-gray-900 mb-4 tracking-tight">
              Governing Law
            </h2>
            <p className="text-base md:text-lg text-gray-600 font-medium leading-relaxed">
              These terms are governed by the laws of India. Disputes will be subject to the jurisdiction of courts in Vadodara, Gujarat.
            </p>
          </section>

          {/* Terms Of Use */}
          <section>
            <h2 className="text-xl font-extrabold text-gray-900 mb-4 tracking-tight">
              Terms Of Use
            </h2>
            <p className="text-base md:text-lg text-gray-600 font-medium leading-relaxed">
              These terms govern your use of this website. They establish the foundational rules and guidelines for interacting with our digital content and services.
            </p>
          </section>

          {/* Contact */}
          <section className="pt-8 border-t border-gray-100">
            <h2 className="text-xl font-extrabold text-gray-900 mb-4 tracking-tight">
              Contact
            </h2>
            <p className="text-base md:text-lg text-gray-600 font-medium leading-relaxed">
              For any data requests, privacy concerns, or legal queries regarding this page, please write to us at <a href="mailto:contact@aidantechsolutions.in" className="text-gray-900 font-bold hover:text-[#E8363A] transition-colors border-b border-transparent hover:border-[#E8363A]">contact@aidantechsolutions.in</a>.
            </p>
          </section>

        </motion.div>
      </div>
    </div>
  );
};

export default LegalPage;