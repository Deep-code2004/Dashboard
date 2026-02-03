
import React from 'react';
import { Info, Zap } from 'lucide-react';

interface GISCardProps {
  score: number;
}

const GISCard: React.FC<GISCardProps> = ({ score }) => {
  const getLevel = (s: number) => {
    if (s > 90) return { label: 'Exceptional', color: 'text-emerald-500', bg: 'bg-emerald-50' };
    if (s > 75) return { label: 'High Potential', color: 'text-blue-500', bg: 'bg-blue-50' };
    return { label: 'Steady Growth', color: 'text-amber-500', bg: 'bg-amber-50' };
  };

  const status = getLevel(score);

  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm relative overflow-hidden group">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">Growth Intel Score</h3>
          <p className="text-2xl font-black text-slate-800">GIS {score}</p>
        </div>
        <div className="p-2 bg-slate-50 rounded-xl text-slate-400 hover:text-slate-600 transition-colors cursor-help">
          <Info size={18} />
        </div>
      </div>

      <div className="relative h-4 w-full bg-slate-100 rounded-full overflow-hidden mb-4">
        <div 
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${score}%` }}
        />
      </div>

      <div className="flex items-center justify-between">
        <div className={`px-3 py-1 rounded-full ${status.bg} ${status.color} text-[10px] font-black uppercase tracking-widest`}>
          {status.label}
        </div>
        <div className="flex items-center gap-1 text-slate-400 text-[11px] font-medium">
          <Zap size={14} className="text-amber-400" />
          <span>+4.2% from last month</span>
        </div>
      </div>

      {/* Background Decorative element */}
      <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-blue-50 rounded-full opacity-50 group-hover:scale-125 transition-transform duration-500"></div>
    </div>
  );
};

export default GISCard;
