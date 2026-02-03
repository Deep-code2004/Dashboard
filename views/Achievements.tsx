import React from 'react';
import { Trophy, Award, Star, Flame, Target, Zap } from 'lucide-react';
import { MOCK_ACHIEVEMENTS } from '../constants';

const Achievements: React.FC = () => {
    const unlockedAchievements = MOCK_ACHIEVEMENTS.filter(a => a.unlocked);
    const lockedAchievements = MOCK_ACHIEVEMENTS.filter(a => !a.unlocked);

    return (
        <div className="p-8 space-y-8">
            <div>
                <h1 className="text-3xl font-black text-slate-900">Milestones</h1>
                <p className="text-slate-500 mt-1">Your journey of growth and achievements</p>
            </div>

            {/* Current Level & Progress */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 text-white">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-2xl font-black mb-2">Current Level</h2>
                        <p className="text-blue-100">Builder Phase - Level 4</p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-blue-200">XP to Next Level</p>
                        <p className="text-3xl font-black">450 / 1000</p>
                    </div>
                </div>
                <div className="w-full bg-white/20 h-3 rounded-full overflow-hidden">
                    <div className="bg-white h-full transition-all duration-1000" style={{ width: '45%' }}></div>
                </div>
            </div>

            {/* Achievement Categories */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm text-center">
                    <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Flame size={32} className="text-emerald-600" />
                    </div>
                    <h3 className="font-bold text-slate-800 mb-2">Consistency</h3>
                    <p className="text-2xl font-black text-slate-900">12</p>
                    <p className="text-sm text-slate-500">Day Streak</p>
                </div>

                <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm text-center">
                    <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Target size={32} className="text-blue-600" />
                    </div>
                    <h3 className="font-bold text-slate-800 mb-2">Goals Completed</h3>
                    <p className="text-2xl font-black text-slate-900">8</p>
                    <p className="text-sm text-slate-500">This Quarter</p>
                </div>

                <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm text-center">
                    <div className="w-16 h-16 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Zap size={32} className="text-purple-600" />
                    </div>
                    <h3 className="font-bold text-slate-800 mb-2">Total Points</h3>
                    <p className="text-2xl font-black text-slate-900">1,247</p>
                    <p className="text-sm text-slate-500">All Time</p>
                </div>
            </div>

            {/* Unlocked Achievements */}
            <div className="space-y-6">
                <h2 className="text-xl font-black text-slate-800">Unlocked Achievements</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {unlockedAchievements.map((achievement) => (
                        <div key={achievement.id} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm relative overflow-hidden">
                            <div className="flex items-start justify-between mb-4">
                                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center">
                                    <span className="text-2xl">{achievement.icon}</span>
                                </div>
                                <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                                    <Star size={14} className="text-white" />
                                </div>
                            </div>
                            <h3 className="font-bold text-slate-800 mb-2">{achievement.name}</h3>
                            <p className="text-sm text-slate-500">{achievement.description}</p>
                            <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-emerald-50 rounded-full opacity-50"></div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Locked Achievements */}
            <div className="space-y-6">
                <h2 className="text-xl font-black text-slate-800">Locked Achievements</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {lockedAchievements.map((achievement) => (
                        <div key={achievement.id} className="bg-slate-50 rounded-3xl p-6 border border-slate-200 shadow-sm relative overflow-hidden opacity-60">
                            <div className="flex items-start justify-between mb-4">
                                <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center">
                                    <span className="text-2xl text-slate-400">{achievement.icon}</span>
                                </div>
                                <div className="w-6 h-6 bg-slate-300 rounded-full flex items-center justify-center">
                                    <Star size={14} className="text-slate-500" />
                                </div>
                            </div>
                            <h3 className="font-bold text-slate-600 mb-2">{achievement.name}</h3>
                            <p className="text-sm text-slate-400">{achievement.description}</p>
                            <div className="absolute inset-0 bg-slate-100/20 rounded-3xl"></div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Narrative Progression */}
            <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-8 text-white">
                <div className="text-center">
                    <h2 className="text-2xl font-black mb-4">Narrative Progression</h2>
                    <div className="flex items-center justify-center gap-8 mb-6">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-2">
                                <span className="text-2xl">🌱</span>
                            </div>
                            <p className="text-sm font-bold">Explorer</p>
                            <p className="text-xs text-purple-200">Completed</p>
                        </div>
                        <div className="w-8 h-0.5 bg-white/50"></div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-2">
                                <span className="text-2xl">🔨</span>
                            </div>
                            <p className="text-sm font-bold">Builder</p>
                            <p className="text-xs text-purple-200">Current</p>
                        </div>
                        <div className="w-8 h-0.5 bg-white/30"></div>
                        <div className="text-center opacity-50">
                            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-2">
                                <span className="text-2xl">🤝</span>
                            </div>
                            <p className="text-sm font-bold">Contributor</p>
                            <p className="text-xs text-purple-300">Next</p>
                        </div>
                        <div className="w-8 h-0.5 bg-white/20"></div>
                        <div className="text-center opacity-30">
                            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-2">
                                <span className="text-2xl">👑</span>
                            </div>
                            <p className="text-sm font-bold">Leader</p>
                            <p className="text-xs text-purple-400">Future</p>
                        </div>
                    </div>
                    <p className="text-purple-100 text-sm max-w-md mx-auto">
                        Each stage unlocks new themes, challenges, and privileges. Keep building your legacy!
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Achievements;
