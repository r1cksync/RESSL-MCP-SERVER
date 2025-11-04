import * as fs from 'fs/promises';
import * as path from 'path';

/**
 * Search result interface
 */
export interface SearchResult {
  line: number;
  content: string;
  matchStart: number;
  matchEnd: number;
}

/**
 * Search for a keyword in a file
 * @param filePath - Path to the file to search
 * @param keyword - Keyword to search for
 * @param caseSensitive - Whether the search should be case-sensitive (default: false)
 * @returns Array of search results with line numbers and content
 */
export async function searchInFile(
  filePath: string,
  keyword: string,
  caseSensitive: boolean = false
): Promise<SearchResult[]> {
  try {
    // Check if file exists
    const stats = await fs.stat(filePath);
    
    if (!stats.isFile()) {
      throw new Error(`Path "${filePath}" is not a file`);
    }

    // Read file content
    const content = await fs.readFile(filePath, 'utf-8');
    const lines = content.split('\n');
    
    // Prepare search keyword
    const searchKeyword = caseSensitive ? keyword : keyword.toLowerCase();
    const results: SearchResult[] = [];

    // Search through each line
    lines.forEach((line, index) => {
      const searchLine = caseSensitive ? line : line.toLowerCase();
      let startIndex = 0;

      // Find all occurrences in the line
      while (true) {
        const matchIndex = searchLine.indexOf(searchKeyword, startIndex);
        
        if (matchIndex === -1) {
          break;
        }

        results.push({
          line: index + 1,
          content: line,
          matchStart: matchIndex,
          matchEnd: matchIndex + keyword.length
        });

        startIndex = matchIndex + 1;
      }
    });

    return results;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Failed to search file: ${error.message}`);
    }
    throw error;
  }
}

/**
 * Format search results as a readable string
 * @param results - Array of search results
 * @param keyword - The keyword that was searched
 * @param filePath - Path to the file that was searched
 * @returns Formatted string with search results
 */
export function formatSearchResults(
  results: SearchResult[],
  keyword: string,
  filePath: string
): string {
  if (results.length === 0) {
    return `No matches found for "${keyword}" in "${filePath}"`;
  }

  const header = `Found ${results.length} match${results.length === 1 ? '' : 'es'} for "${keyword}" in "${filePath}":\n\n`;
  
  const formattedResults = results.map(result => {
    const linePrefix = `Line ${result.line}: `;
    const highlightedContent = 
      result.content.substring(0, result.matchStart) +
      `**${result.content.substring(result.matchStart, result.matchEnd)}**` +
      result.content.substring(result.matchEnd);
    
    return linePrefix + highlightedContent;
  }).join('\n');

  return header + formattedResults;
}
