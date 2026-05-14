import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { SwarmStatus } from './SwarmStatus';
import { MetricsGrid } from './MetricsGrid';
import { AgentWorkspace } from './AgentWorkspace';
import { HITLPanel } from './HITLPanel';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

export const DashboardLayout = ({ onExit }: { onExit: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex bg-white"
    >
      <Sidebar />
      
      <div className="flex-1 flex flex-col min-w-0">
        <SwarmStatus />
        
        <main className="flex-1 overflow-hidden flex">
          <div className="flex-1 flex flex-col p-8 overflow-y-auto no-scrollbar">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-2xl font-black text-charcoal tracking-tight font-title">Active Campaign: NeoBank Alpha</h1>
                <p className="text-sm text-gray-400 font-medium mt-1">Project ID: PROJ-9921 • Sprint 12</p>
              </div>
              <button 
                onClick={onExit}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                title="Exit Dashboard"
              >
                <X size={24} className="text-gray-400" />
              </button>
            </div>
            
            <MetricsGrid />
            <AgentWorkspace />
          </div>
          
          <HITLPanel />
        </main>
      </div>
    </motion.div>
  );
};
