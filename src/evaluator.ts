/**
 * Core evaluation engine
 */

import { LLMClient } from './llm-client.js';
import { 
  EvaluationResult, 
  EvaluationScenario,
  InputType,
  CodeReviewInput,
  ArchitectureInput,
  UIUXInput,
  TestCasesInput,
  CustomInput,
} from './types.js';
import { getContent, detectLanguage } from './utils/file-reader.js';
import { parseEvaluationResult } from './utils/response-parser.js';
import {
  generateCodeReviewPrompt,
  CODE_REVIEW_SYSTEM_PROMPT,
  generateArchitecturePrompt,
  ARCHITECTURE_SYSTEM_PROMPT,
  generateUIUXPrompt,
  UIUX_SYSTEM_PROMPT,
  generateTestCasesPrompt,
  TEST_CASES_SYSTEM_PROMPT,
  EVALUATOR_SYSTEM_PROMPT,
  JSON_OUTPUT_INSTRUCTION,
} from './prompts/index.js';

export class Evaluator {
  private llmClient: LLMClient;

  constructor(llmClient: LLMClient) {
    this.llmClient = llmClient;
  }

  /**
   * Evaluate code for quality, bugs, security, and performance
   */
  async evaluateCode(input: CodeReviewInput): Promise<EvaluationResult> {
    const startTime = Date.now();
    
    // Get content from text or file
    const content = await getContent(
      input.content, 
      input.input_type || 'text'
    );
    
    // Detect language if not provided and input is a file
    const language = input.language || 
      (input.input_type === 'file' ? detectLanguage(input.content) : undefined);
    
    // Generate prompt
    const prompt = generateCodeReviewPrompt(
      content,
      language,
      input.context,
      input.focus_areas
    );
    
    // Call LLM
    const response = await this.llmClient.chatJSON<Record<string, unknown>>(
      [
        { role: 'system', content: CODE_REVIEW_SYSTEM_PROMPT },
        { role: 'user', content: prompt },
      ]
    );
    
    // Parse and return result
    const result = parseEvaluationResult(response, 'code_review', this.llmClient.getModel());
    result.metadata.input_type = input.input_type || 'text';
    result.metadata.processing_time_ms = Date.now() - startTime;
    
    return result;
  }

  /**
   * Evaluate architecture design
   */
  async evaluateArchitecture(input: ArchitectureInput): Promise<EvaluationResult> {
    const startTime = Date.now();
    
    const content = await getContent(
      input.content,
      input.input_type || 'text'
    );
    
    const prompt = generateArchitecturePrompt(
      content,
      input.architecture_type,
      input.context
    );
    
    const response = await this.llmClient.chatJSON<Record<string, unknown>>(
      [
        { role: 'system', content: ARCHITECTURE_SYSTEM_PROMPT },
        { role: 'user', content: prompt },
      ]
    );
    
    const result = parseEvaluationResult(response, 'architecture', this.llmClient.getModel());
    result.metadata.input_type = input.input_type || 'text';
    result.metadata.processing_time_ms = Date.now() - startTime;
    
    return result;
  }

  /**
   * Evaluate UI/UX design
   */
  async evaluateUIUX(input: UIUXInput): Promise<EvaluationResult> {
    const startTime = Date.now();
    
    const content = await getContent(
      input.content,
      input.input_type || 'text'
    );
    
    const prompt = generateUIUXPrompt(
      content,
      input.platform,
      input.target_audience
    );
    
    const response = await this.llmClient.chatJSON<Record<string, unknown>>(
      [
        { role: 'system', content: UIUX_SYSTEM_PROMPT },
        { role: 'user', content: prompt },
      ]
    );
    
    const result = parseEvaluationResult(response, 'uiux', this.llmClient.getModel());
    result.metadata.input_type = input.input_type || 'text';
    result.metadata.processing_time_ms = Date.now() - startTime;
    
    return result;
  }

  /**
   * Evaluate test cases
   */
  async evaluateTestCases(input: TestCasesInput): Promise<EvaluationResult> {
    const startTime = Date.now();
    
    const content = await getContent(
      input.content,
      input.input_type || 'text'
    );
    
    // Get source code if provided
    let sourceCode: string | undefined;
    if (input.source_code) {
      // Source code is always provided as text
      sourceCode = input.source_code;
    }
    
    const prompt = generateTestCasesPrompt(
      content,
      input.test_type,
      sourceCode
    );
    
    const response = await this.llmClient.chatJSON<Record<string, unknown>>(
      [
        { role: 'system', content: TEST_CASES_SYSTEM_PROMPT },
        { role: 'user', content: prompt },
      ]
    );
    
    const result = parseEvaluationResult(response, 'test_cases', this.llmClient.getModel());
    result.metadata.input_type = input.input_type || 'text';
    result.metadata.processing_time_ms = Date.now() - startTime;
    
    return result;
  }

  /**
   * Evaluate with custom criteria
   */
  async evaluateCustom(input: CustomInput): Promise<EvaluationResult> {
    const startTime = Date.now();
    
    const content = await getContent(
      input.content,
      input.input_type || 'text'
    );
    
    // Build custom prompt
    let prompt = `You are performing a custom evaluation based on user-defined criteria.\n\n`;
    prompt += `## Content to Evaluate\n\`\`\`\n${content}\n\`\`\`\n\n`;
    prompt += `## Evaluation Criteria\n${input.criteria}\n\n`;
    
    if (input.output_format) {
      prompt += `## Output Focus\n${input.output_format}\n\n`;
    }
    
    prompt += `## Instructions
Analyze the content based on the criteria provided. Provide:
1. A brief summary of your assessment
2. Scores for relevant aspects (0-10 scale)
3. Specific issues found with severity and suggestions
4. Strengths and positive aspects
5. Prioritized improvement recommendations

${JSON_OUTPUT_INSTRUCTION}`;
    
    const response = await this.llmClient.chatJSON<Record<string, unknown>>(
      [
        { role: 'system', content: EVALUATOR_SYSTEM_PROMPT },
        { role: 'user', content: prompt },
      ]
    );
    
    const result = parseEvaluationResult(response, 'custom', this.llmClient.getModel());
    result.metadata.input_type = input.input_type || 'text';
    result.metadata.processing_time_ms = Date.now() - startTime;
    
    return result;
  }
}