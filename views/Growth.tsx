import React, { useState } from 'react';
import { BookOpen, Code, Trophy, Plus, CheckCircle, Clock } from 'lucide-react';
import { SkillLevel } from '../types';

const Growth: React.FC = () => {
    const [activeTab, setActiveTab] = useState('academic');

    const academicData = [
        { subject: 'Circuit Design', level: SkillLevel.ADVANCED, semester: 'Fall 2023', verified: true },
        { subject: 'Embedded C', level: SkillLevel.INTERMEDIATE, semester: 'Spring 2024', verified: false },
        { subject: 'Python', level: SkillLevel.INTERMEDIATE, semester: 'Fall 2023', verified: true },
    ];

    const technicalData = [
        { type: 'Project', name: 'IoT Smart Home System', status: 'Completed', verified: true },
        { type: 'Course', name: 'Machine Learning with TensorFlow', status: 'In Progress', verified: false },
        { type: 'Hackathon', name: 'IEEE Innovation Challenge', status: 'Submitted', verified: false },
    ];

    const renderAcademicGrowth = () => (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="text-xl font-black text-slate-800">Academic Growth</h3>
                <button className="ieee-blue text-white px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2">
                    <Plus size={16} />
                    Add Subject
                </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {academicData.map((item, index) => (
                    <div key={index} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-blue-50 rounded-xl">
                                <BookOpen size={24} className="text-blue-600" />
                            </div>
                            {item.verified ? (
                                <CheckCircle size={20} className="text-emerald-500" />
                            ) : (
                                <Clock size={20} className="text-amber-500" />
                            )}
                        </div>
                        <h4 className="font-bold text-slate-800 mb-2">{item.subject}</h4>
                        <p className="text-sm text-slate-500 mb-2">{item.semester}</p>
                        <span className={`text-xs font-bold px-2 py-1 rounded-full ${item.level === SkillLevel.ADVANCED ? 'bg-emerald-100 text-emerald-700' :
                                item.level === SkillLevel.INTERMEDIATE ? 'bg-blue-100 text-blue-700' :
                                    'bg-slate-100 text-slate-700'
                            }`}>
                            {item.level}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );

    const renderTechnicalGrowth = () => (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="text-xl font-black text-slate-800">Personal & Technical Growth</h3>
                <button className="ieee-blue text-white px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2">
                    <Plus size={16} />
                    Add Entry
                </button>
            </div>
            <div className="space-y-4">
                {technicalData.map((item, index) => (
                    <div key={index} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-purple-50 rounded-xl">
                                <Code size={24} className="text-purple-600" />
                            </div>
                            <div className="text-right">
                                {item.verified ? (
                                    <CheckCircle size={20} className="text-emerald-500" />
                                ) : (
                                    <Clock size={20} className="text-amber-500" />
                                )}
                                <p className="text-xs text-slate-400 mt-1">{item.status}</p>
                            </div>
                        </div>
                        <h4 className="font-bold text-slate-800 mb-2">{item.name}</h4>
                        <p className="text-sm text-slate-500">{item.type}</p>
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <div className="p-8 space-y-8">
            <div>
                <h1 className="text-3xl font-black text-slate-900">Growth Journey</h1>
                <p className="text-slate-500 mt-1">Track your academic and technical development</p>
            </div>

            <div className="bg-white rounded-3xl p-2 border border-slate-100 shadow-sm">
                <div className="flex">
                    <button
                        onClick={() => setActiveTab('academic')}
                        className={`flex-1 py-3 px-6 rounded-2xl font-bold text-sm transition-all ${activeTab === 'academic' ? 'bg-blue-600 text-white' : 'text-slate-500 hover:bg-slate-50'
                            }`}
                    >
                        Academic Growth
                    </button>
                    <button
                        onClick={() => setActiveTab('technical')}
                        className={`flex-1 py-3 px-6 rounded-2xl font-bold text-sm transition-all ${activeTab === 'technical' ? 'bg-blue-600 text-white' : 'text-slate-500 hover:bg-slate-50'
                            }`}
                    >
                        Technical Growth
                    </button>
                </div>
            </div>

            {activeTab === 'academic' ? renderAcademicGrowth() : renderTechnicalGrowth()}
        </div>
    );
};

export default Growth;
