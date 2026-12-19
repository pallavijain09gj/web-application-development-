import { APP_CONFIG } from '../config';
import { ValidationResult } from '../types';

export function validateProConInput(label: string, weight: unknown): ValidationResult {
  const errors: Record<string, string> = {};
  const trimmed = label.trim();

  if (!trimmed) {
    errors.label = 'Please enter a short description for this pro or con.';
  } else if (trimmed.length > APP_CONFIG.maxLabelLength) {
    errors.label = `Please keep the label under ${APP_CONFIG.maxLabelLength} characters.`;
  }

  const numWeight = Number(weight);
  if (
    weight === '' ||
    weight === null ||
    weight === undefined ||
    !Number.isFinite(numWeight) ||
    !Number.isInteger(numWeight)
  ) {
    errors.weight = 'Weight must be a whole number between 1 and 5.';
  } else if (numWeight < APP_CONFIG.minWeight || numWeight > APP_CONFIG.maxWeight) {
    errors.weight = `Weight must be between ${APP_CONFIG.minWeight} (minor) and ${APP_CONFIG.maxWeight} (critical).`;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateSharedCriterionInput(
  label: string,
  weight: unknown,
  ratingA: unknown,
  ratingB: unknown,
): ValidationResult {
  const errors: Record<string, string> = {};
  const trimmed = label.trim();

  if (!trimmed) {
    errors.label = 'Please enter a criterion name (e.g., Price, Battery life).';
  } else if (trimmed.length > APP_CONFIG.maxLabelLength) {
    errors.label = `Please keep the label under ${APP_CONFIG.maxLabelLength} characters.`;
  }

  const numWeight = Number(weight);
  if (
    weight === '' ||
    weight === null ||
    weight === undefined ||
    !Number.isFinite(numWeight) ||
    !Number.isInteger(numWeight) ||
    numWeight < APP_CONFIG.minWeight ||
    numWeight > APP_CONFIG.maxWeight
  ) {
    errors.weight = `Weight must be a whole number from ${APP_CONFIG.minWeight} to ${APP_CONFIG.maxWeight}.`;
  }

  const numA = Number(ratingA);
  if (
    ratingA === '' ||
    ratingA === null ||
    ratingA === undefined ||
    !Number.isFinite(numA) ||
    !Number.isInteger(numA) ||
    numA < APP_CONFIG.minRating ||
    numA > APP_CONFIG.maxRating
  ) {
    errors.ratingA = `Rating for Option A must be a whole number from ${APP_CONFIG.minRating} to ${APP_CONFIG.maxRating}.`;
  }

  const numB = Number(ratingB);
  if (
    ratingB === '' ||
    ratingB === null ||
    ratingB === undefined ||
    !Number.isFinite(numB) ||
    !Number.isInteger(numB) ||
    numB < APP_CONFIG.minRating ||
    numB > APP_CONFIG.maxRating
  ) {
    errors.ratingB = `Rating for Option B must be a whole number from ${APP_CONFIG.minRating} to ${APP_CONFIG.maxRating}.`;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateDecisionMeta(title: string, optionA: string, optionB: string): ValidationResult {
  const errors: Record<string, string> = {};
  if (title.trim().length > 120) {
    errors.title = 'Decision title must be 120 characters or fewer.';
  }
  if (optionA.trim().length > 60) {
    errors.optionA = 'Option A name must be 60 characters or fewer.';
  }
  if (optionB.trim().length > 60) {
    errors.optionB = 'Option B name must be 60 characters or fewer.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
