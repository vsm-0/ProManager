import { motion } from 'motion/react';
import { Agent } from '../types';
import * as LucideIcons from 'lucide-react';

interface AgentCardProps {
  agent: Agent;
}

export const AgentCard = ({ agent }: AgentCardProps) => {
  // @ts-ignore
  const Icon = LucideIcons[agent.icon] || LucideIcons.User;

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm hover:shadow-xl transition-all duration-500 group"
      id={`agent-card-${agent.id}`}
    >
      <div className="flex items-start gap-5 mb-6">
        <div className="p-3 bg-orange-50 rounded-2xl text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all duration-500 shadow-sm" id={`agent-icon-${agent.id}`}>
          <Icon size={32} />
        </div>
        <div>
          <h3 className="font-bold text-xl text-charcoal mb-1 font-title" id={`agent-name-${agent.id}`}>{agent.name}</h3>
          <div className="flex flex-wrap gap-2 items-center">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-600 bg-orange-50 px-3 py-1 rounded-full inline-block font-sans" id={`agent-role-${agent.id}`}>
              {agent.role}
            </p>
            {agent.automationFocus && (
              <p className="text-[10px] font-black uppercase tracking-wider text-gray-500 bg-gray-100 px-2 py-1 rounded-md">
                Auto: {agent.automationFocus}
              </p>
            )}
          </div>
        </div>
      </div>
      
      <div className="space-y-6">
        <div>
          <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2 font-title">Expertise</h4>
          <p className="text-sm text-gray-600 leading-relaxed font-medium font-sans" id={`agent-expertise-${agent.id}`}>
            {agent.expertise}
          </p>
        </div>
        
        <div>
          <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-3 font-title">Key Tasks</h4>
          <ul className="space-y-2 font-sans" id={`agent-tasks-${agent.id}`}>
            {agent.tasks.slice(0, 4).map((task, idx) => (
              <li key={idx} className="text-sm text-gray-700 flex items-start gap-3">
                <span className="text-orange-500 mt-1.5 w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />
                <span className="font-medium">{task}</span>
              </li>
            ))}
          </ul>
        </div>

        {agent.favoriteTools && (
          <div className="pt-4 border-t border-gray-100 flex flex-wrap gap-2 font-sans">
            {agent.favoriteTools.map((tool, i) => (
              <span key={i} className="text-[9px] font-black text-gray-500 bg-gray-50 border border-gray-100 px-2 py-1 rounded uppercase tracking-wider hover:bg-white hover:border-orange-200 transition-colors cursor-default">
                {tool}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};
