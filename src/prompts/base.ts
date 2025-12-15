/**
 * Base prompt templates for evaluation
 */

/**
 * System prompt for JSON output format
 */
export const JSON_OUTPUT_INSTRUCTION = `
You must respond with a valid JSON object following this exact structure:
{
  "summary": "Brief overall assessment (2-3 sentences)",
  "score": {
    "overall": <number 0-10>,
    "categories": {
      "<category_name>": <number 0-10>,
      ...
    }
  },
  "issues": [
    {
      "severity": "high" | "medium" | "low",
      "category": "bug" | "security" | "performance" | "style" | "design" | "maintainability" | "accessibility" | "usability" | "coverage" | "other",
      "location": "specific location or section",
      "description": "what the issue is",
      "suggestion": "how to fix it"
    }
  ],
  "strengths": ["list of things done well"],
  "improvements": [
    {
      "priority": "high" | "medium" | "low",
      "description": "improvement suggestion",
      "rationale": "why this would help"
    }
  ]
}

Ensure your response is ONLY the JSON object, no additional text.
`;

/**
 * Create evaluation prompt with context
 */
export function createEvaluationPrompt(
  scenario: string,
  criteriaDescription: string,
  content: string,
  additionalContext?: string
): string {
  let prompt = `You are an expert evaluator performing a ${scenario} evaluation.\n\n`;
  prompt += `## Evaluation Criteria\n${criteriaDescription}\n\n`;
  prompt += `## Content to Evaluate\n\`\`\`\n${content}\n\`\`\`\n\n`;
  
  if (additionalContext) {
    prompt += `## Additional Context\n${additionalContext}\n\n`;
  }
  
  prompt += `## Instructions\nAnalyze the content thoroughly based on the criteria above. Provide:\n`;
  prompt += `1. A brief summary of your assessment\n`;
  prompt += `2. Scores for each relevant category (0-10 scale)\n`;
  prompt += `3. Specific issues found with severity, location, and suggestions\n`;
  prompt += `4. Strengths and positive aspects\n`;
  prompt += `5. Prioritized improvement recommendations\n\n`;
  prompt += JSON_OUTPUT_INSTRUCTION;
  
  return prompt;
}

/**
 * System prompt for the evaluator
 */
export const EVALUATOR_SYSTEM_PROMPT = `You are an expert technical reviewer and evaluator. Your role is to:
1. Analyze content thoroughly and objectively
2. Identify issues, bugs, and areas for improvement
3. Recognize strengths and best practices
4. Provide actionable, specific feedback
5. Score fairly based on established criteria

Be constructive but honest. Focus on helping improve the content rather than just criticizing.
Always provide specific examples and concrete suggestions.`;