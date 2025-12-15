/**
 * Type definitions for Codex MCP Server
 */

// Evaluation scenarios
export type EvaluationScenario = 
  | 'code_review' 
  | 'architecture' 
  | 'uiux' 
  | 'test_cases' 
  | 'custom';

// Input types
export type InputType = 'text' | 'file';

// Severity levels
export type Severity = 'high' | 'medium' | 'low';

// Issue categories
export type IssueCategory = 
  | 'bug' 
  | 'security' 
  | 'performance' 
  | 'style' 
  | 'design' 
  | 'maintainability'
  | 'accessibility'
  | 'usability'
  | 'coverage'
  | 'other';

// Architecture types
export type ArchitectureType = 
  | 'microservices' 
  | 'monolithic' 
  | 'serverless' 
  | 'event-driven' 
  | 'other';

// Platform types
export type PlatformType = 'web' | 'mobile' | 'desktop' | 'cross-platform';

// Test types
export type TestType = 'unit' | 'integration' | 'e2e' | 'mixed';

// Individual issue in evaluation result
export interface EvaluationIssue {
  severity: Severity;
  category: IssueCategory;
  location: string;
  description: string;
  suggestion: string;
}

// Improvement suggestion
export interface ImprovementSuggestion {
  priority: Severity;
  description: string;
  rationale: string;
}

// Score breakdown by category
export interface ScoreCategories {
  [key: string]: number;
}

// Overall score structure
export interface EvaluationScore {
  overall: number;
  categories: ScoreCategories;
}

// Metadata about the evaluation
export interface EvaluationMetadata {
  evaluator_model: string;
  scenario: EvaluationScenario | string;
  timestamp: string;
  input_type: InputType;
  processing_time_ms?: number;
}

// Complete evaluation result
export interface EvaluationResult {
  summary: string;
  score: EvaluationScore;
  issues: EvaluationIssue[];
  strengths: string[];
  improvements: ImprovementSuggestion[];
  metadata: EvaluationMetadata;
}

// LLM API configuration
export interface LLMConfig {
  apiBaseUrl: string;
  apiKey: string;
  model: string;
  maxTokens: number;
  temperature: number;
}

// OpenAI-compatible chat message
export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

// OpenAI-compatible chat completion request
export interface ChatCompletionRequest {
  model: string;
  messages: ChatMessage[];
  max_tokens?: number;
  temperature?: number;
  response_format?: { type: 'json_object' | 'text' };
}

// OpenAI-compatible chat completion response
export interface ChatCompletionResponse {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: {
    index: number;
    message: ChatMessage;
    finish_reason: string;
  }[];
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

// Evaluation criteria definition
export interface EvaluationCriteria {
  name: string;
  description: string;
  weight: number;
}

// Scenario-specific criteria set
export interface ScenarioCriteria {
  scenario: EvaluationScenario;
  description: string;
  criteria: EvaluationCriteria[];
}

// Tool input parameters
export interface CodeReviewInput {
  content: string;
  input_type?: InputType;
  language?: string;
  context?: string;
  focus_areas?: string[];
}

export interface ArchitectureInput {
  content: string;
  input_type?: InputType;
  architecture_type?: ArchitectureType;
  context?: string;
}

export interface UIUXInput {
  content: string;
  input_type?: InputType;
  platform?: PlatformType;
  target_audience?: string;
}

export interface TestCasesInput {
  content: string;
  input_type?: InputType;
  test_type?: TestType;
  source_code?: string;
}

export interface CustomInput {
  content: string;
  input_type?: InputType;
  criteria: string;
  output_format?: string;
}

export interface ListCriteriaInput {
  scenario: EvaluationScenario | 'all';
}