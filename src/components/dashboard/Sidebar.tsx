import React from 'react';
import { 
  LayoutDashboard, 
  Target, 
  Workflow, 
  Users, 
  BarChart3, 
  Settings, 
  LogOut,
  Zap
} from 'lucide-react';
import { motion } from 'motion/react';

const SidebarIcon = ({ icon: Icon, active = false }: { icon: any, active?: boolean }) => (
  <motion.div 
    whileHover={{ scale: 1.1 }}
    className={`p-3 rounded-xl cursor-pointer transition-colors ${
      active ? 'bg-action text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
    }`}
  >
    <Icon size={24} />
  </motion.div>
);

export const Sidebar = () => {
  return (
    <aside className="w-20 bg-charcoal h-screen flex flex-col items-center py-8 gap-10 border-r border-gray-800 shrink-0">
      <div className="text-orange-500 mb-4 bg-orange-500/10 p-3 rounded-2xl">
        <Zap size={28} fill="currentColor" />
      </div>
      
      <nav className="flex flex-col gap-6 flex-1">
        <SidebarIcon icon={LayoutDashboard} active />
        <SidebarIcon icon={Target} />
        <SidebarIcon icon={Workflow} />
        <SidebarIcon icon={Users} />
        <SidebarIcon icon={BarChart3} />
      </nav>
      
      <div className="flex flex-col gap-6 pb-4">
        <SidebarIcon icon={Settings} />
        <SidebarIcon icon={LogOut} />
      </div>
    </aside>
  );
};
