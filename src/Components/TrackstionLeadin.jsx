// NEW COMPONENT - TractionValidation.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Users, Rocket, LayoutTemplate } from 'lucide-react';
import { Link } from 'react-router-dom';

const TractionValidation = () => {
  const milestones = [
    {
      icon: <LayoutTemplate className="w-5 h-5 text-gray-700" />,
      title: "MVP Architecture Complete",
      description: "Cloud-native infrastructure and core automation modules are fully scoped and engineered.",
      status: "Completed",
      active: false
    },
    {
      icon: <Users className="w-5 h-5 text-gray-700" />,
      title: "SMB Problem Validation",
      description: "Conducting deep-dive validation sessions with local businesses to ensure perfect market-fit.",
      status: "In Progress",
      active: true
    },
    {
      icon: <Rocket className="w-5 h-5 text-gray-700" />,
      title: "Design Partner Program",
      description: "Early design partner onboarding is underway to test real-world workflows in closed beta.",
      status: "In Progress",
      active: true
    }
  ];

  return (
    <section className="w-full bg-gray-900 py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-6">
            Built With Real Businesses in Mind
          </h2>
          <p className="text-lg text-gray-400 font-medium">
            We aren't building in a vacuum. The AIDAN platform is being shaped alongside active business owners, ensuring our automation solves real operational bottlenecks.
          </p>
        </div>

        {/* Traction Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {milestones.map((milestone, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-800 border border-gray-700 rounded-2xl p-8 flex flex-col h-full"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 bg-gray-700 rounded-xl flex items-center justify-center">
                  {milestone.icon}
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                  milestone.active ? 'bg-blue-900/50 text-blue-400 border border-blue-800' : 'bg-green-900/50 text-green-400 border border-green-800'
                }`}>
                  {milestone.status}
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{milestone.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed flex-grow">
                {milestone.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Waitlist CTA Banner - Matte styling, no shine */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 border border-gray-200"
        >
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Early Access Waitlist is Open</h3>
            <p className="text-gray-600 font-medium">Secure your spot to get priority onboarding and early adopter pricing when we launch.</p>
          </div>
          <Link to="/early-access" className="flex-shrink-0">
            <button className="bg-[#E8363A] hover:bg-[#c92e31] text-white px-8 py-4 rounded-full font-bold transition-colors w-full md:w-auto">
              Join the Waitlist Now
            </button>
          </Link>
        </motion.div>

      </div>
    </section>
  );
};

export default TractionValidation;