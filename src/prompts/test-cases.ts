/**
 * Test case evaluation prompts and criteria
 */

import { ScenarioCriteria } from '../types.js';

/**
 * Test case evaluation criteria
 */
export const TEST_CASES_CRITERIA: ScenarioCriteria = {
  scenario: 'test_cases',
  description: 'Evaluate test case design for coverage, quality, and maintainability',
  criteria: [
    {
      name: 'Coverage',
      description: 'Code coverage, branch coverage, path coverage, feature coverage, integration points',
      weight: 25,
    },
    {
      name: 'Edge Cases',
      description: 'Boundary conditions, error scenarios, null/empty inputs, extreme values, race conditions',
      weight: 20,
    },
    {
      name: 'Assertions',
      description: 'Meaningful assertions, expected outcomes clarity, assertion completeness, error messages',
      weight: 20,
    },
    {
      name: 'Structure',
      description: 'Test organization, naming conventions, setup/teardown, test isolation, readability',
      weight: 20,
    },
    {
      name: 'Maintainability',
      description: 'Test independence, data management, DRY principles, documentation, flexibility',
      weight: 15,
    },
  ],
};

/**
 * Generate test case evaluation prompt
 */
export function generateTestCasesPrompt(
  testCases: string,
  testType?: string,
  sourceCode?: string
): string {
  let prompt = `You are evaluating test cases for quality and coverage.\n\n`;
  
  prompt += `## Test Cases to Evaluate\n`;
  if (testType) {
    prompt += `**Test Type:** ${testType}\n`;
  }
  prompt += "```\n" + testCases + "\n```\n\n";
  
  if (sourceCode) {
    prompt += `## Source Code Being Tested\n`;
    prompt += "```\n" + sourceCode + "\n```\n\n";
  }
  
  prompt += `## Evaluation Criteria\n`;
  for (const criterion of TEST_CASES_CRITERIA.criteria) {
    prompt += `### ${criterion.name} (${criterion.weight}%)\n${criterion.description}\n\n`;
  }
  
  prompt += `## Instructions
Analyze these test cases thoroughly. Consider:

1. **Coverage**: Do the tests cover all important functionality? Any gaps?
2. **Edge Cases**: Are boundary conditions and error scenarios tested?
3. **Assertions**: Are the assertions meaningful and complete?
4. **Structure**: Are tests well-organized and readable?
5. **Maintainability**: Are tests independent and maintainable?

For each issue found:
1. Identify its severity (high/medium/low)
2. Categorize it (coverage, design, maintainability, other)
3. Specify the affected test or area
4. Describe the problem and its impact
5. Suggest test improvements

Score categories:
- coverage (0-10)
- edge_cases (0-10)
- assertions (0-10)
- structure (0-10)
- maintainability (0-10)

Provide your response as a JSON object with this structure:
{
  "summary": "Brief overall assessment",
  "score": {
    "overall": <weighted average 0-10>,
    "categories": {
      "coverage": <0-10>,
      "edge_cases": <0-10>,
      "assertions": <0-10>,
      "structure": <0-10>,
      "maintainability": <0-10>
    }
  },
  "issues": [...],
  "strengths": [...],
  "improvements": [...]
}`;

  return prompt;
}

/**
 * Test case evaluation system prompt
 */
export const TEST_CASES_SYSTEM_PROMPT = `You are a QA engineer and testing expert with experience in:
- Test-driven development (TDD) and behavior-driven development (BDD)
- Unit testing, integration testing, and end-to-end testing
- Test coverage analysis and metrics
- Testing frameworks and best practices
- Continuous integration and automated testing
- Performance and security testing

Your test reviews are:
- Thorough, checking for coverage gaps
- Practical, focusing on test effectiveness
- Quality-focused, ensuring tests catch real bugs
- Maintainability-aware, promoting sustainable test code
- Educational, explaining testing principles

Always respond with valid JSON only.`;