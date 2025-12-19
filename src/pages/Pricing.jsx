import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Check, Zap, Rocket, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      price: "Free",
      desc: "Perfect for testing ideas",
      features: [
        "3 Blueprints per month",
        "Basic Market Analysis",
        "Standard Export (PDF)",
        "Community Support"
      ],
      icon: Zap,
      recommended: false
    },
    {
      name: "Pro",
      price: "$29",
      desc: "For serious founders",
      features: [
        "Unlimited Blueprints",
        "Deep Market & Competitor Data",
        "The Prophecy (Future Roadmap)",
        "Priority Support",
        "Team Collaboration"
      ],
      icon: Rocket,
      recommended: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      desc: "For incubators & VCs",
      features: [
        "API Access",
        "White-label Reports",
        "Custom AI Models",
        "Dedicated Account Manager",
        "SLA Guarantee"
      ],
      icon: Star,
      recommended: false
    }
  ];

  const navigate = useNavigate();

  const handlePlanClick = (planName) => {
    if (planName === "Starter") {
      navigate('/dashboard');
    } else if (planName === "Pro") {
      alert("Paid plans are not available yet.");
    } else {
      window.location.href = "mailto:sales@blueprynt.ai";
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg text-white flex flex-col relative">
      <Navbar />
      
      <main className="flex-grow w-full max-w-7xl mx-auto px-6 pt-32 pb-20 flex flex-col items-center">
        <div className="w-full text-center mb-20">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Simple, Transparent Pricing</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Choose the plan that fits your ambition. No hidden fees. Cancel anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className={`relative h-full flex flex-col ${plan.recommended ? 'border-brand-500 shadow-[0_0_30px_rgba(14,165,233,0.15)]' : ''}`}>
                {plan.recommended && (
                  <div className="absolute top-0 right-0 bg-brand-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                    RECOMMENDED
                  </div>
                )}
                
                <div className="mb-6">
                  <div className="p-3 bg-white/5 rounded-xl w-fit mb-4">
                    <plan.icon className={`w-6 h-6 ${plan.recommended ? 'text-brand-400' : 'text-gray-400'}`} />
                  </div>
                  <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{plan.desc}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    {plan.price !== 'Free' && plan.price !== 'Custom' && <span className="text-gray-500">/mo</span>}
                  </div>
                </div>

                <div className="flex-1 space-y-4 mb-8">
                  {plan.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm text-gray-300">
                      <div className="p-0.5 rounded-full bg-green-500/20 text-green-400">
                        <Check className="w-3 h-3" />
                      </div>
                      {feat}
                    </div>
                  ))}
                </div>

                <Button 
                  variant={plan.recommended ? "glow" : "outline"} 
                  className="w-full"
                  onClick={() => handlePlanClick(plan.name)}
                >
                  {plan.price === 'Custom' ? 'Contact Sales' : 'Get Started'}
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
};
