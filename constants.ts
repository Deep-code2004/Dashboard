
import { UserRole, SkillLevel, User, Contribution, Goal, Achievement, GrowthMetric } from './types';

export const IEEE_BLUE = '#00629b';
export const IEEE_DARK_BLUE = '#004b76';

export const MOCK_USER: User = {
  id: 'u123',
  name: 'Alex Rivera',
  role: UserRole.MEMBER,
  gisScore: 78,
  streak: 12,
  level: 'Builder',
  points: {
    contribution: 450,
    learning: 820,
    consistency: 310
  }
};

export const MOCK_CONTRIBUTIONS: Contribution[] = [
  { id: 'c1', type: 'Event Participation', points: 50, date: '2023-10-12', description: 'Tech Week 2023 Attendee', status: 'Verified' },
  { id: 'c2', type: 'Volunteer', points: 100, date: '2023-11-05', description: 'Registration Desk - Regional Symposium', status: 'Verified' },
  { id: 'c3', type: 'Content Creation', points: 75, date: '2023-11-20', description: 'IEEE Newsletter Article - Quantum Computing', status: 'Pending' }
];

export const MOCK_GOALS: Goal[] = [
  { id: 'g1', title: 'Finish Python Cert', category: 'Short-term', progress: 85, deadline: '2023-12-15' },
  { id: 'g2', title: 'Publish Research Paper', category: 'Long-term', progress: 30, deadline: '2024-06-01' },
  { id: 'g3', title: 'Arduino Workshop Prep', category: 'Mid-term', progress: 60, deadline: '2024-01-20' }
];

export const MOCK_SKILLS: GrowthMetric[] = [
  { subject: 'Circuit Design', level: 80, fullMark: 100 },
  { subject: 'Embedded C', level: 90, fullMark: 100 },
  { subject: 'Project Mgmt', level: 65, fullMark: 100 },
  { subject: 'Public Speaking', level: 50, fullMark: 100 },
  { subject: 'Python', level: 85, fullMark: 100 },
];

export const MOCK_ACHIEVEMENTS: Achievement[] = [
  { id: 'a1', name: 'Early Bird', description: 'Complete 5 daily tasks before 10 AM.', icon: '⚡', unlocked: true },
  { id: 'a2', name: 'Knowledge Seeker', description: 'Complete 3 technical courses.', icon: '📚', unlocked: true },
  { id: 'a3', name: 'Rising Leader', description: 'Lead a subcommittee for an IEEE event.', icon: '👑', unlocked: false },
  { id: 'a4', name: 'Innovator', description: 'Submit a project to the IEEE Innovation Challenge.', icon: '💡', unlocked: false }
];
