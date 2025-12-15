/**
 * Prompt manager - exports all evaluation prompts and criteria
 */

export { CODE_REVIEW_CRITERIA, generateCodeReviewPrompt, CODE_REVIEW_SYSTEM_PROMPT } from './code-review.js';
export { ARCHITECTURE_CRITERIA, generateArchitecturePrompt, ARCHITECTURE_SYSTEM_PROMPT } from './architecture.js';
export { UIUX_CRITERIA, generateUIUXPrompt, UIUX_SYSTEM_PROMPT } from './uiux.js';
export { TEST_CASES_CRITERIA, generateTestCasesPrompt, TEST_CASES_SYSTEM_PROMPT } from './test-cases.js';
export { EVALUATOR_SYSTEM_PROMPT, createEvaluationPrompt, JSON_OUTPUT_INSTRUCTION } from './base.js';

import { ScenarioCriteria, EvaluationScenario } from '../types.js';
import { CODE_REVIEW_CRITERIA } from './code-review.js';
import { ARCHITECTURE_CRITERIA } from './architecture.js';
import { UIUX_CRITERIA } from './uiux.js';
import { TEST_CASES_CRITERIA } from './test-cases.js';

/**
 * Get all evaluation criteria
 */
export function getAllCriteria(): ScenarioCriteria[] {
  return [
    CODE_REVIEW_CRITERIA,
    ARCHITECTURE_CRITERIA,
    UIUX_CRITERIA,
    TEST_CASES_CRITERIA,
  ];
}

/**
 * Get criteria for a specific scenario
 */
export function getCriteriaByScenario(scenario: EvaluationScenario): ScenarioCriteria | undefined {
  const criteriaMap: Record<EvaluationScenario, ScenarioCriteria | undefined> = {
    code_review: CODE_REVIEW_CRITERIA,
    architecture: ARCHITECTURE_CRITERIA,
    uiux: UIUX_CRITERIA,
    test_cases: TEST_CASES_CRITERIA,
    custom: undefined,
  };
  
  return criteriaMap[scenario];
}

/**
 * Format criteria as readable text
 */
export function formatCriteria(criteria: ScenarioCriteria): string {
  const lines: string[] = [];
  
  lines.push(`# ${criteria.scenario.replace('_', ' ').toUpperCase()} Evaluation Criteria\n`);
  lines.push(`${criteria.description}\n`);
  lines.push('## Criteria\n');
  
  for (const c of criteria.criteria) {
    lines.push(`### ${c.name} (${c.weight}% weight)`);
    lines.push(`${c.description}\n`);
  }
  
  return lines.join('\n');
}