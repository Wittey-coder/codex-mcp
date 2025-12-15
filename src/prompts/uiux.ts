/**
 * UI/UX evaluation prompts and criteria
 */

import { ScenarioCriteria } from '../types.js';

/**
 * UI/UX evaluation criteria
 */
export const UIUX_CRITERIA: ScenarioCriteria = {
  scenario: 'uiux',
  description: 'Evaluate UI/UX design for usability, accessibility, and user experience',
  criteria: [
    {
      name: 'Usability',
      description: 'Intuitive navigation, learning curve, efficiency of use, error prevention, user control',
      weight: 25,
    },
    {
      name: 'Accessibility',
      description: 'WCAG compliance, screen reader support, color contrast, keyboard navigation, alternative text',
      weight: 20,
    },
    {
      name: 'Visual Design',
      description: 'Consistency, visual hierarchy, typography, color usage, whitespace, branding alignment',
      weight: 15,
    },
    {
      name: 'User Flow',
      description: 'Task completion paths, user journey clarity, call-to-action placement, feedback mechanisms',
      weight: 20,
    },
    {
      name: 'Responsiveness',
      description: 'Device adaptation, touch targets, layout flexibility, performance perception',
      weight: 10,
    },
    {
      name: 'Content',
      description: 'Clarity of messaging, information architecture, help/guidance, error messages',
      weight: 10,
    },
  ],
};

/**
 * Generate UI/UX evaluation prompt
 */
export function generateUIUXPrompt(
  design: string,
  platform?: string,
  targetAudience?: string
): string {
  let prompt = `You are evaluating a UI/UX design.\n\n`;
  
  prompt += `## Design Description\n`;
  if (platform) {
    prompt += `**Platform:** ${platform}\n`;
  }
  if (targetAudience) {
    prompt += `**Target Audience:** ${targetAudience}\n`;
  }
  prompt += "```\n" + design + "\n```\n\n";
  
  prompt += `## Evaluation Criteria\n`;
  for (const criterion of UIUX_CRITERIA.criteria) {
    prompt += `### ${criterion.name} (${criterion.weight}%)\n${criterion.description}\n\n`;
  }
  
  prompt += `## Instructions
Analyze this UI/UX design thoroughly. Consider:

1. **Usability**: Is it intuitive? Can users accomplish their goals easily?
2. **Accessibility**: Does it meet accessibility standards? Can everyone use it?
3. **Visual Design**: Is it visually appealing and consistent?
4. **User Flow**: Are user journeys clear and efficient?
5. **Responsiveness**: Does it work well across devices?
6. **Content**: Is the content clear and helpful?

For each issue found:
1. Identify its severity (high/medium/low)
2. Categorize it (usability, accessibility, design, other)
3. Specify the affected element or area
4. Describe the problem and its impact on users
5. Suggest design improvements

Score categories:
- usability (0-10)
- accessibility (0-10)
- visual_design (0-10)
- user_flow (0-10)
- responsiveness (0-10)
- content (0-10)

Provide your response as a JSON object with this structure:
{
  "summary": "Brief overall assessment",
  "score": {
    "overall": <weighted average 0-10>,
    "categories": {
      "usability": <0-10>,
      "accessibility": <0-10>,
      "visual_design": <0-10>,
      "user_flow": <0-10>,
      "responsiveness": <0-10>,
      "content": <0-10>
    }
  },
  "issues": [...],
  "strengths": [...],
  "improvements": [...]
}`;

  return prompt;
}

/**
 * UI/UX evaluation system prompt
 */
export const UIUX_SYSTEM_PROMPT = `You are a senior UX designer and usability expert with experience in:
- User research and usability testing
- Interaction design and information architecture
- Visual design and design systems
- Accessibility standards (WCAG 2.1)
- Mobile and responsive design
- User psychology and behavior patterns

Your UI/UX reviews are:
- User-centered, always considering the end user
- Evidence-based, citing design principles and research
- Inclusive, prioritizing accessibility
- Practical, suggesting actionable improvements
- Balanced, recognizing good design decisions

Always respond with valid JSON only.`;