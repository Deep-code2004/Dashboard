
import React from 'react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer 
} from 'recharts';
import { GrowthMetric } from '../types';

interface SkillRadarProps {
  data: GrowthMetric[];
}

const SkillRadar: React.FC<SkillRadarProps> = ({ data }) => {
  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm h-full min-h-[400px]">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">Skill Gap Radar</h3>
          <p className="text-lg font-bold text-slate-800">Technical Competencies</p>
        </div>
        <button className="text-[10px] font-bold text-blue-600 hover:underline">Download Roadmap</button>
      </div>
      
      <div className="w-full h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
            <PolarGrid stroke="#e2e8f0" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 10, fontWeight: 600 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
            <Radar
              name="Student"
              dataKey="level"
              stroke="#00629b"
              fill="#00629b"
              fillOpacity={0.15}
            />
            <Radar
              name="Target"
              dataKey="fullMark"
              stroke="#cbd5e1"
              fill="#cbd5e1"
              fillOpacity={0.05}
              strokeDasharray="4 4"
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-2">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-600 rounded-sm"></div>
          <span className="text-[10px] font-semibold text-slate-500">Current Mastery</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 border border-slate-300 border-dashed rounded-sm"></div>
          <span className="text-[10px] font-semibold text-slate-500">Role Target</span>
        </div>
      </div>
    </div>
  );
};

export default SkillRadar;
