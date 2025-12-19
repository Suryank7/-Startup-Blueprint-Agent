import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from '../components/layout/Navbar';
import { Button } from '../components/ui/Button';
import { Input, TextArea } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { generateBlueprint } from '../services/ai';
import { 
  Loader2, 
  BarChart3, 
  Code2, 
  DollarSign, 
  Rocket, 
  Target, 
  AlertTriangle,
  CheckCircle2,
  Share2,
  Download,
  ArrowRight,
  Scroll,
  Sparkles
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { jsPDF } from 'jspdf';
import { useUser, useClerk } from "@clerk/clerk-react";
import TypewriterEffect from '../components/ui/TypewriterEffect';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  },
  exit: { opacity: 0 }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export const Dashboard = () => {
  const location = useLocation();
  const [idea, setIdea] = useState(location.state?.initialIdea || "");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0); // 0: Input, 1: Loading, 2: Result
  const [blueprint, setBlueprint] = useState(null);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  const loadingSteps = [
    "Analyzing market potential...",
    "Identifying technical requirements...",
    "Simulating competitor response...",
    "Modeling financial projections...",
    "Synthesizing strategic blueprint..."
  ];
  const [loadingMsgIndex, setLoadingMsgIndex] = useState(0);

  useEffect(() => {
    if (loading) {
      const interval = setInterval(() => {
        setLoadingMsgIndex(prev => (prev + 1) % loadingSteps.length);
      }, 1500);
      return () => clearInterval(interval);
    }
  }, [loading]);

  const handleGenerate = async () => {
    if (!idea.trim()) return;
    
    setLoading(true);
    setStep(1);
    setError(null);

    try {
      const result = await generateBlueprint(idea);
      console.log("Blueprint Result:", result);
      setBlueprint(result); 
      setStep(2);
    } catch (err) {
      setError(err.message || "Failed to generate blueprint. Please check your API Key and try again.");
      setStep(0);
    } finally {
      setLoading(false);
    }
  };

  /* PDF Export Logic */
  const { user, isLoaded, isSignedIn } = useUser();
  const { openSignIn } = useClerk();

  const exportBlueprint = () => {
    if (!blueprint) return;

    // Gate Access
    if (!isSignedIn) {
        openSignIn();
        return;
    }

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    let yPos = 20;

    // Helper for adding text
    const addText = (text, size = 10, weight = 'normal', color = '#000000', align = 'left') => {
        doc.setFontSize(size);
        doc.setFont('helvetica', weight);
        doc.setTextColor(color);
        
        if (yPos > 280) {
            doc.addPage();
            yPos = 20;
        }

        if (align === 'center') {
            doc.text(text, pageWidth / 2, yPos, { align: 'center' });
        } else {
             const splitText = doc.splitTextToSize(text, pageWidth - (margin * 2));
             doc.text(splitText, margin, yPos);
             yPos += (splitText.length * size * 0.5) + 5; 
        }
    };

    // Title Page
    doc.setFillColor(15, 23, 42); // Dark Blue
    doc.rect(0, 0, pageWidth, 297, 'F');
    addText("STARTUP BLUEPRINT", 30, 'bold', '#FFFFFF', 'center');
    yPos += 20;
    addText(idea.substring(0, 50) + "...", 16, 'normal', '#94a3b8', 'center');
    yPos += 40;
    
    // reset y for content
    addText("CONFIDENTIAL - " + new Date().toLocaleDateString(), 10, 'italic', '#64748b', 'center');

    doc.addPage();
    yPos = 20;

    // Content Pages
    addText("Executive Summary", 18, 'bold', '#0f172a');
    yPos += 5;
    addText(blueprint.executive_summary, 12, 'normal', '#475569');
    yPos += 15;

    addText("The Prophecy (Future History)", 18, 'bold', '#7e22ce'); // Purple
    yPos += 5;
    blueprint.roadmap.timeline.forEach(item => {
        addText(`[${item.phase}] ${item.critical_event}`, 12, 'bold', '#0f172a');
        addText(item.milestone, 11, 'italic', '#475569');
        yPos += 5;
    });
    
    yPos += 10;
    addText("Financial Projections", 18, 'bold', '#0f172a');
    addText(`Year 1 Revenue: ${blueprint.financial_projections.revenue_year_1}`);
    addText(`Break Even: ${blueprint.financial_projections.break_even}`);

    doc.save('startup_prophecy_blueprint.pdf');
  };

  // Mock Data for charts if needed
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  // Tab Content renderer
  const renderTabContent = () => {
    if (!blueprint && step === 2) return <div>No data available</div>;

    const { 
        executive_summary, 
        viability_score, 
        risk_level, 
        time_to_mvp, 
        market_analysis, 
        tech_stack,
        financial_projections,
        gtm_strategy,
        team_structure
    } = blueprint || {};

    const chartData = market_analysis ? [
        { name: 'SAM', value: market_analysis.sam || 0 },
        { name: 'SOM', value: market_analysis.som || 0 },
        { name: 'TAM', value: market_analysis.tam || 0 },
    ] : [];

    switch (activeTab) {
      case 'overview':
        return (
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <motion.div variants={itemVariants} className="bg-green-500/10 p-4 rounded-xl border border-green-500/20 glass-panel">
                <div className="flex items-center gap-2 mb-2 text-green-400 font-semibold"><CheckCircle2 size={18} /> Viability Score</div>
                <div className="text-3xl font-bold text-white">{viability_score || 0}<span className="text-sm font-normal text-gray-400">/100</span></div>
              </motion.div>
              <motion.div variants={itemVariants} className="bg-yellow-500/10 p-4 rounded-xl border border-yellow-500/20 glass-panel">
                <div className="flex items-center gap-2 mb-2 text-yellow-400 font-semibold"><AlertTriangle size={18} /> Risk Level</div>
                <div className="text-3xl font-bold text-white">{risk_level || "Assessing"}</div>
              </motion.div>
              <motion.div variants={itemVariants} className="bg-blue-500/10 p-4 rounded-xl border border-blue-500/20 glass-panel">
                <div className="flex items-center gap-2 mb-2 text-blue-400 font-semibold"><Rocket size={18} /> Time to MVP</div>
                <div className="text-3xl font-bold text-white">{time_to_mvp || "TBD"}</div>
              </motion.div>
            </div>
            
            <Card className="relative overflow-hidden border-2 border-brand-500/30 bg-brand-900/10">
               {/* Blueprint Grid Background */}
               <div className="absolute inset-0 bg-[linear-gradient(rgba(14,165,233,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(14,165,233,0.05)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>
               
               {/* Corner Markers */}
               <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-brand-400"></div>
               <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-brand-400"></div>
               <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-brand-400"></div>
               <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-brand-400"></div>
               
               <h3 className="text-xl font-bold mb-4 font-mono text-brand-300 flex items-center gap-2">
                   <Target className="w-5 h-5 animate-pulse" /> EXECUTIVE_SUMMARY.md
               </h3>
               
               <div className="relative z-10 text-gray-200 leading-relaxed font-light text-lg">
                 {executive_summary ? (
                     <TypewriterEffect text={executive_summary} speed={10} />
                 ) : (
                     `Initializing Analysis Protocol for: ${idea}...`
                 )}
               </div>
            </Card>
          </motion.div>
        );
      case 'market':
        return (
          <div className="space-y-6">
             <Card>
              <h3 className="text-lg font-bold mb-4">Market Size Analysis (Millions)</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis type="number" stroke="#9CA3AF" />
                    <YAxis dataKey="name" type="category" stroke="#9CA3AF" width={50} />
                    <Tooltip contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151' }} />
                    <Bar dataKey="value" fill="#8884d8">
                        {chartData.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4">
                  <h4 className="font-semibold mb-2">Key Competitors</h4>
                  <div className="flex flex-wrap gap-2 mb-4">
                      {market_analysis?.competitors?.map((comp, idx) => (
                          <span key={idx} className="px-3 py-1 bg-white/10 rounded-full text-sm">{comp}</span>
                      ))}
                  </div>
                   <h4 className="font-semibold mb-2">Target Audience</h4>
                   <p className="text-gray-400 text-sm">{market_analysis?.target_audience}</p>
              </div>
             </Card>
          </div>
        );
      case 'tech':
          return (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                      <h3 className="text-lg font-bold mb-4 text-brand-400">Frontend</h3>
                      <ul className="list-disc list-inside text-gray-300 text-sm">
                          {tech_stack?.frontend?.map((item, idx) => <li key={idx}>{item}</li>)}
                      </ul>
                  </Card>
                  <Card>
                      <h3 className="text-lg font-bold mb-4 text-brand-400">Backend</h3>
                      <ul className="list-disc list-inside text-gray-300 text-sm">
                          {tech_stack?.backend?.map((item, idx) => <li key={idx}>{item}</li>)}
                      </ul>
                  </Card>
                   <Card>
                      <h3 className="text-lg font-bold mb-4 text-brand-400">Database</h3>
                      <ul className="list-disc list-inside text-gray-300 text-sm">
                          {tech_stack?.database?.map((item, idx) => <li key={idx}>{item}</li>)}
                      </ul>
                  </Card>
                   <Card>
                      <h3 className="text-lg font-bold mb-4 text-brand-400">AI & Infrastructure</h3>
                      <ul className="list-disc list-inside text-gray-300 text-sm">
                          {tech_stack?.infrastructure?.map((item, idx) => <li key={idx}>{item}</li>)}
                          {tech_stack?.ai_features?.map((item, idx) => <li key={idx} className="text-purple-300">{item}</li>)}
                      </ul>
                  </Card>
              </div>
          );
      case 'financials':
          return (
              <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card>
                        <h3 className="text-lg font-bold mb-2">Projected Revenue (Year 1)</h3>
                        <p className="text-3xl font-mono text-green-400">{financial_projections?.revenue_year_1 || "Calculating..."}</p>
                    </Card>
                     <Card>
                        <h3 className="text-lg font-bold mb-2">Break-Even Point</h3>
                        <p className="text-2xl font-mono text-white">{financial_projections?.break_even || "Calculating..."}</p>
                    </Card>
                  </div>
                  <Card>
                      <h3 className="text-lg font-bold mb-2">Monetization Strategy</h3>
                      <ul className="list-disc list-inside text-gray-300 text-sm">
                          {financial_projections?.monetization_strategy?.map((item, idx) => <li key={idx}>{item}</li>)}
                      </ul>
                  </Card>
              </div>
          );
      case 'strategy':
        return (
          <div className="space-y-4">
            <Card>
              <h3 className="text-lg font-bold mb-2">GTM Strategy & Launch</h3>
              <p className="text-gray-300 mb-4">{gtm_strategy?.launch_plan}</p>
              
              <h4 className="font-semibold text-brand-300 mb-2">Marketing Channels</h4>
              <div className="flex flex-wrap gap-2 mb-4">
                {gtm_strategy?.marketing_channels?.map((channel, idx) => (
                   <span key={idx} className="px-2 py-1 bg-brand-500/20 text-brand-200 text-xs rounded border border-brand-500/30">{channel}</span>
                ))}
              </div>

               <h4 className="font-semibold text-brand-300 mb-2">Viral Loops</h4>
               <ul className="list-disc list-inside text-gray-400 text-sm">
                {gtm_strategy?.viral_loops?.map((loop, idx) => <li key={idx}>{loop}</li>)}
               </ul>
            </Card>
          </div>
        );
      case 'team':
        return (
          <div className="grid grid-cols-1 gap-4">
             <Card>
                <h3 className="text-lg font-bold mb-4">Key Hires Required</h3>
                <div className="space-y-2">
                   {team_structure?.key_hires?.map((hire, idx) => (
                      <div key={idx} className="flex items-center p-2 bg-white/5 rounded-lg border border-white/5">
                        <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center mr-3 text-indigo-400 font-bold">
                           {idx + 1}
                        </div>
                        <span className="text-gray-200">{hire}</span>
                      </div>
                   ))}
                </div>
             </Card>
          </div>
        );
      case 'architecture':
        return (
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="space-y-6"
          >
             {/* Flow Diagram */}
             <Card className="overflow-hidden">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                    System Data Flow
                </h3>
                <div className="flex flex-wrap items-center justify-center gap-4 bg-black/20 p-8 rounded-xl border border-white/5">
                    {blueprint?.system_architecture?.diagram_steps?.map((step, idx) => (
                        <React.Fragment key={idx}>
                            <motion.div 
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: idx * 0.2 }}
                                className="px-4 py-3 bg-dark-surface border border-brand-500/30 rounded-lg text-sm font-mono text-brand-200 shadow-[0_0_15px_rgba(14,165,233,0.1)] hover:shadow-[0_0_20px_rgba(14,165,233,0.3)] transition-all"
                            >
                                {step}
                            </motion.div>
                            {idx < (blueprint?.system_architecture?.diagram_steps?.length || 0) - 1 && (
                                <ArrowRight className="text-gray-600 w-4 h-4" />
                            )}
                        </React.Fragment>
                    )) || <div className="text-gray-500 italic">Architecture flow generating...</div>}
                </div>
             </Card>

             {/* Key Components Grid */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {blueprint?.system_architecture?.key_components?.map((comp, idx) => (
                    <motion.div variants={itemVariants} key={idx}>
                        <Card className="h-full hover:border-brand-500/40 transition-colors group">
                            <div className="flex justify-between items-start mb-2">
                                <h4 className="font-bold text-white group-hover:text-brand-300 transition-colors">{comp.name}</h4>
                                <span className={`text-[10px] px-2 py-0.5 rounded border ${
                                    comp.type === 'Frontend' ? 'border-purple-500/50 text-purple-400 bg-purple-500/10' :
                                    comp.type === 'Backend' ? 'border-blue-500/50 text-blue-400 bg-blue-500/10' :
                                    comp.type === 'DB' ? 'border-green-500/50 text-green-400 bg-green-500/10' :
                                    'border-gray-500/50 text-gray-400 bg-gray-500/10'
                                }`}>{comp.type}</span>
                            </div>
                            <p className="text-sm text-gray-400">{comp.description}</p>
                        </Card>
                    </motion.div>
                ))}
             </div>

             {/* Scaling Strategy */}
             <Card className="bg-gradient-to-br from-dark-surface to-brand-900/10 border-brand-500/20">
                <h3 className="text-lg font-bold mb-4 text-white">Scaling Strategy</h3>
                <div className="space-y-4">
                    <div className="flex gap-4">
                        <div className="w-24 shrink-0 text-sm font-mono text-gray-500 mt-1">MVP (0-10k)</div>
                        <div className="pb-4 border-l-2 border-brand-500/30 pl-4 relative">
                            <div className="absolute top-0 left-[-5px] w-2 h-2 rounded-full bg-brand-500 shadow-[0_0_10px_rgba(14,165,233,0.8)]"></div>
                            <p className="text-gray-300">{blueprint?.scaling_strategy?.phase_1_mvp || "Loading..."}</p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="w-24 shrink-0 text-sm font-mono text-gray-500 mt-1">Growth</div>
                         <div className="pl-4 border-l-2 border-gray-700 relative">
                             <div className="absolute top-0 left-[-5px] w-2 h-2 rounded-full bg-gray-600"></div>
                            <p className="text-gray-300">{blueprint?.scaling_strategy?.phase_2_growth || "Loading..."}</p>
                        </div>
                    </div>
                </div>
             </Card>
          </motion.div>
        );
      case 'roadmap':
        return (
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="space-y-6"
          >
             <Card className="border-l-4 border-l-purple-500 overflow-hidden relative">
                 <div className="absolute top-0 right-0 p-3 opacity-20">
                     <Scroll className="w-24 h-24 text-purple-500" />
                 </div>
                 <h3 className="text-xl font-bold mb-2 flex items-center gap-2 text-purple-200">
                    <Sparkles className="w-5 h-5 text-purple-400" /> The Prophecy (Future History)
                 </h3>
                 <p className="text-gray-400 text-sm mb-6 max-w-2xl">
                    This is how it happened. This is the timeline of your inevitable success, written from the future.
                 </p>

                 <div className="relative border-l-2 border-purple-500/20 ml-4 space-y-8 pl-8 py-2">
                    {blueprint?.roadmap?.timeline?.map((item, idx) => (
                        <motion.div 
                            key={idx}
                            variants={itemVariants}
                            className="relative"
                        >
                            {/* Timeline Node */}
                            <div className="absolute top-1 left-[-41px] w-6 h-6 rounded-full bg-dark-bg border-4 border-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)] z-10"></div>
                            
                            <div className="glass-panel p-5 rounded-xl border-purple-500/10 hover:border-purple-500/30 transition-colors">
                                <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase bg-purple-500/20 text-purple-300 mb-2">
                                    {item.phase}
                                </span>
                                <h4 className="text-lg font-bold text-white mb-2">{item.critical_event}</h4>
                                <p className="text-gray-300 leading-relaxed italic border-l-2 border-white/10 pl-3">
                                    "{item.milestone}"
                                </p>
                            </div>
                        </motion.div>
                    ))}
                 </div>
             </Card>
          </motion.div>
        );
      default:
        return <div className="text-gray-400">Select a tab to view details.</div>;
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg text-white">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-6 py-24">
        
        {step === 0 && (
          <div className="flex items-center justify-center min-h-[60vh]">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-3xl"
          >
            <h1 className="text-3xl font-bold mb-6 text-center">Describe Your Startup Vision</h1>
            <Card className="p-8">
               <TextArea 
                  placeholder="Describe your idea in detail... (e.g., 'A decentralized marketplace for renewable energy trading aimed at residential solar owners in Europe.')"
                  value={idea}
                  onChange={(e) => setIdea(e.target.value)}
                  className="text-lg min-h-[200px]"
               />
               <div className="mt-8 flex justify-end">
                 <Button size="lg" variant="glow" onClick={handleGenerate} disabled={!idea.trim()}>
                   Generate Blueprint <Rocket className="ml-2 w-5 h-5" />
                 </Button>
               </div>
            </Card>
            {error && (
              <div className="mt-4 p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-center">
                {error}
              </div>
            )}
          </motion.div>
          </div>
        )}

        {step === 1 && (
          <div className="flex flex-col items-center justify-center min-h-[50vh]">
            <div className="relative">
              <div className="w-24 h-24 rounded-full border-4 border-brand-500/30 border-t-brand-500 animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Rocket className="w-8 h-8 text-brand-400 animate-pulse" />
              </div>
            </div>
            <h2 className="mt-8 text-2xl font-bold text-center">Constructing Blueprint</h2>
            <p className="mt-2 text-brand-300 min-h-[24px] transition-all text-center">
              {loadingSteps[loadingMsgIndex]}
            </p>
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <div className="w-full lg:w-64 shrink-0 space-y-2">
              <Button 
                variant={activeTab === 'overview' ? 'primary' : 'ghost'} 
                className="w-full justify-start"
                onClick={() => setActiveTab('overview')}
              >
                <Target className="mr-2 w-4 h-4" /> Overview
              </Button>
              <Button 
                variant={activeTab === 'market' ? 'primary' : 'ghost'} 
                className="w-full justify-start"
                onClick={() => setActiveTab('market')}
              >
                <BarChart3 className="mr-2 w-4 h-4" /> Market
              </Button>
              <Button 
                variant={activeTab === 'strategy' ? 'primary' : 'ghost'} 
                className="w-full justify-start"
                onClick={() => setActiveTab('strategy')}
              >
                <Share2 className="mr-2 w-4 h-4" /> Strategy
              </Button>
              <Button 
                variant={activeTab === 'tech' ? 'primary' : 'ghost'} 
                className="w-full justify-start"
                onClick={() => setActiveTab('tech')}
              >
                <Code2 className="mr-2 w-4 h-4" /> Tech & AI
              </Button>
              <Button 
                variant={activeTab === 'financials' ? 'primary' : 'ghost'} 
                className="w-full justify-start"
                onClick={() => setActiveTab('financials')}
              >
                <DollarSign className="mr-2 w-4 h-4" /> Finance
              </Button>
              <Button 
                variant={activeTab === 'architecture' ? 'primary' : 'ghost'} 
                className="w-full justify-start"
                onClick={() => setActiveTab('architecture')}
              >
                <Code2 className="mr-2 w-4 h-4" /> Architecture
              </Button>
               <Button 
                variant={activeTab === 'team' ? 'primary' : 'ghost'} 
                className="w-full justify-start"
                onClick={() => setActiveTab('team')}
              >
                <Target className="mr-2 w-4 h-4" /> Team
              </Button>
              
              <div className="pt-4 border-t border-white/10 mt-4">
                <Button 
                    variant={activeTab === 'roadmap' ? 'primary' : 'ghost'} 
                    className="w-full justify-start text-purple-200" 
                    onClick={() => setActiveTab('roadmap')}
                >
                  <Scroll className="mr-2 w-4 h-4" /> The Prophecy
                </Button>
              </div>
              <div className="pt-4 flex gap-2">
                 <Button variant="outline" size="icon" title="Export JSON" onClick={exportBlueprint}><Download size={18} /></Button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                  {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
                </h2>
                <Button variant="outline" size="sm" onClick={() => setStep(0)}>New Idea</Button>
              </div>
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {renderTabContent()}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
