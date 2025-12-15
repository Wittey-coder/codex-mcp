/**
 * Architecture evaluation prompts and criteria
 */

import { ScenarioCriteria } from '../types.js';

/**
 * Architecture evaluation criteria
 */
export const ARCHITECTURE_CRITERIA: ScenarioCriteria = {
  scenario: 'architecture',
  description: 'Evaluate system/software architecture design for scalability, reliability, and maintainability',
  criteria: [
    {
      name: 'Scalability',
      description: 'Horizontal/vertical scaling capabilities, bottleneck identification, load distribution, elasticity',
      weight: 20,
    },
    {
      name: 'Reliability',
      description: 'Fault tolerance, redundancy, disaster recovery, data consistency, availability guarantees',
      weight: 20,
    },
    {
      name: 'Maintainability',
      description: 'Modularity, loose coupling, high cohesion, clear boundaries, documentation',
      weight: 20,
    },
    {
      name: 'Security',
      description: 'Authentication/authorization, data protection, network security, compliance considerations',
      weight: 15,
    },
    {
      name: 'Cost Efficiency',
      description: 'Resource utilization, operational costs, infrastructure optimization, trade-offs',
      weight: 10,
    },
    {
      name: 'Performance',
      description: 'Latency, throughput, caching strategies, data flow optimization',
      weight: 15,
    },
  ],
};

/**
 * Generate architecture evaluation prompt
 */
export function generateArchitecturePrompt(
  architecture: string,
  architectureType?: string,
  context?: string
): string {
  let prompt = `You are evaluating a software/system architecture design.\n\n`;
  
  prompt += `## Architecture Description\n`;
  if (architectureType) {
    prompt += `**Architecture Type:** ${architectureType}\n`;
  }
  prompt += `\`\`\`\n${architecture}\n\`\`\`\n\n`;
  
  prompt += `## Evaluation Criteria\n`;
  for (const criterion of ARCHITECTURE_CRITERIA.criteria) {
    prompt += `### ${criterion.name} (${criterion.weight}%)\n${criterion.description}\n\n`;
  }
  
  if (context) {
    prompt += `## Project Context & Requirements\n${context}\n\n`;
  }
  
  prompt += `## Instructions
Analyze this architecture design thoroughly. Consider:

1. **Scalability**: Can this architecture handle growth? Are there bottlenecks?
2. **Reliability**: What happens when components fail? Is there redundancy?
3. **Maintainability**: Is the system modular? Are boundaries clear?
4. **Security**: Are there security concerns? Is data protected?
5. **Cost**: Is this cost-effective? Any optimization opportunities?
6. **Performance**: Will this meet performance requirements?

For each issue found:
1. Identify its severity (high/medium/low)
2. Categorize it (design, security, performance, maintainability, other)
3. Specify the affected component or area
4. Describe the problem and its potential impact
5. Suggest architectural improvements

Score categories:
- scalability (0-10)
- reliability (0-10)
- maintainability (0-10)
- security (0-10)
- cost_efficiency (0-10)
- performance (0-10)

Provide your response as a JSON object with this structure:
{
  "summary": "Brief overall assessment",
  "score": {
    "overall": <weighted average 0-10>,
    "categories": {
      "scalability": <0-10>,
      "reliability": <0-10>,
      "maintainability": <0-10>,
      "security": <0-10>,
      "cost_efficiency": <0-10>,
      "performance": <0-10>
    }
  },
  "issues": [...],
  "strengths": [...],
  "improvements": [...]
}`;

  return prompt;
}

/**
 * Architecture evaluation system prompt
 */
export const ARCHITECTURE_SYSTEM_PROMPT = `You are a senior solutions architect with extensive experience in:
- Distributed systems and microservices
- Cloud architecture (AWS, GCP, Azure)
- Event-driven and message-based architectures
- Database design and data modeling
- Security architecture and compliance
- DevOps and infrastructure as code

Your architecture reviews are:
- Strategic, focusing on long-term implications
- Practical, considering implementation complexity
- Risk-aware, identifying potential failure points
- Cost-conscious, balancing quality with budget
- Clear, using proper architectural terminology

Always respond with valid JSON only.`;