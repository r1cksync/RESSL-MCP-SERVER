#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  Tool,
} from '@modelcontextprotocol/sdk/types.js';
import { searchInFile, formatSearchResults } from './fileSearch.js';

/**
 * MCP Server for file keyword search
 */
class FileSearchServer {
  private server: Server;

  constructor() {
    this.server = new Server(
      {
        name: 'file-search-server',
        version: '1.0.0',
      },
      {
        capabilities: {
          tools: {},
        },
      }
    );

    this.setupToolHandlers();
    
    // Error handling
    this.server.onerror = (error) => console.error('[MCP Error]', error);
    process.on('SIGINT', async () => {
      await this.server.close();
      process.exit(0);
    });
  }

  private setupToolHandlers() {
    // List available tools
    this.server.setRequestHandler(ListToolsRequestSchema, async () => {
      return {
        tools: [
          {
            name: 'search_file',
            description: 'Search for a keyword within a file. Returns all matching lines with line numbers and highlighted matches.',
            inputSchema: {
              type: 'object',
              properties: {
                filePath: {
                  type: 'string',
                  description: 'Absolute or relative path to the file to search',
                },
                keyword: {
                  type: 'string',
                  description: 'The keyword to search for in the file',
                },
                caseSensitive: {
                  type: 'boolean',
                  description: 'Whether the search should be case-sensitive (default: false)',
                  default: false,
                },
              },
              required: ['filePath', 'keyword'],
            },
          } as Tool,
        ],
      };
    });

    // Handle tool calls
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      if (request.params.name === 'search_file') {
        const { filePath, keyword, caseSensitive } = request.params.arguments as {
          filePath: string;
          keyword: string;
          caseSensitive?: boolean;
        };

        try {
          // Validate inputs
          if (!filePath || typeof filePath !== 'string') {
            throw new Error('filePath must be a non-empty string');
          }

          if (!keyword || typeof keyword !== 'string') {
            throw new Error('keyword must be a non-empty string');
          }

          // Perform the search
          const results = await searchInFile(
            filePath,
            keyword,
            caseSensitive ?? false
          );

          // Format and return results
          const formattedOutput = formatSearchResults(results, keyword, filePath);

          return {
            content: [
              {
                type: 'text',
                text: formattedOutput,
              },
            ],
          };
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
          return {
            content: [
              {
                type: 'text',
                text: `Error: ${errorMessage}`,
              },
            ],
            isError: true,
          };
        }
      }

      throw new Error(`Unknown tool: ${request.params.name}`);
    });
  }

  async start() {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error('File Search MCP Server running on stdio');
  }
}

// Start the server
const server = new FileSearchServer();
server.start().catch(console.error);
