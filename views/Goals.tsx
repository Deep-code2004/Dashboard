import React, { useState } from 'react';
import { Target, Plus, Calendar, CheckCircle2, Clock, TrendingUp } from 'lucide-react';
import { Goal } from '../types';

const Goals: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const goals: Goal[] = [
    { id: 'g1', title: 'Complete Python Certification', category: 'Short-term', progress: 75, deadline: '2024-02-15' },
    { id: 'g2', title: 'Lead IEEE Workshop', category: 'Mid-term', progress: 40, deadline: '2024-03-20' },
    { id: 'g3', title: 'Publish Research Paper', category: 'Long-term', progress: 20, deadline: '2024-06-01' },
    { id: 'g4', title: 'Daily Coding Practice', category: 'Short-term', progress: 90, deadline: '2024-01-31' },
  ];

  const filteredGoals = activeCategory === 'all' ? goals : goals.filter(g => g.category === activeCategory);

  const categories = ['all', 'Short-term', 'Mid-term', 'Long-term'];

  return (
    <div className="p-8 space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900">Goal Planner</h1>
          <p className="text-slate-500 mt-1">Set, track, and achieve your growth objectives</p>
        </div>
        <button className="ieee-blue text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-lg shadow-blue-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2">
          <Plus size={16} />
          Create New Goal
        </button>
      </div>

      <div className="bg-white rounded-3xl p-2 border border-slate-100 shadow-sm">
        <div className="flex">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-1 py-3 px-6 rounded-2xl font-bold text-sm transition-all ${
                activeCategory === cat ? 'bg-blue-600 text-white' : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              {cat === 'all' ? 'All Goals' : cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredGoals.map((goal) => (
          <div key={goal.id} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-blue-50 rounded-xl">
                <Target size={24} className="text-blue-600" />
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                goal.category === 'Short-term' ? 'bg-green-100 text-green-700' :
                goal.category === 'Mid-term' ? 'bg-blue-100 text-blue-700' :
                'bg-purple-100 text-purple-700'
              }`}>
                {goal.category}
              </span>
            </div>
            <h3 className="font-bold text-slate-800 mb-2">{goal.title}</h3>
            <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
              <Calendar size={16} />
              <span>Due: {goal.deadline}</span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-slate-600">Progress</span>
                <span className="text-sm font-bold text-blue-600">{goal.progress}%</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-blue-600 h-full transition-all duration-1000" style={{ width: `${goal.progress}%` }}></div>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <button className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-600 font-bold text-xs py-2 rounded-xl transition-colors">
                Update Progress
              </button>
              <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-2 rounded-xl transition-colors">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-black mb-2">Daily Planning</h3>
            <p className="text-blue-100">Auto-generated schedule based on your active goals</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-blue-200">Today's Tasks</p>
            <p className="text-3xl font-black">5/7</p>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 size={16} className="text-emerald-400" />
              <span className="text-sm font-bold">Completed</span>
            </div>
            <p className="text-2xl font-black">3</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Clock size={16} className="text-amber-400" />
              <span className="text-sm font-bold">Pending</span>
            </div>
            <p className="text-2xl font-black">2</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp size={16} className="text-blue-400" />
              <span className="text-sm font-bold">Streak</span>
            </div>
            <p className="text-2xl font-black">12 days</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Goals;
