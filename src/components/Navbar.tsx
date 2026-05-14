import { motion } from 'motion/react';
import { Layout, Users, Cpu, ShieldCheck, HelpCircle, Terminal, Zap, LogIn, LogOut, User as UserIcon } from 'lucide-react';
import { User } from 'firebase/auth';

interface NavbarProps {
  onLaunchDashboard: () => void;
  user: User | null;
  onLogin: () => void;
  onLogout: () => void;
}

export const Navbar = ({ onLaunchDashboard, user, onLogin, onLogout }: NavbarProps) => {
  const navItems = [
    { name: 'Crew', href: '#agent-crew', icon: Users },
    { name: 'Automation', href: '#automation', icon: Cpu },
    { name: 'Governance', href: '#hitl-protocol', icon: ShieldCheck },
    { name: 'Iteration', href: '#features', icon: HelpCircle },
    { name: 'Setup', href: '#get-started', icon: Terminal },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 h-16 flex items-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white shadow-md shadow-orange-500/20">
            <Zap size={18} fill="currentColor" />
          </div>
          <span className="font-black text-xl tracking-tighter text-charcoal font-title hidden sm:block">
            ProManager <span className="text-orange-500">Agent</span>
          </span>
        </div>

        <div className="hidden lg:flex items-center gap-1 bg-gray-50 p-1 rounded-xl">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-gray-500 hover:text-charcoal hover:bg-white rounded-lg transition-all"
            >
              <item.icon size={14} />
              {item.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={onLaunchDashboard}
            className="px-4 py-2 bg-charcoal text-white text-xs font-bold rounded-lg hover:bg-gray-800 transition-all flex items-center gap-2 shadow-lg shadow-charcoal/10"
          >
            <Layout size={14} />
            <span className="hidden sm:inline">Launch Dashboard</span>
            <span className="sm:hidden">Dashboard</span>
          </button>

          <div className="h-6 w-px bg-gray-200 hidden sm:block"></div>

          {user ? (
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-end hidden md:flex">
                <span className="text-[10px] font-black text-charcoal uppercase tracking-wider">{user.displayName}</span>
                <button onClick={onLogout} className="text-[9px] font-bold text-gray-400 hover:text-orange-500 transition-colors uppercase tracking-widest flex items-center gap-1">
                  Logout <LogOut size={10} />
                </button>
              </div>
              {user.photoURL ? (
                <img src={user.photoURL} alt="Avatar" className="w-8 h-8 rounded-lg border border-gray-100 shadow-sm" />
              ) : (
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 border border-gray-200">
                  <UserIcon size={16} />
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={onLogin}
              className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white text-xs font-bold rounded-lg hover:bg-orange-600 transition-all shadow-md shadow-orange-500/10"
            >
              <LogIn size={14} />
              <span>Sign In</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};
