
import React from 'react';
import {
  LayoutDashboard,
  TrendingUp,
  Target,
  Trophy,
  Users,
  Award,
  Briefcase,
  Settings,
  LogOut,
  X
} from 'lucide-react';
import { UserRole } from '../types';

interface SidebarProps {
  currentRole: UserRole;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentRole, activeTab, setActiveTab, isOpen, setIsOpen }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'growth', label: 'Growth Journey', icon: TrendingUp },
    { id: 'goals', label: 'Goal Planner', icon: Target },
    { id: 'achievements', label: 'Milestones', icon: Trophy },
    { id: 'career', label: 'Career Hub', icon: Briefcase },
  ];

  if (currentRole === UserRole.EXECUTIVE) {
    menuItems.push({ id: 'analytics', label: 'Exec Analytics', icon: Users });
  }

  return (
    <div className="w-64 h-screen bg-white border-r border-slate-200 flex flex-col fixed left-0 top-0 z-40">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 ieee-blue rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-xl">A</span>
        </div>
        <div>
          <h1 className="font-bold text-slate-800 text-lg leading-tight">ASCENDRA</h1>
          <p className="text-[10px] text-slate-500 font-medium tracking-wider uppercase">IEEE Assessment</p>
        </div>
      </div>

      <nav className="flex-1 px-4 mt-4 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${activeTab === item.id
              ? 'bg-blue-50 text-blue-600 font-semibold'
              : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
              }`}
          >
            <item.icon size={20} />
            <span className="text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="bg-slate-50 rounded-2xl p-4 mb-4">
          <p className="text-[11px] text-slate-400 font-bold uppercase mb-2">Current Role</p>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${currentRole === UserRole.EXECUTIVE ? 'bg-purple-500' : 'bg-green-500'}`}></div>
            <span className="text-xs font-semibold text-slate-700">{currentRole}</span>
          </div>
        </div>

        <button className="w-full flex items-center gap-3 px-4 py-2 text-slate-500 hover:text-red-500 transition-colors text-sm font-medium">
          <LogOut size={18} />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
