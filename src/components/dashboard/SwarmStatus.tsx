import React from 'react';
import { Search, Bell, User } from 'lucide-react';
import { motion } from 'motion/react';

export const SwarmStatus = () => {
  return (
    <header className="h-16 border-b border-gray-200 bg-white px-8 flex items-center justify-between">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-[10px] font-bold">
                {i}
              </div>
            ))}
          </div>
          <p className="text-sm font-medium text-gray-500">
            <span className="text-orange-500 font-bold">Active Agent Swarm:</span> Market Researcher is analyzing trends...
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search projects..." 
            className="pl-10 pr-4 py-2 bg-gray-100 border-none rounded-lg text-sm focus:ring-2 focus:ring-action transition-all w-64"
          />
        </div>
        <button className="text-gray-400 hover:text-charcoal relative">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-action rounded-full"></span>
        </button>
        <div className="flex items-center gap-3 border-l pl-6">
          <div className="text-right">
            <p className="text-sm font-bold leading-none">Alex Rivera</p>
            <p className="text-xs text-gray-400 font-medium mt-1">Lead Product</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-charcoal text-white flex items-center justify-center font-bold">
            AR
          </div>
        </div>
      </div>
    </header>
  );
};
