import { APP_CONFIG } from '../config';
import { Decision } from '../types';
import { createId } from '../utils/storage';

export interface DecisionTemplate {
  key: string;
  name: string;
  description: string;
  build: () => Decision;
}

export const DECISION_TEMPLATES: DecisionTemplate[] = [
  {
    key: 'laptop',
    name: 'Which laptop to buy?',
    description: 'Compare MacBook Air M3 vs ThinkPad X1 Carbon with realistic trade-offs.',
    build: () => ({
      id: createId(),
      title: 'Which laptop should I buy for college?',
      optionA: 'MacBook Air M3',
      optionB: 'ThinkPad X1 Carbon',
      mode: 'pros-cons',
      tieThreshold: APP_CONFIG.defaultTieThreshold,
      updatedAt: new Date().toISOString(),
      criteria: [
        { id: createId(), label: 'All-day battery life (15+ hours)', type: 'pro', weight: 5, option: 'A' },
        { id: createId(), label: 'Silent fanless design', type: 'pro', weight: 3, option: 'A' },
        { id: createId(), label: 'Sharp Retina display & trackpad', type: 'pro', weight: 4, option: 'A' },
        { id: createId(), label: 'Limited ports (needs USB-C hub)', type: 'con', weight: 3, option: 'A' },
        { id: createId(), label: 'Expensive RAM/SSD upgrades', type: 'con', weight: 4, option: 'A' },
        { id: createId(), label: 'Best-in-class keyboard for typing', type: 'pro', weight: 4, option: 'B' },
        { id: createId(), label: 'Great port selection (HDMI, USB-A)', type: 'pro', weight: 3, option: 'B' },
        { id: createId(), label: 'Full compatibility with Windows/Linux labs', type: 'pro', weight: 4, option: 'B' },
        { id: createId(), label: 'Shorter battery life under heavy load', type: 'con', weight: 4, option: 'B' },
        { id: createId(), label: 'Slightly higher upfront price', type: 'con', weight: 2, option: 'B' },
      ],
      sharedCriteria: [
        { id: createId(), label: 'Battery life', weight: 5, ratingA: 9, ratingB: 7 },
        { id: createId(), label: 'Price & value', weight: 4, ratingA: 7, ratingB: 6 },
        { id: createId(), label: 'Keyboard & ergonomics', weight: 4, ratingA: 8, ratingB: 10 },
        { id: createId(), label: 'Portability', weight: 3, ratingA: 9, ratingB: 8 },
        { id: createId(), label: 'Software compatibility', weight: 4, ratingA: 7, ratingB: 9 },
      ],
    }),
  },
  {
    key: 'club',
    name: 'Which campus club to join?',
    description: 'Weigh Robotics Club vs Debate Society across time, skills, and fun.',
    build: () => ({
      id: createId(),
      title: 'Which campus club should I join?',
      optionA: 'Robotics Club',
      optionB: 'Debate Society',
      mode: 'pros-cons',
      tieThreshold: APP_CONFIG.defaultTieThreshold,
      updatedAt: new Date().toISOString(),
      criteria: [
        { id: createId(), label: 'Hands-on hardware & coding projects', type: 'pro', weight: 5, option: 'A' },
        { id: createId(), label: 'Strong portfolio for internships', type: 'pro', weight: 4, option: 'A' },
        { id: createId(), label: 'Weekend build sessions take 6+ hrs', type: 'con', weight: 4, option: 'A' },
        { id: createId(), label: 'Sharpens public speaking & thinking', type: 'pro', weight: 5, option: 'B' },
        { id: createId(), label: 'Flexible evening meeting schedule', type: 'pro', weight: 3, option: 'B' },
        { id: createId(), label: 'Travel costs for tournaments', type: 'con', weight: 3, option: 'B' },
      ],
      sharedCriteria: [
        { id: createId(), label: 'Career & skill growth', weight: 5, ratingA: 9, ratingB: 8 },
        { id: createId(), label: 'Time flexibility', weight: 4, ratingA: 5, ratingB: 8 },
        { id: createId(), label: 'Social community', weight: 3, ratingA: 8, ratingB: 8 },
        { id: createId(), label: 'Low cost to participate', weight: 3, ratingA: 7, ratingB: 6 },
      ],
    }),
  },
];
