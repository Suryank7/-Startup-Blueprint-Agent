import React from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Card } from '../components/ui/Card';
import { motion } from 'framer-motion';
import { Brain, Target, TrendingUp, Shield, FileText, Share2, Layers, Lightbulb, Zap } from 'lucide-react';

export const Features = () => {
  const features = [
    {
      title: "AI-Powered Analysis",
      desc: "Our advanced LLM engine acts as a co-founder, analyzing your idea against millions of data points to provide deep insights.",
      icon: Brain,
      color: "text-purple-400",
      bg: "bg-purple-500/10"
    },
    {
      title: "Market Intelligence",
      desc: "Get real-time TAM/SAM/SOM calculations and detailed competitor analysis to understand your position in the market.",
      icon: Target,
      color: "text-blue-400",
      bg: "bg-blue-500/10"
    },
    {
      title: "Strategic Roadmap",
      desc: "Receive a step-by-step 'Future History' roadmap that guides you from MVP to Series A and beyond.",
      icon: TrendingUp,
      color: "text-green-400",
      bg: "bg-green-500/10"
    },
    {
      title: "Risk Assessment",
      desc: "Identify potential pitfalls early with our comprehensive risk scoring and mitigation strategies.",
      icon: Shield,
      color: "text-red-400",
      bg: "bg-red-500/10"
    },
    {
      title: "Investor-Ready Reports",
      desc: "Export professional PDF blueprints that are ready to share with potential investors and stakeholders.",
      icon: FileText,
      color: "text-orange-400",
      bg: "bg-orange-500/10"
    },
    {
      title: "Tech Stack Recommendations",
      desc: "Get tailored technology choices for your frontend, backend, and infrastructure based on your specific needs.",
      icon: Layers,
      color: "text-cyan-400",
      bg: "bg-cyan-500/10"
    },
    {
      title: "Monetization Strategy",
      desc: "Explore diverse revenue models and pricing strategies optimized for your business type.",
      icon: Zap,
      color: "text-yellow-400",
      bg: "bg-yellow-500/10"
    },
    {
      title: "Smart Scaling",
      desc: "Plan your growth phases with precision, from user acquisition to team expansion.",
      icon: Share2,
      color: "text-pink-400",
      bg: "bg-pink-500/10"
    },
    {
      title: "Idea Validation",
      desc: "Instant viability scoring helps you decide whether to pivot or persevere before investing time and money.",
      icon: Lightbulb,
      color: "text-indigo-400",
      bg: "bg-indigo-500/10"
    }
  ];

  return (
    <div className="min-h-screen bg-dark-bg text-white flex flex-col relative">
      <Navbar />
      
      <main className="flex-grow w-full max-w-7xl mx-auto px-6 pt-32 pb-20 flex flex-col items-center">
        <div className="w-full text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
          >
            Everything You Need to Succeed
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-xl max-w-2xl mx-auto"
          >
            A complete toolkit for the modern founder. From ideation to execution, we've got you covered.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {features.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="h-full p-8 hover:bg-white/5 transition-all duration-300 border border-white/5 hover:border-brand-500/30 group">
                <div className={`p-3 rounded-xl w-fit mb-6 ${item.bg} ${item.color} group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-brand-300 transition-colors">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {item.desc}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};
