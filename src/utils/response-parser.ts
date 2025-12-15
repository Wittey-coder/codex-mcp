/**
 * Response parsing utilities
 */

import { EvaluationResult, EvaluationIssue, ImprovementSuggestion } from '../types.js';

/**
 * Parse and validate evaluation result from LLM response
 */
export function parseEvaluationResult(
  response: unknown,
  scenario: string,
  model: string
): EvaluationResult {
  const result = response as Record<string, unknown>;
  
  // Validate required fields
  if (!result.summary || typeof result.summary !== 'string') {
    throw new Error('Invalid evaluation result: missing summary');
  }

  // Parse score
  const score = parseScore(result.score);
  
  // Parse issues
  const issues = parseIssues(result.issues);
  
  // Parse strengths
  const strengths = parseStrengths(result.strengths);
  
  // Parse improvements
  const improvements = parseImprovements(result.improvements);

  return {
    summary: result.summary,
    score,
    issues,
    strengths,
    improvements,
    metadata: {
      evaluator_model: model,
      scenario,
      timestamp: new Date().toISOString(),
      input_type: 'text',
    },
  };
}

/**
 * Parse score from response
 */
function parseScore(score: unknown): EvaluationResult['score'] {
  if (!score || typeof score !== 'object') {
    return {
      overall: 0,
      categories: {},
    };
  }

  const scoreObj = score as Record<string, unknown>;
  
  return {
    overall: typeof scoreObj.overall === 'number' ? scoreObj.overall : 0,
    categories: typeof scoreObj.categories === 'object' && scoreObj.categories
      ? (scoreObj.categories as Record<string, number>)
      : {},
  };
}

/**
 * Parse issues from response
 */
function parseIssues(issues: unknown): EvaluationIssue[] {
  if (!Array.isArray(issues)) {
    return [];
  }

  return issues
    .filter((issue): issue is Record<string, unknown> => 
      typeof issue === 'object' && issue !== null
    )
    .map((issue) => ({
      severity: validateSeverity(issue.severity),
      category: validateCategory(issue.category),
      location: typeof issue.location === 'string' ? issue.location : 'unknown',
      description: typeof issue.description === 'string' ? issue.description : '',
      suggestion: typeof issue.suggestion === 'string' ? issue.suggestion : '',
    }));
}

/**
 * Parse strengths from response
 */
function parseStrengths(strengths: unknown): string[] {
  if (!Array.isArray(strengths)) {
    return [];
  }

  return strengths.filter((s): s is string => typeof s === 'string');
}

/**
 * Parse improvements from response
 */
function parseImprovements(improvements: unknown): ImprovementSuggestion[] {
  if (!Array.isArray(improvements)) {
    return [];
  }

  return improvements
    .filter((imp): imp is Record<string, unknown> => 
      typeof imp === 'object' && imp !== null
    )
    .map((imp) => ({
      priority: validateSeverity(imp.priority),
      description: typeof imp.description === 'string' ? imp.description : '',
      rationale: typeof imp.rationale === 'string' ? imp.rationale : '',
    }));
}

/**
 * Validate severity value
 */
function validateSeverity(value: unknown): 'high' | 'medium' | 'low' {
  if (value === 'high' || value === 'medium' || value === 'low') {
    return value;
  }
  return 'medium';
}

/**
 * Validate category value
 */
function validateCategory(value: unknown): EvaluationIssue['category'] {
  const validCategories = [
    'bug', 'security', 'performance', 'style', 'design',
    'maintainability', 'accessibility', 'usability', 'coverage', 'other'
  ];
  
  if (typeof value === 'string' && validCategories.includes(value)) {
    return value as EvaluationIssue['category'];
  }
  return 'other';
}

/**
 * Format evaluation result as readable text
 */
export function formatEvaluationResult(result: EvaluationResult): string {
  const lines: string[] = [];
  
  lines.push('# Evaluation Result\n');
  lines.push(`## Summary\n${result.summary}\n`);
  
  lines.push(`## Score: ${result.score.overall}/10`);
  if (Object.keys(result.score.categories).length > 0) {
    lines.push('### Category Scores');
    for (const [category, score] of Object.entries(result.score.categories)) {
      lines.push(`- ${category}: ${score}/10`);
    }
  }
  lines.push('');
  
  if (result.issues.length > 0) {
    lines.push('## Issues Found');
    for (const issue of result.issues) {
      lines.push(`### [${issue.severity.toUpperCase()}] ${issue.category}`);
      lines.push(`**Location:** ${issue.location}`);
      lines.push(`**Description:** ${issue.description}`);
      lines.push(`**Suggestion:** ${issue.suggestion}\n`);
    }
  }
  
  if (result.strengths.length > 0) {
    lines.push('## Strengths');
    for (const strength of result.strengths) {
      lines.push(`- ${strength}`);
    }
    lines.push('');
  }
  
  if (result.improvements.length > 0) {
    lines.push('## Suggested Improvements');
    for (const imp of result.improvements) {
      lines.push(`### [${imp.priority.toUpperCase()}] ${imp.description}`);
      lines.push(`**Rationale:** ${imp.rationale}\n`);
    }
  }
  
  return lines.join('\n');
}