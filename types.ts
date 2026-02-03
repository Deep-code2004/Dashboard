
export enum UserRole {
  MEMBER = 'Member',
  CORE = 'Core Member',
  EXECUTIVE = 'Executive Member'
}

export enum SkillLevel {
  BEGINNER = 'Beginner',
  INTERMEDIATE = 'Intermediate',
  ADVANCED = 'Advanced'
}

export interface Contribution {
  id: string;
  type: string;
  points: number;
  date: string;
  description: string;
  status: 'Verified' | 'Pending';
}

export interface Goal {
  id: string;
  title: string;
  category: 'Short-term' | 'Mid-term' | 'Long-term';
  progress: number;
  deadline: string;
}

export interface GrowthMetric {
  subject: string;
  level: number;
  fullMark: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  gisScore: number;
  streak: number;
  level: string;
  points: {
    contribution: number;
    learning: number;
    consistency: number;
  };
}
