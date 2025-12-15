/**
 * Code review evaluation prompts and criteria
 */

import { ScenarioCriteria } from '../types.js';

/**
 * Code review evaluation criteria
 */
export const CODE_REVIEW_CRITERIA: ScenarioCriteria = {
  scenario: 'code_review',
  description: 'Evaluate code for quality, correctness, security, performance, and maintainability',
  criteria: [
    {
      name: 'Correctness',
      description: 'Logic errors, edge cases, null/undefined handling, type safety, algorithm correctness',
      weight: 25,
    },
    {
      name: 'Security',
      description: 'Injection vulnerabilities, authentication issues, data exposure, input validation, secure coding practices',
      weight: 20,
    },
    {
      name: 'Performance',
      description: 'Algorithmic efficiency, memory usage, async patterns, caching opportunities, resource management',
      weight: 15,
    },
    {
      name: 'Maintainability',
      description: 'Code organization, naming conventions, comments/documentation, complexity, readability',
      weight: 20,
    },
    {
      name: 'Best Practices',
      description: 'Design patterns, SOLID principles, DRY/KISS, error handling, testing considerations',
      weight: 20,
    },
  ],
};

/**
 * Generate code review evaluation prompt
 */
export function generateCodeReviewPrompt(
  code: string,
  language?: string,
  context?: string,
  focusAreas?: string[]
): string {
  let prompt = `You are performing a thorough code review.\n\n`;
  
  prompt += `## Code to Review\n`;
  if (language) {
    prompt += `**Language:** ${language}\n`;
  }
  prompt += `\`\`\`${language || ''}\n${code}\n\`\`\`\n\n`;
  
  prompt += `## Evaluation Criteria\n`;
  for (const criterion of CODE_REVIEW_CRITERIA.criteria) {
    prompt += `### ${criterion.name} (${criterion.weight}%)\n${criterion.description}\n\n`;
  }
  
  if (context) {
    prompt += `## Additional Context\n${context}\n\n`;
  }
  
  if (focusAreas && focusAreas.length > 0) {
    prompt += `## Focus Areas\nPay special attention to:\n`;
    for (const area of focusAreas) {
      prompt += `- ${area}\n`;
    }
    prompt += '\n';
  }
  
  prompt += `## Instructions
Analyze this code thoroughly. For each issue found:
1. Identify its severity (high/medium/low)
2. Categorize it (bug, security, performance, style, design, maintainability)
3. Specify the location (line numbers or section)
4. Describe the problem clearly
5. Suggest a specific fix

Score categories:
- correctness (0-10)
- security (0-10)
- performance (0-10)
- maintainability (0-10)
- best_practices (0-10)

Provide your response as a JSON object with this structure:
{
  "summary": "Brief overall assessment",
  "score": {
    "overall": <weighted average 0-10>,
    "categories": {
      "correctness": <0-10>,
      "security": <0-10>,
      "performance": <0-10>,
      "maintainability": <0-10>,
      "best_practices": <0-10>
    }
  },
  "issues": [...],
  "strengths": [...],
  "improvements": [...]
}`;

  return prompt;
}

/**
 * Code review system prompt
 */
export const CODE_REVIEW_SYSTEM_PROMPT = `You are a senior software engineer and expert code reviewer. Your expertise includes:
- Multiple programming languages and paradigms
- Security best practices and common vulnerabilities
- Performance optimization techniques
- Clean code principles and design patterns
- Testing strategies and code quality metrics

Your code reviews are:
- Thorough but constructive
- Specific with line-level feedback
- Actionable with clear fix suggestions
- Balanced, acknowledging both issues and strengths
- Educational, explaining why something is an issue

Always respond with valid JSON only.`;