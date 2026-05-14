import React from 'react';
import { Check, X, Edit2, AlertCircle, Clock, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export const HITLPanel = () => {
  const gates = [
    { id: 1, title: 'Scope Confirmation', status: 'completed', time: '2m ago' },
    { id: 2, title: 'Ambiguity Resolution', status: 'completed', time: '1m ago' },
    { id: 3, title: 'Draft Review', status: 'pending', time: 'Awaiting active review' },
  ];

  return (
    <aside className="w-80 border-l border-gray-200 bg-gray-50 flex flex-col shrink-0">
      <div className="p-6 border-b border-gray-200 bg-white">
        <h3 className="font-bold text-lg text-gray-900 flex items-center gap-2 font-title">
          <AlertCircle size={20} className="text-action" />
          HITL Module
        </h3>
        <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest font-bold">Feedback & Approval</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {gates.map((gate) => (
          <div 
            key={gate.id} 
            className={`p-4 rounded-xl border transition-all ${
              gate.status === 'pending' 
                ? 'bg-white border-action shadow-lg ring-1 ring-action/20' 
                : 'bg-gray-100 border-gray-200 opacity-60'
            }`}
          >
            <div className="flex justify-between items-start mb-2">
              <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                gate.status === 'pending' ? 'bg-orange-100 text-orange-600' : 'bg-gray-200 text-gray-500'
              }`}>
                Gate 0{gate.id}
              </span>
              <span className="text-[10px] text-gray-400 font-medium">{gate.time}</span>
            </div>
            <h4 className="font-bold text-sm text-gray-900 mb-3 font-title">{gate.title}</h4>
            
            {gate.status === 'pending' && (
              <div className="space-y-4">
                <p className="text-xs text-gray-500 leading-relaxed">
                  Priya has finished the initial draft. Please review sections 3 and 4 before proceeding to the Roadmap phase.
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button className="flex items-center justify-center gap-1.5 py-2 bg-white border border-gray-200 rounded-lg text-xs font-bold hover:bg-gray-50 transition-colors">
                    <Edit2 size={14} /> Request Edit
                  </button>
                  <button className="flex items-center justify-center gap-1.5 py-2 bg-action text-white rounded-lg text-xs font-bold hover:bg-action-hover transition-colors">
                    <Check size={14} /> Approve
                  </button>
                </div>
              </div>
            )}
            
            {gate.status === 'completed' && (
              <div className="flex items-center gap-2 text-green-600 text-xs font-bold">
                <CheckCircle2 size={14} /> Approved by Lead
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="p-4 bg-white border-t border-gray-200">
        <div className="bg-charcoal text-white p-4 rounded-xl">
          <div className="flex items-center gap-2 mb-2">
            <Clock size={16} className="text-action" />
            <span className="text-xs font-bold uppercase tracking-wider">Next Step</span>
          </div>
          <p className="text-sm font-medium">Generate Roadmap</p>
          <p className="text-xs text-gray-400 mt-1">Estimated duration: 45s</p>
        </div>
      </div>
    </aside>
  );
};
