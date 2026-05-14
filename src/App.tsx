import { motion, AnimatePresence } from 'motion/react';
import { Rocket, ShieldCheck, Users, Terminal, HelpCircle, ArrowRight, Layout, Cpu, Key, Check, Zap } from 'lucide-react';
import { useState } from 'react';
import { AGENTS, GATES } from './constants';
import { AgentCard } from './components/AgentCard';
import { GateSection } from './components/GateSection';
import { CopyPrompt } from './components/CopyPrompt';
import { FeedbackPreview } from './components/FeedbackPreview';
import { SetupGuide } from './components/SetupGuide';
import { DashboardLayout } from './components/dashboard/DashboardLayout';
import { AutomationHub } from './components/AutomationHub';
import { SetupRequirements } from './components/SetupRequirements';
import { ChatOverlay } from './components/ChatOverlay';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { signInWithGoogle, logout } from './lib/firebase';
import { Navbar } from './components/Navbar';

const SectionHeader = ({ icon: Icon, title, description, badge, dark = false }: { icon: any, title: string, description: string, badge?: string, dark?: boolean }) => (
  <div className="mb-8">
    {badge && (
      <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 ${
        dark ? 'bg-orange-500/20 text-orange-400' : 'bg-orange-100 text-orange-700'
      }`}>
        {badge}
      </span>
    )}
    <div className="flex items-center gap-3 mb-2">
      <div className={`p-2 rounded-lg ${dark ? 'bg-orange-500 text-white' : 'bg-orange-600 text-white'}`}>
        <Icon size={24} />
      </div>
      <h2 className={`text-3xl font-bold tracking-tight font-title ${dark ? 'text-white' : 'text-charcoal'}`}>{title}</h2>
    </div>
    <p className={`max-w-2xl text-base ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{description}</p>
  </div>
);

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

function AppContent() {
  const [showDashboard, setShowDashboard] = useState(false);
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 selection:bg-orange-100 pb-20">
      <AnimatePresence>
        {showDashboard && (
          <DashboardLayout onExit={() => setShowDashboard(false)} />
        )}
      </AnimatePresence>
      <Navbar 
        onLaunchDashboard={() => setShowDashboard(true)} 
        user={user}
        onLogin={signInWithGoogle}
        onLogout={logout}
      />
      <ChatOverlay />

      {/* Hero Section */}
      <header className="relative bg-white border-b border-gray-200 overflow-hidden" id="hero">
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center text-center space-y-6"
          >
            <div className="flex items-center gap-2 bg-orange-50 border border-orange-100 px-4 py-1.5 rounded-full text-orange-700 font-semibold text-sm">
              <Rocket size={16} />
              <span>ProManager Agent v2.0</span>
            </div>
            
            <h1 className="text-5xl md:text-8xl font-black text-charcoal tracking-tighter leading-[0.9] flex flex-col md:block font-title">
              ProManager <span className="text-orange-500">Agent</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-500 max-w-4xl font-light leading-relaxed">
              The high-performance AI crew for Product Managers, Program Managers, Project Managers, Market Research Analysts, Data Analysts, Business Analysts
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <button 
                onClick={() => setShowDashboard(true)}
                className="px-8 py-4 bg-orange-500 text-white font-bold rounded-xl hover:bg-orange-600 transition-all flex items-center gap-2 shadow-xl shadow-orange-100 group"
              >
                Launch Dashboard <Layout size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <a 
                href="#agent-crew" 
                className="px-8 py-4 bg-white text-gray-900 font-bold border border-gray-200 rounded-xl hover:bg-gray-50 transition-all"
              >
                Crew Specs
              </a>
            </div>
          </motion.div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32 py-20">
        
        {/* Industry Shift Section */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start scroll-mt-20" id="industry-shift">
          <div className="lg:col-span-1 space-y-6">
            <div className="inline-block px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-xs font-black uppercase tracking-widest">
              Industry Shift
            </div>
            <h2 className="text-4xl font-black tracking-tight text-charcoal font-title">The Efficiency <br /><span className="text-orange-500">Refactoring</span></h2>
            <p className="text-gray-500 leading-relaxed font-sans text-lg">
              Companies are moving toward smaller teams and AI-assisted managers. ProManager handles high-volume documentation so humans can focus on vision and influence.
            </p>
            <div className="pt-6 space-y-4">
              <div className="p-5 bg-orange-50 rounded-2xl border border-orange-100">
                <p className="text-sm font-bold text-orange-900 font-title">5 Analysts &rarr; 1 Analyst + AI</p>
                <p className="text-xs text-orange-700 mt-1 font-sans">Automated SQL & Data Cleaning pipelines.</p>
              </div>
              <div className="p-5 bg-gray-50 rounded-2xl border border-gray-100">
                <p className="text-sm font-bold text-gray-900 font-title">3 PMs &rarr; 1 PM + AI</p>
                <p className="text-xs text-gray-500 mt-1 font-sans">Automated PRDs & User Story clustering.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 bg-charcoal rounded-3xl p-1 shadow-2xl">
            <div className="bg-white rounded-[1.4rem] overflow-hidden">
              <div className="bg-gray-50 border-b border-gray-100 px-8 py-6 flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 font-title">The AI Replacement Matrix</span>
                <span className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-gray-200" />
                  <span className="w-2.5 h-2.5 rounded-full bg-gray-200" />
                  <span className="w-2.5 h-2.5 rounded-full bg-gray-200" />
                </span>
              </div>
              <div className="p-8">
                <div className="overflow-x-auto no-scrollbar">
                  <table className="w-full text-left font-sans">
                    <thead>
                      <tr className="border-b border-gray-100">
                        <th className="pb-4 text-xs font-black uppercase tracking-widest text-gray-400 font-title">Function</th>
                        <th className="pb-4 text-xs font-black uppercase tracking-widest text-gray-400 font-title">Native AI Tools</th>
                        <th className="pb-4 text-xs font-black uppercase tracking-widest text-gray-400 font-title">Automation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {[
                        { func: 'Product Management', tool: 'Jira Discovery, Notion AI', status: 'High' },
                        { func: 'Project Orchestration', tool: 'Asana AI, Monday AI', status: 'Full' },
                        { func: 'Analytics & Dashboards', tool: 'Power BI, Tableau AI', status: 'High' },
                        { func: 'Market Research', tool: 'Glimpse, Exploding Topics', status: 'High' },
                        { func: 'Execution / Dev', tool: 'Cursor, GitHub Copilot', status: 'Full' },
                      ].map((row, i) => (
                        <tr key={i} className="group hover:bg-gray-50/50 transition-colors">
                          <td className="py-5 text-sm font-bold text-gray-900 font-title">{row.func}</td>
                          <td className="py-5 text-sm text-gray-500 font-medium">{row.tool}</td>
                          <td className="py-5">
                            <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded transition-all ${
                              row.status === 'Full' ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-400'
                            }`}>
                              {row.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Agent Crew Section */}
        <section id="agent-crew" className="scroll-mt-20">
          <SectionHeader 
            icon={Users}
            title="Specialized Agent Swarm"
            description="6 elite specialists orchestrated to handle every facet of the product lifecycle from market research to data analysis."
            badge="Agentic Framework"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {AGENTS.map((agent, i) => (
              <motion.div
                key={agent.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <AgentCard agent={agent} />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Automation Hub Section */}
        <section id="automation" className="scroll-mt-20">
          <SectionHeader 
            icon={Cpu}
            title="Universal Connectivity"
            description="Direct API orchestration via n8n sub-workflows for Jira, Notion, Zoho, and more."
            badge="Automation Hub"
          />
          <AutomationHub />
        </section>

        {/* Setup Requirements Section */}
        <section id="auth-setup" className="scroll-mt-20">
          <SectionHeader 
            icon={Key}
            title="Authentication & Setup"
            description="Secure your agentic workspace with standard API protocols and OAuth 2.0 flows."
            badge="Security Hall"
          />
          <SetupRequirements />
        </section>

        {/* HITL Gates Section */}
        <section id="hitl-protocol" className="scroll-mt-20">
          <SectionHeader 
            icon={ShieldCheck}
            title="Governance Protocol"
            description="Human-in-the-loop (HITL) gates maintain safety and alignment at every strategic decision point."
            badge="AI Safety"
          />
          <GateSection gates={GATES} />
        </section>

        {/* Feedback Section */}
        <section id="features" className="scroll-mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeader 
                icon={HelpCircle}
                title="Conversational Iteration"
                description="The Feedback Loop allows for rapid refinement of any artifact through simple natural language commands."
                badge="Iteration Loop"
              />
              <ul className="space-y-4 text-gray-600 mt-6 font-medium">
                {[
                  "Built-in feedback triggers for every output",
                  "One-click 'Redo' and 'Needs Edits' operations",
                  "Cross-agent task delegation",
                  "Executive summary generation on-demand"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <div className="h-1.5 w-1.5 rounded-full bg-action" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <FeedbackPreview />
          </div>
        </section>

        {/* Step-by-Step Setup */}
        <section id="get-started" className="scroll-mt-20">
          <SectionHeader 
            icon={Terminal}
            title="Deployment Guide"
            description="Copy the ProManager briefing logic into Google AI Studio to unlock the full potential of your AI swarm."
            badge="Quick Setup"
          />
          <SetupGuide />
        </section>

        {/* Prompt Card Section */}
        <section id="prompt-card" className="scroll-mt-20">
          <div className="bg-charcoal rounded-3xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-action/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
            
            <div className="relative z-10 grid grid-cols-1 xl:grid-cols-5 gap-12 items-center">
              <div className="xl:col-span-2 space-y-6">
                <div className="inline-block px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold tracking-widest uppercase">
                  v2.0 Orchestrator
                </div>
                <h2 className="text-4xl md:text-5xl font-black leading-tight tracking-tighter text-white font-title">
                  Universal <span className="text-orange-500">System Prompt</span>
                </h2>
                <p className="text-lg text-gray-400">
                  The definitive briefing artifact that defines the roles, protocols, and automation logic for the entire crew.
                </p>
                <div className="space-y-3 pt-4 font-sans">
                  <div className="flex items-center gap-3 text-sm font-medium">
                    <div className="w-5 h-5 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-600">
                      <Check size={12} strokeWidth={3} />
                    </div>
                    Optimized for Gemini 2.0 Flash
                  </div>
                  <div className="flex items-center gap-3 text-sm font-medium">
                    <div className="w-5 h-5 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-600">
                      <Check size={12} strokeWidth={3} />
                    </div>
                    Multi-platform API logic
                  </div>
                  <div className="flex items-center gap-3 text-sm font-medium">
                    <div className="w-5 h-5 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-600">
                      <Check size={12} strokeWidth={3} />
                    </div>
                    4-Gate Governance protocols
                  </div>
                </div>
              </div>
              <div className="xl:col-span-3">
                <CopyPrompt />
              </div>
            </div>
          </div>
        </section>

      </main>

      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-gray-200 font-sans">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-orange-500/20">
              <Zap size={24} fill="currentColor" />
            </div>
            <span className="font-black text-2xl tracking-tighter text-charcoal font-title">
              ProManager <span className="text-orange-500">Agent</span>
            </span>
          </div>
          <div className="text-sm text-gray-400 font-bold uppercase tracking-widest">
            Experimental Agentic Framework
          </div>
          <div className="flex items-center gap-6 text-sm font-bold text-gray-500 hover:text-charcoal transition-colors">
            <a href="#">Github</a>
            <a href="#">n8n Templates</a>
            <a href="#">Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

