import React from 'react';
import { Briefcase, TrendingUp, FileText, Award } from 'lucide-react';

const Career: React.FC = () => {
    return (
        <div className="p-8 space-y-8">
            <div>
                <h1 className="text-3xl font-black text-slate-900">Career Hub</h1>
                <p className="text-slate-500 mt-1">Career path visualization and professional development</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-blue-50 rounded-xl">
                            <TrendingUp size={24} className="text-blue-600" />
                        </div>
                        <h3 className="text-xl font-black text-slate-800">Career Path</h3>
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                            <div>
                                <p className="font-bold text-slate-800">IEEE Member</p>
                                <p className="text-sm text-slate-500">Current Position</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl opacity-60">
                            <div className="w-3 h-3 bg-slate-300 rounded-full"></div>
                            <div>
                                <p className="font-bold text-slate-800">Core Member</p>
                                <p className="text-sm text-slate-500">Next Milestone</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl opacity-40">
                            <div className="w-3 h-3 bg-slate-300 rounded-full"></div>
                            <div>
                                <p className="font-bold text-slate-800">Executive Member</p>
                                <p className="text-sm text-slate-500">Future Goal</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-purple-50 rounded-xl">
                            <FileText size={24} className="text-purple-600" />
                        </div>
                        <h3 className="text-xl font-black text-slate-800">Resume Generator</h3>
                    </div>
                    <p className="text-slate-500 mb-6">Generate a professional resume highlighting your IEEE contributions and achievements.</p>
                    <button className="w-full bg-blue-600 text-white py-3 rounded-2xl font-bold hover:bg-blue-700 transition-colors">
                        Generate Resume
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Career;
