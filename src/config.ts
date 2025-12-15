/**
 * Configuration management for Codex MCP Server
 */

import { LLMConfig } from './types.js';

/**
 * Get LLM configuration from environment variables
 */
export function getLLMConfig(): LLMConfig {
  const apiKey = process.env.LLM_API_KEY;
  
  if (!apiKey) {
    throw new Error('LLM_API_KEY environment variable is required');
  }

  return {
    apiBaseUrl: process.env.LLM_API_BASE_URL || 'https://api.openai.com/v1',
    apiKey,
    model: process.env.LLM_MODEL || 'gpt-5.2',
    maxTokens: parseInt(process.env.LLM_MAX_TOKENS || '4096', 10),
    temperature: parseFloat(process.env.LLM_TEMPERATURE || '0.3'),
  };
}

/**
 * Validate configuration
 */
export function validateConfig(config: LLMConfig): void {
  if (!config.apiBaseUrl) {
    throw new Error('API base URL is required');
  }
  
  if (!config.apiKey) {
    throw new Error('API key is required');
  }
  
  if (!config.model) {
    throw new Error('Model name is required');
  }
  
  if (config.maxTokens < 1 || config.maxTokens > 128000) {
    throw new Error('Max tokens must be between 1 and 128000');
  }
  
  if (config.temperature < 0 || config.temperature > 2) {
    throw new Error('Temperature must be between 0 and 2');
  }
}

/**
 * Default configuration values
 */
export const DEFAULT_CONFIG = {
  apiBaseUrl: 'https://api.openai.com/v1',
  model: 'gpt-5.2',
  maxTokens: 4096,
  temperature: 0.3,
} as const;