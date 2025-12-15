/**
 * OpenAI-compatible LLM API client
 */

import axios, { AxiosInstance, AxiosError } from 'axios';
import {
  LLMConfig,
  ChatMessage,
  ChatCompletionRequest,
  ChatCompletionResponse,
} from './types.js';

export class LLMClient {
  private client: AxiosInstance;
  private config: LLMConfig;

  constructor(config: LLMConfig) {
    this.config = config;
    this.client = axios.create({
      baseURL: config.apiBaseUrl,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.apiKey}`,
      },
      timeout: 120000, // 2 minute timeout for long evaluations
    });
  }

  /**
   * Send a chat completion request to the LLM
   */
  async chat(
    messages: ChatMessage[],
    options?: {
      maxTokens?: number;
      temperature?: number;
      jsonMode?: boolean;
    }
  ): Promise<string> {
    const request: ChatCompletionRequest = {
      model: this.config.model,
      messages,
      max_tokens: options?.maxTokens ?? this.config.maxTokens,
      temperature: options?.temperature ?? this.config.temperature,
    };

    // Enable JSON mode if requested
    if (options?.jsonMode) {
      request.response_format = { type: 'json_object' };
    }

    try {
      const response = await this.client.post<ChatCompletionResponse>(
        '/chat/completions',
        request
      );

      const content = response.data.choices[0]?.message?.content;
      if (!content) {
        throw new Error('No content in LLM response');
      }

      return content;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError<{ error?: { message?: string } }>;
        const errorMessage = axiosError.response?.data?.error?.message 
          || axiosError.message 
          || 'Unknown API error';
        throw new Error(`LLM API error: ${errorMessage}`);
      }
      throw error;
    }
  }

  /**
   * Send a chat completion request and parse JSON response
   */
  async chatJSON<T>(
    messages: ChatMessage[],
    options?: {
      maxTokens?: number;
      temperature?: number;
    }
  ): Promise<T> {
    const content = await this.chat(messages, {
      ...options,
      jsonMode: true,
    });

    try {
      return JSON.parse(content) as T;
    } catch (error) {
      // Try to extract JSON from the response if it's wrapped in markdown
      const jsonMatch = content.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
      if (jsonMatch) {
        try {
          return JSON.parse(jsonMatch[1]) as T;
        } catch {
          // Fall through to error
        }
      }
      throw new Error(`Failed to parse LLM response as JSON: ${content.substring(0, 200)}...`);
    }
  }

  /**
   * Get the current model name
   */
  getModel(): string {
    return this.config.model;
  }
}