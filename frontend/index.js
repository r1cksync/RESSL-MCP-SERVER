import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function testMCPServer() {
  console.log('🚀 Starting MCP File Search Server Test Client\n');

  // Path to the MCP server
  const serverPath = path.join(__dirname, '..', 'backend', 'dist', 'index.js');
  
  // Create client
  const client = new Client(
    {
      name: 'test-client',
      version: '1.0.0',
    },
    {
      capabilities: {},
    }
  );

  try {
    // Create transport with command and args
    console.log('Starting server...');
    const transport = new StdioClientTransport({
      command: 'node',
      args: [serverPath],
    });

    // Connect to server
    await client.connect(transport);
    console.log('✓ Connected to MCP server\n');

    // List available tools
    console.log('📋 Listing available tools...');
    const toolsResponse = await client.listTools();
    console.log('Available tools:', JSON.stringify(toolsResponse.tools, null, 2));
    console.log('\n');

    // Test 1: Search for "hello" (case-insensitive)
    console.log('🔍 Test 1: Searching for "hello" (case-insensitive)');
    console.log('='.repeat(60));
    const testFilePath = path.join(__dirname, '..', 'backend', 'test-file.txt');
    
    const result1 = await client.callTool({
      name: 'search_file',
      arguments: {
        filePath: testFilePath,
        keyword: 'hello',
        caseSensitive: false,
      },
    });
    
    console.log(result1.content[0].text);
    console.log('\n');

    // Test 2: Search for "hello" (case-sensitive)
    console.log('🔍 Test 2: Searching for "hello" (case-sensitive)');
    console.log('='.repeat(60));
    
    const result2 = await client.callTool({
      name: 'search_file',
      arguments: {
        filePath: testFilePath,
        keyword: 'hello',
        caseSensitive: true,
      },
    });
    
    console.log(result2.content[0].text);
    console.log('\n');

    // Test 3: Search for "test"
    console.log('🔍 Test 3: Searching for "test"');
    console.log('='.repeat(60));
    
    const result3 = await client.callTool({
      name: 'search_file',
      arguments: {
        filePath: testFilePath,
        keyword: 'test',
        caseSensitive: false,
      },
    });
    
    console.log(result3.content[0].text);
    console.log('\n');

    // Test 4: Search for non-existent keyword
    console.log('🔍 Test 4: Searching for "nonexistent"');
    console.log('='.repeat(60));
    
    const result4 = await client.callTool({
      name: 'search_file',
      arguments: {
        filePath: testFilePath,
        keyword: 'nonexistent',
        caseSensitive: false,
      },
    });
    
    console.log(result4.content[0].text);
    console.log('\n');

    // Test 5: Error handling - invalid file
    console.log('🔍 Test 5: Error handling (invalid file)');
    console.log('='.repeat(60));
    
    try {
      const result5 = await client.callTool({
        name: 'search_file',
        arguments: {
          filePath: 'nonexistent-file.txt',
          keyword: 'test',
        },
      });
      
      console.log(result5.content[0].text);
    } catch (error) {
      console.log('Error caught:', error.message);
    }
    console.log('\n');

    console.log('✅ All tests completed successfully!');
    
    // Close connection
    await client.close();
    
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

// Run the test
testMCPServer().catch(console.error);
