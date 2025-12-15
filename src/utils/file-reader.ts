/**
 * File reading utilities
 */

import { readFile } from 'fs/promises';
import { existsSync } from 'fs';
import { resolve, isAbsolute } from 'path';

/**
 * Read content from a file path
 */
export async function readFileContent(filePath: string): Promise<string> {
  // Resolve the path (handle relative paths)
  const absolutePath = isAbsolute(filePath) 
    ? filePath 
    : resolve(process.cwd(), filePath);

  // Check if file exists
  if (!existsSync(absolutePath)) {
    throw new Error(`File not found: ${filePath}`);
  }

  try {
    const content = await readFile(absolutePath, 'utf-8');
    return content;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Failed to read file ${filePath}: ${error.message}`);
    }
    throw error;
  }
}

/**
 * Get content from either direct text or file path
 */
export async function getContent(
  content: string,
  inputType: 'text' | 'file'
): Promise<string> {
  if (inputType === 'file') {
    return readFileContent(content);
  }
  return content;
}

/**
 * Detect programming language from file extension
 */
export function detectLanguage(filePath: string): string | undefined {
  const extensionMap: Record<string, string> = {
    '.ts': 'typescript',
    '.tsx': 'typescript',
    '.js': 'javascript',
    '.jsx': 'javascript',
    '.py': 'python',
    '.java': 'java',
    '.go': 'go',
    '.rs': 'rust',
    '.cpp': 'cpp',
    '.c': 'c',
    '.cs': 'csharp',
    '.rb': 'ruby',
    '.php': 'php',
    '.swift': 'swift',
    '.kt': 'kotlin',
    '.scala': 'scala',
    '.vue': 'vue',
    '.svelte': 'svelte',
    '.html': 'html',
    '.css': 'css',
    '.scss': 'scss',
    '.sql': 'sql',
    '.sh': 'bash',
    '.yaml': 'yaml',
    '.yml': 'yaml',
    '.json': 'json',
    '.xml': 'xml',
    '.md': 'markdown',
  };

  const ext = filePath.toLowerCase().match(/\.[^.]+$/)?.[0];
  return ext ? extensionMap[ext] : undefined;
}