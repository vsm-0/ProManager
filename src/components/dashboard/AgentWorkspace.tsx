import React from 'react';
import Markdown from 'react-markdown';
import { FileText, Download, Share2, Maximize2, Zap } from 'lucide-react';

const mockPRD = `
# PRD: Agentic Workspace v2.0

## 1. Executive Summary
Development of a high-performance, multi-agent AI interface designed to streamline product management workflows using CrewAI and n8n automation.

## 2. Target Audience
*   Product Managers seeking automation.
*   BAs requiring structured documentation.
*   Market Researchers tracking competitive trends.

## 3. Core Features
*   **Active Swarm Monitoring**: Real-time status of sub-agents.
*   **HITL Module**: Seamless human-in-the-loop approval gates.
*   **Universal Integration**: Jira, Notion, Zoho, and Slack connectors.

## 4. Success Metrics
*   50% reduction in document drafting time.
*   100% compliance with HITL approval protocols.
`;

export const AgentWorkspace = () => {
  return (
    <div className="flex-1 bg-white border border-gray-200 rounded-2xl shadow-sm flex flex-col overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
        <div className="flex items-center gap-3">
          <div className="p-1.5 bg-action/10 text-action rounded">
            <FileText size={18} />
          </div>
          <h2 className="font-bold text-gray-900 font-title">Current Output: Priya (Product Manager)</h2>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-1.5 bg-orange-600 text-white text-xs font-bold rounded-lg hover:bg-orange-700 transition-colors shadow-sm">
            <Zap size={14} /> Sync to Jira
          </button>
          <button className="p-2 text-gray-400 hover:text-charcoal transition-colors">
            <Download size={18} />
          </button>
          <button className="p-2 text-gray-400 hover:text-charcoal transition-colors">
            <Share2 size={18} />
          </button>
          <button className="p-2 text-gray-400 hover:text-charcoal transition-colors">
            <Maximize2 size={18} />
          </button>
        </div>
      </div>
      
      <div className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-3xl mx-auto markdown-body">
          <Markdown>{mockPRD}</Markdown>
        </div>
      </div>
      
      <div className="p-4 bg-gray-50 border-t border-gray-100">
        <div className="flex gap-2">
          <input 
            type="text" 
            placeholder="Ask Priya to refine this section..." 
            className="flex-1 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-action outline-none transition-all"
          />
          <button className="px-4 py-2 bg-charcoal text-white rounded-xl text-sm font-bold hover:bg-black transition-colors">
            Send Message
          </button>
        </div>
      </div>
    </div>
  );
};
