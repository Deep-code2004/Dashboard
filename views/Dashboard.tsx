
import React from 'react';
import { 
  Flame, 
  Target, 
  Clock, 
  ChevronRight,
  TrendingUp,
  FileCheck2,
  AlertCircle
} from 'lucide-react';
import GISCard from '../components/GISCard';
import SkillRadar from '../components/SkillRadar';
import { MOCK_USER, MOCK_GOALS, MOCK_SKILLS, MOCK_CONTRIBUTIONS } from '../constants';

const Dashboard: React.FC = () => {
  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 leading-tight">Welcome back, {MOCK_USER.name}! 👋</h1>
          <p className="text-slate-500 mt-1 font-medium">Your growth journey is progressing nicely. Here's your summary.</p>
        </div>
        <button className="ieee-blue text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-lg shadow-blue-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2">
          Log Today's Progress
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Top Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <GISCard score={MOCK_USER.gisScore} />
        
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider">Current Streak</h3>
            <div className="p-2 bg-orange-50 text-orange-500 rounded-xl">
              <Flame size={18} fill="currentColor" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-3xl font-black text-slate-800">{MOCK_USER.streak} Days</p>
            <p className="text-xs text-slate-400 mt-1">Next milestone in 3 days</p>
          </div>
          <div className="mt-4 flex -space-x-2">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className={`w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold ${i <= 3 ? 'bg-orange-400 text-white' : 'bg-slate-100 text-slate-400'}`}>
                {i}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider">Growth Points</h3>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
              <TrendingUp size={18} />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-3xl font-black text-slate-800">{MOCK_USER.points.contribution + MOCK_USER.points.learning + MOCK_USER.points.consistency}</p>
            <p className="text-xs text-slate-400 mt-1">Total accumulated</p>
          </div>
          <div className="mt-4 flex items-center gap-1.5">
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div className="bg-blue-600 h-full" style={{ width: '65%' }}></div>
            </div>
            <span className="text-[10px] font-bold text-slate-400 whitespace-nowrap">LVL 4</span>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider">Verification Status</h3>
            <div className="p-2 bg-amber-50 text-amber-500 rounded-xl">
              <FileCheck2 size={18} />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-3xl font-black text-slate-800">2 Pending</p>
            <p className="text-xs text-slate-400 mt-1">Requires Exec approval</p>
          </div>
          <div className="mt-4">
             <div className="flex items-center gap-1.5 text-amber-600 text-[11px] font-bold">
               <AlertCircle size={14} />
               <span>Avg. wait time: 1.2 days</span>
             </div>
          </div>
        </div>
      </div>

      {/* Main Content Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <SkillRadar data={MOCK_SKILLS} />
          
          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-black text-slate-800">Recent Contributions</h3>
              <button className="text-blue-600 text-xs font-bold hover:underline">View All</button>
            </div>
            <div className="space-y-4">
              {MOCK_CONTRIBUTIONS.map(c => (
                <div key={c.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl hover:bg-slate-100/80 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 ieee-blue/10 flex items-center justify-center rounded-xl">
                      <Clock size={20} className="ieee-blue-text" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 text-sm">{c.type}</p>
                      <p className="text-xs text-slate-400">{c.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-slate-800">+{c.points}</p>
                    <p className={`text-[10px] font-bold uppercase tracking-wider ${c.status === 'Verified' ? 'text-emerald-500' : 'text-amber-500'}`}>
                      {c.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-black text-slate-800">Active Goals</h3>
              <Target size={20} className="text-slate-300" />
            </div>
            <div className="space-y-6">
              {MOCK_GOALS.map(goal => (
                <div key={goal.id} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <p className="text-sm font-bold text-slate-700">{goal.title}</p>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{goal.category}</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-blue-600 h-full transition-all duration-1000" style={{ width: `${goal.progress}%` }}></div>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-[10px] font-medium text-slate-400">Due: {goal.deadline}</p>
                    <p className="text-[10px] font-black text-blue-600">{goal.progress}%</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-8 py-3 bg-slate-50 hover:bg-slate-100 rounded-2xl text-slate-600 font-bold text-xs transition-colors border border-dashed border-slate-200">
              + Create New Goal
            </button>
          </div>

          <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-3xl p-6 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="font-black text-xl mb-2 italic">Daily Reflection</h3>
              <p className="text-blue-100 text-sm leading-relaxed mb-6 opacity-80">
                "Small steps in the right direction can turn out to be the biggest steps of your life."
              </p>
              <button className="bg-white/20 backdrop-blur-md hover:bg-white/30 text-white border border-white/30 px-6 py-3 rounded-2xl text-xs font-bold transition-all w-full">
                Write Today's Log
              </button>
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
