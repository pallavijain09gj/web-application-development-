import { describe, expect, it } from 'vitest';
import { calculateScores } from '../scoring';
import { validateProConInput, validateSharedCriterionInput } from '../validation';
import { Decision } from '../../types';

function makeDecision(overrides?: Partial<Decision>): Decision {
  return {
    id: 'test-1',
    title: 'Test Decision',
    optionA: 'Laptop A',
    optionB: 'Laptop B',
    mode: 'pros-cons',
    tieThreshold: 5,
    criteria: [],
    sharedCriteria: [],
    updatedAt: new Date().toISOString(),
    ...overrides,
  };
}

describe('Pros & Cons scoring logic', () => {
  it('returns empty tie state when no items exist', () => {
    const result = calculateScores(makeDecision());
    expect(result.isEmpty).toBe(true);
    expect(result.winner).toBe('tie');
    expect(result.scoreA).toBe(0);
    expect(result.scoreB).toBe(0);
  });

  it('adds pro weight and subtracts con weight correctly', () => {
    const d = makeDecision({
      criteria: [
        { id: '1', label: 'Long battery', type: 'pro', weight: 4, option: 'A' },
        { id: '2', label: 'Heavy charger', type: 'con', weight: 3, option: 'A' },
        { id: '3', label: 'Cheaper', type: 'pro', weight: 2, option: 'B' },
      ],
    });
    const result = calculateScores(d);
    expect(result.scoreA).toBe(1); // +4 - 3
    expect(result.scoreB).toBe(2);
    expect(result.diff).toBe(1);
    expect(result.winner).toBe('B');
    expect(result.topFactors[0].label).toBe('Long battery');
    expect(result.topFactors).toHaveLength(3);
  });

  it('declares tie when difference is under tie threshold', () => {
    const d = makeDecision({
      tieThreshold: 10,
      criteria: [
        { id: '1', label: 'A pro 1', type: 'pro', weight: 5, option: 'A' },
        { id: '2', label: 'A pro 2', type: 'pro', weight: 5, option: 'A' },
        { id: '3', label: 'A pro 3', type: 'pro', weight: 1, option: 'A' },
        { id: '4', label: 'B pro 1', type: 'pro', weight: 5, option: 'B' },
        { id: '5', label: 'B pro 2', type: 'pro', weight: 5, option: 'B' },
      ],
    });
    const result = calculateScores(d);
    // diff = 1, total magnitude = 21 -> 4.76% < 10%
    expect(result.winner).toBe('tie');
  });

  it('handles negative scores accurately', () => {
    const d = makeDecision({
      criteria: [
        { id: '1', label: 'Very expensive', type: 'con', weight: 5, option: 'A' },
        { id: '2', label: 'Fragile', type: 'con', weight: 2, option: 'B' },
      ],
    });
    const result = calculateScores(d);
    expect(result.scoreA).toBe(-5);
    expect(result.scoreB).toBe(-2);
    expect(result.winner).toBe('B');
  });
});

describe('Weighted Decision Matrix scoring logic', () => {
  it('computes sum of weight * rating accurately', () => {
    const d = makeDecision({
      mode: 'weighted-matrix',
      sharedCriteria: [
        { id: '1', label: 'Battery', weight: 5, ratingA: 9, ratingB: 6 }, // 45 vs 30
        { id: '2', label: 'Price', weight: 3, ratingA: 6, ratingB: 8 }, // 18 vs 24
      ],
    });
    const result = calculateScores(d);
    expect(result.scoreA).toBe(63);
    expect(result.scoreB).toBe(54);
    expect(result.diff).toBe(9);
    expect(result.winner).toBe('A');
    expect(result.topFactors[0].label).toBe('Battery');
    expect(result.topFactors[0].impact).toBe(15);
  });
});

describe('Input validation', () => {
  it('blocks empty labels and invalid weights', () => {
    expect(validateProConInput('   ', 3).valid).toBe(false);
    expect(validateProConInput('Good screen', 0).valid).toBe(false);
    expect(validateProConInput('Good screen', 6).valid).toBe(false);
    expect(validateProConInput('Good screen', 2.5).valid).toBe(false);
    expect(validateProConInput('Good screen', 4).valid).toBe(true);
  });

  it('validates shared matrix ratings from 1 to 10', () => {
    expect(validateSharedCriterionInput('Battery', 4, 0, 8).valid).toBe(false);
    expect(validateSharedCriterionInput('Battery', 4, 8, 11).valid).toBe(false);
    expect(validateSharedCriterionInput('Battery', 4, 8, 7).valid).toBe(true);
  });
});
