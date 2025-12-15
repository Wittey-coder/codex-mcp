#!/usr/bin/env node
/**
 * Codex MCP Server - LLM Output Evaluation Tool
 * 
 * An MCP server that uses OpenAI-compatible LLMs to evaluate code, architecture,
 * UI/UX designs, test cases, and custom content.
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

import { getLLMConfig, validateConfig } from './config.js';
import { LLMClient } from './llm-client.js';
import { Evaluator } from './evaluator.js';
import { 
  getAllCriteria, 
  getCriteriaByScenario, 
  formatCriteria 
} from './prompts/index.js';
import { EvaluationScenario } from './types.js';

// Initialize configuration
const config = getLLMConfig();
validateConfig(config);

// Initialize LLM client and evaluator
const llmClient = new LLMClient(config);
const evaluator = new Evaluator(llmClient);

// Create MCP server
const server = new McpServer({
  name: "codex-evaluator",
  version: "1.0.0",
});

// Tool: Evaluate Code Review
server.tool(
  "evaluate_code_review",
  {
    content: z.string().describe("Code content or file path to evaluate"),
    input_type: z.enum(["text", "file"]).default("text").describe("Whether content is direct text or a file path"),
    language: z.string().optional().describe("Programming language (optional, auto-detected for files)"),
    context: z.string().optional().describe("Additional context about the code"),
    focus_areas: z.array(z.string()).optional().describe("Specific areas to focus on (e.g., ['security', 'performance'])"),
  },
  async (params) => {
    try {
      const result = await evaluator.evaluateCode({
        content: params.content,
        input_type: params.input_type,
        language: params.language,
        context: params.context,
        focus_areas: params.focus_areas,
      });

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(result, null, 2),
          },
        ],
      };
    } catch (error) {
      return {
        content: [
          {
            type: "text",
            text: `Error evaluating code: ${error instanceof Error ? error.message : String(error)}`,
          },
        ],
        isError: true,
      };
    }
  }
);

// Tool: Evaluate Architecture
server.tool(
  "evaluate_architecture",
  {
    content: z.string().describe("Architecture description or file path to evaluate"),
    input_type: z.enum(["text", "file"]).default("text").describe("Whether content is direct text or a file path"),
    architecture_type: z.enum(["microservices", "monolithic", "serverless", "event-driven", "other"]).optional().describe("Type of architecture"),
    context: z.string().optional().describe("Project requirements and constraints"),
  },
  async (params) => {
    try {
      const result = await evaluator.evaluateArchitecture({
        content: params.content,
        input_type: params.input_type,
        architecture_type: params.architecture_type,
        context: params.context,
      });

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(result, null, 2),
          },
        ],
      };
    } catch (error) {
      return {
        content: [
          {
            type: "text",
            text: `Error evaluating architecture: ${error instanceof Error ? error.message : String(error)}`,
          },
        ],
        isError: true,
      };
    }
  }
);

// Tool: Evaluate UI/UX
server.tool(
  "evaluate_uiux",
  {
    content: z.string().describe("UI/UX design description or file path to evaluate"),
    input_type: z.enum(["text", "file"]).default("text").describe("Whether content is direct text or a file path"),
    platform: z.enum(["web", "mobile", "desktop", "cross-platform"]).optional().describe("Target platform"),
    target_audience: z.string().optional().describe("Target user demographic"),
  },
  async (params) => {
    try {
      const result = await evaluator.evaluateUIUX({
        content: params.content,
        input_type: params.input_type,
        platform: params.platform,
        target_audience: params.target_audience,
      });

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(result, null, 2),
          },
        ],
      };
    } catch (error) {
      return {
        content: [
          {
            type: "text",
            text: `Error evaluating UI/UX: ${error instanceof Error ? error.message : String(error)}`,
          },
        ],
        isError: true,
      };
    }
  }
);

// Tool: Evaluate Test Cases
server.tool(
  "evaluate_test_cases",
  {
    content: z.string().describe("Test cases or file path to evaluate"),
    input_type: z.enum(["text", "file"]).default("text").describe("Whether content is direct text or a file path"),
    test_type: z.enum(["unit", "integration", "e2e", "mixed"]).optional().describe("Type of tests"),
    source_code: z.string().optional().describe("Source code being tested (for coverage analysis)"),
  },
  async (params) => {
    try {
      const result = await evaluator.evaluateTestCases({
        content: params.content,
        input_type: params.input_type,
        test_type: params.test_type,
        source_code: params.source_code,
      });

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(result, null, 2),
          },
        ],
      };
    } catch (error) {
      return {
        content: [
          {
            type: "text",
            text: `Error evaluating test cases: ${error instanceof Error ? error.message : String(error)}`,
          },
        ],
        isError: true,
      };
    }
  }
);

// Tool: Evaluate Custom
server.tool(
  "evaluate_custom",
  {
    content: z.string().describe("Content or file path to evaluate"),
    input_type: z.enum(["text", "file"]).default("text").describe("Whether content is direct text or a file path"),
    criteria: z.string().describe("Custom evaluation criteria and focus areas"),
    output_format: z.string().optional().describe("Specific aspects to include in output"),
  },
  async (params) => {
    try {
      const result = await evaluator.evaluateCustom({
        content: params.content,
        input_type: params.input_type,
        criteria: params.criteria,
        output_format: params.output_format,
      });

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(result, null, 2),
          },
        ],
      };
    } catch (error) {
      return {
        content: [
          {
            type: "text",
            text: `Error with custom evaluation: ${error instanceof Error ? error.message : String(error)}`,
          },
        ],
        isError: true,
      };
    }
  }
);

// Tool: List Evaluation Criteria
server.tool(
  "list_evaluation_criteria",
  {
    scenario: z.enum(["code_review", "architecture", "uiux", "test_cases", "all"]).describe("Scenario to get criteria for"),
  },
  async (params) => {
    try {
      if (params.scenario === "all") {
        const allCriteria = getAllCriteria();
        const formattedCriteria = allCriteria.map(formatCriteria).join("\n---\n\n");
        
        return {
          content: [
            {
              type: "text",
              text: formattedCriteria,
            },
          ],
        };
      }
      
      const criteria = getCriteriaByScenario(params.scenario as EvaluationScenario);
      
      if (!criteria) {
        return {
          content: [
            {
              type: "text",
              text: `No predefined criteria for scenario: ${params.scenario}. Use evaluate_custom for custom criteria.`,
            },
          ],
        };
      }
      
      return {
        content: [
          {
            type: "text",
            text: formatCriteria(criteria),
          },
        ],
      };
    } catch (error) {
      return {
        content: [
          {
            type: "text",
            text: `Error listing criteria: ${error instanceof Error ? error.message : String(error)}`,
          },
        ],
        isError: true,
      };
    }
  }
);

// Start the server
const transport = new StdioServerTransport();
await server.connect(transport);
console.error('Codex MCP server running on stdio');
console.error(`Using model: ${config.model}`);
console.error(`API base URL: ${config.apiBaseUrl}`);