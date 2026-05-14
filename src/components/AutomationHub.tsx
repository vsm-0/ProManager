import { Settings2, Database, Share2, Layers, Cpu, Cloud, Zap, ArrowRight, CheckCircle2 } from 'lucide-react';

export const AutomationHub = () => {
  const replaceability = [
    { label: 'Documentation', type: 'High', desc: 'PRDs, BRDs, User Stories' },
    { label: 'Reporting', type: 'High', desc: 'Status decks, KPI summaries' },
    { label: 'Meeting Synthesis', type: 'High', desc: 'Transcripts & Key Takeaways' },
    { label: 'Strategic Influence', type: 'Low', desc: 'Leadership & Stakeholders' },
    { label: 'Conflict Resolution', type: 'Low', desc: 'Human dynamics & politics' },
    { label: 'Long-term Vision', type: 'Low', desc: 'Intuition & Direction' },
  ];

  return (
    <div className="bg-charcoal rounded-3xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden" id="automation-hub">
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl -mr-48 -mt-48 animate-pulse"></div>
      
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="inline-block px-4 py-1.5 bg-orange-500/20 border border-orange-500/30 rounded-full text-orange-500 text-xs font-bold uppercase tracking-widest">
            The n8n Orchestrator
          </div>
          <h2 className="text-4xl md:text-5xl font-black leading-tight font-title">
            Program Manager's <span className="text-orange-500">Ultimate Tool</span>
          </h2>
          <p className="text-lg text-gray-400 leading-relaxed font-sans">
            AI is refactoring the product lifecycle. ProManager builds for "1 PM + AI" efficiency, replacing high-volume documentation with autonomous n8n workflows.
          </p>
          
          <div className="space-y-4">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">AI Replacing Fastest (Automation Priority)</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {replaceability.map((item, i) => (
                <div key={i} className={`p-4 rounded-2xl border ${item.type === 'High' ? 'bg-orange-500/5 border-orange-500/20' : 'bg-white/5 border-white/10'} flex items-start justify-between`}>
                  <div>
                    <p className="text-sm font-bold">{item.label}</p>
                    <p className="text-[10px] text-gray-500 mt-0.5">{item.desc}</p>
                  </div>
                  <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${item.type === 'High' ? 'bg-orange-500 text-black' : 'bg-gray-700 text-gray-400'}`}>
                    {item.type}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-4">
            <button className="flex items-center gap-2 px-6 py-3 bg-orange-500 text-white rounded-xl font-bold text-sm hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/20 font-title">
              <Zap size={18} fill="currentColor" /> Deploy n8n Workflow
            </button>
            <button className="flex items-center gap-2 px-6 py-3 bg-white/10 text-white rounded-xl font-bold text-sm hover:bg-white/20 transition-colors border border-white/10 font-title">
              Explore API Nodes <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-black/40 border border-white/10 rounded-3xl p-8 backdrop-blur-xl relative group">
            <div className="flex items-center justify-between mb-8 font-sans">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white">
                  <Cpu size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-sm tracking-tight font-title">AI Replacement Engine</h3>
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Active Orchestration</p>
                </div>
              </div>
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-orange-500/50"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
              </div>
            </div>
            
            <div className="space-y-6 font-sans">
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <CheckCircle2 size={16} className="text-orange-500" />
                <span>3 PMs &rarr; 1 PM + ProManager AI</span>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <CheckCircle2 size={16} className="text-orange-500" />
                <span>5 Analysts &rarr; 1 Analyst + SQL Automator</span>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <CheckCircle2 size={16} className="text-orange-500" />
                <span>Docs &rarr; Autonomous n8n Processing</span>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-white/5 space-y-4 font-sans text-sm">
              <div className="flex gap-4">
                <span className="text-gray-600">01</span>
                <span className="text-orange-400">"orchestrator"</span>
                <span className="text-gray-400">: "n8n_v2"</span>
              </div>
              <div className="flex gap-4 pl-6 opacity-60">
                <span className="text-gray-600">02</span>
                <span className="text-green-400">"agent_nodes"</span>
                <span className="text-gray-400">: ["Priya", "Marcus", "Ravi"]</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 font-sans">
            <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
              <p className="text-[10px] uppercase font-black tracking-widest text-gray-500 mb-1">Status Reports</p>
              <p className="text-xl font-bold font-title">100% Auto</p>
            </div>
            <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
              <p className="text-[10px] uppercase font-black tracking-widest text-gray-500 mb-1">Human Logic</p>
              <p className="text-xl font-bold font-title">Mandatory</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
