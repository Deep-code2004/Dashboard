
import React from 'react';
import { Bell, Search, ChevronDown, User as UserIcon, Menu } from 'lucide-react';
import { UserRole } from '../types';

interface HeaderProps {
  role: UserRole;
  setRole: (role: UserRole) => void;
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ role, setRole, onMenuClick }) => {
  return (
    <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30">
      <div className="flex items-center gap-4">
        {/* Hamburger Menu for Mobile */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 text-slate-500 hover:bg-slate-50 rounded-lg transition-colors"
        >
          <Menu size={20} />
        </button>

        <div className="flex items-center bg-slate-100 rounded-full px-4 py-1.5 w-64 lg:w-96 border border-slate-200/50">
          <Search size={16} className="text-slate-400" />
          <input
            type="text"
            placeholder="Search growth items, goals, or events..."
            className="bg-transparent border-none outline-none text-sm ml-2 w-full text-slate-600"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 bg-slate-50 p-1 rounded-lg">
          {(Object.values(UserRole) as UserRole[]).map((r) => (
            <button
              key={r}
              onClick={() => setRole(r)}
              className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${role === r
                ? 'bg-white shadow-sm text-blue-600'
                : 'text-slate-400 hover:text-slate-600'
                }`}
            >
              {r.split(' ')[0]}
            </button>
          ))}
        </div>

        <button className="relative p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="h-8 w-[1px] bg-slate-200"></div>

        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-slate-800">Alex Rivera</p>
            <p className="text-[10px] font-medium text-slate-400">IEEE Member ID: #8291</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-slate-100 border-2 border-slate-200 flex items-center justify-center overflow-hidden group-hover:border-blue-400 transition-colors">
            <img src="https://picsum.photos/seed/alex/100" alt="Avatar" className="w-full h-full object-cover" />
          </div>
          <ChevronDown size={16} className="text-slate-400" />
        </div>
      </div>
    </header>
  );
};

export default Header;
