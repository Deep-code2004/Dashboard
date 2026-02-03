
import React from 'react';
import { 
  Users, 
  TrendingDown, 
  Activity, 
  Heart,
  ChevronDown,
  Search,
  Filter
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const DATA = [
  { name: 'Jan', contribution: 400, engagement: 240 },
  { name: 'Feb', contribution: 300, engagement: 139 },
  { name: 'Mar', contribution: 200, engagement: 980 },
  { name: 'Apr', contribution: 278, engagement: 390 },
  { name: 'May', contribution: 189, engagement: 480 },
  { name: 'Jun', contribution: 239, engagement: 380 },
];

const ExecAnalytics: React.FC = () => {
  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900">Chapter Intelligence</h1>
          <p className="text-slate-500 font-medium">Monitoring member engagement, growth trends, and health.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-slate-200 px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 flex items-center gap-2 hover:bg-slate-50 transition-colors">
            <Filter size={16} />
            Filters
          </button>
          <button className="ieee-blue text-white px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2">
            Export Report
            <ChevronDown size={14} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Members</p>
            <Users size={16} className="text-blue-500" />
          </div>
          <p className="text-3xl font-black text-slate-800">142</p>
          <div className="mt-2 flex items-center gap-1 text-[11px] font-bold text-emerald-500">
            <span>+12.5%</span>
            <Activity size={12} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Contribution Density</p>
            <Activity size={16} className="text-purple-500" />
          </div>
          <p className="text-3xl font-black text-slate-800">8.4 hrs/wk</p>
          <div className="mt-2 flex items-center gap-1 text-[11px] font-bold text-emerald-500">
            <span>+4.2%</span>
            <Activity size={12} />
          </div>
        </div>

        <div className="bg-rose-50 p-6 rounded-3xl border border-rose-100 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <p className="text-[10px] font-bold text-rose-400 uppercase tracking-widest">Risk Indicators</p>
            <TrendingDown size={16} className="text-rose-500" />
          </div>
          <p className="text-3xl font-black text-rose-800">4 Low Eng.</p>
          <div className="mt-2 text-[11px] font-bold text-rose-600">
            Action required: 4 Members
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Community Pulse</p>
            <Heart size={16} className="text-rose-500" />
          </div>
          <p className="text-3xl font-black text-slate-800">92%</p>
          <div className="mt-2 text-[11px] font-bold text-emerald-500">
            High Satisfaction
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-black text-slate-800 mb-6">Chapter Contribution Trends</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={DATA}>
                <defs>
                  <linearGradient id="colorContribution" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00629b" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00629b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                />
                <Area type="monotone" dataKey="contribution" stroke="#00629b" fillOpacity={1} fill="url(#colorContribution)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-black text-slate-800">Verification Queue</h3>
            <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
               <Search size={14} className="text-slate-400" />
               <input type="text" placeholder="Search members..." className="bg-transparent border-none outline-none text-xs w-32" />
            </div>
          </div>
          <div className="space-y-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="flex items-center justify-between p-4 border border-slate-50 rounded-2xl hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-100">
                    <img src={`https://picsum.photos/seed/user${i}/100`} alt="Member" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">Member Name {i}</p>
                    <p className="text-[10px] text-slate-400 font-medium">Pending: Technical Project Submission</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="bg-blue-600 text-white px-3 py-1.5 rounded-lg text-[10px] font-bold">Approve</button>
                  <button className="bg-slate-100 text-slate-500 px-3 py-1.5 rounded-lg text-[10px] font-bold">View</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExecAnalytics;
