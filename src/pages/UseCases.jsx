import React from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Card } from '../components/ui/Card';
import { motion } from 'framer-motion';
import { Lightbulb, Rocket, Briefcase, GraduationCap } from 'lucide-react';

export const UseCases = () => {
  const cases = [
    {
      title: "Solo Founders",
      desc: "Validate your weekend project idea instantly. Get a roadmap before writing a single line of code.",
      icon: Lightbulb,
      color: "text-yellow-400",
      bg: "bg-yellow-500/10"
    },
    {
      title: "Early Stage Startups",
      desc: "Generate professional documentation for investors. Create pitch deck content and technical architecture in minutes.",
      icon: Rocket,
      color: "text-brand-400",
      bg: "bg-brand-500/10"
    },
    {
      title: "Product Managers",
      desc: "Draft PRDs and technical specs for new features. Analyze market impact and competitor landscape effortlessly.",
      icon: Briefcase,
      color: "text-purple-400",
      bg: "bg-purple-500/10"
    },
    {
      title: "Students & Hackathons",
      desc: "Go from idea to execution plan during a hackathon. Save hours on planning and focus on building.",
      icon: GraduationCap,
      color: "text-green-400",
      bg: "bg-green-500/10"
    }
  ];

  return (
    <div className="min-h-screen bg-dark-bg text-white">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-6 py-32">
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Built for Visionaries</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Whether you're hacking on the weekend or planning a Series A venture, Blueprynt accelerates your journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {cases.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="flex items-start gap-6 p-8 hover:border-brand-500/30 transition-colors group">
                <div className={`p-4 rounded-xl ${item.bg} ${item.color} group-hover:scale-110 transition-transform`}>
                  <item.icon className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-gray-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
