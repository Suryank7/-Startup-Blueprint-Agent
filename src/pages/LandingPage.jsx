import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Target, Layers, Globe, Cpu, Users, Github, Linkedin } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';

export const LandingPage = () => {
  const navigate = useNavigate();
  const [idea, setIdea] = useState("");

  const handleStart = (e) => {
    e.preventDefault();
    if (idea.trim()) {
      // Pass idea to dashboard via state
      navigate('/dashboard', { state: { initialIdea: idea } });
    }
  };

  const features = [
    { icon: Target, title: "Market Validation", desc: "Real-time analysis of TAM, SAM, and SOM using live data." },
    { icon: Layers, title: "Product Roadmap", desc: "Step-by-step MVP plan from concept to launch." },
    { icon: Zap, title: "Tech Stack", desc: "AI-recommended architecture and tool choices." },
    { icon: Users, title: "Investor Ready", desc: "Auto-generated pitch decks and funding strategies." },
    { icon: Globe, title: "GTM Strategy", desc: "Viral marketing channels and acquisition tactics." },
    { icon: Cpu, title: "AI Powered", desc: "Deep simulated reasoning for robust business logic." },
  ];

  return (
    <div className="min-h-screen bg-dark-bg text-white overflow-hidden selection:bg-brand-500/30">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-brand-900/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-indigo-900/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-sm font-medium mb-6">
              AI-Powered Startup Architect
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight mb-8">
              Turn your idea into an <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-indigo-400">
                Execution Blueprint
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              Blueprynt simulates a team of expert founders to validate, plan, and architect your startup in seconds. No more guessing.
            </p>
          </motion.div>

          {/* Quick Input */}
          <motion.form 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            onSubmit={handleStart}
            className="flex flex-col md:flex-row gap-4 max-w-xl mx-auto bg-white/5 p-2 rounded-2xl border border-white/10 backdrop-blur-sm"
          >
            <Input 
              placeholder="e.g. 'Uber for dog walking'..." 
              className="bg-transparent border-none focus:ring-0 text-lg py-3"
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
            />
            <Button size="lg" variant="glow" type="submit" className="shrink-0">
              Generate Blueprint
            </Button>
          </motion.form>
          
          <p className="mt-4 text-sm text-gray-500">Free to try ⋅ No credit card required</p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-6 relative z-10" id="features">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need to build</h2>
            <p className="text-gray-400">Comprehensive analysis across every dimension of your business.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => (
              <Card key={idx} hover className="group">
                <div className="mb-4 p-3 bg-brand-500/10 w-fit rounded-xl group-hover:bg-brand-500/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-brand-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 bg-dark-bg">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>© Blueprynt All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="https://suryankdom.netlify.app/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" title="Portfolio">
              <Globe className="w-5 h-5" />
            </a>
            <a href="https://github.com/Suryank7" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" title="GitHub">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/suryank7?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" title="LinkedIn">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
