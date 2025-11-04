# MCP Test Client (Frontend)

A simple Node.js client to test the MCP File Search Server.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Make sure the backend server is built:
```bash
cd ../backend
npm run build
cd ../frontend
```

3. Run the test client:
```bash
npm start
```

## What it does

This test client will:
- ✅ Connect to the MCP server
- ✅ List available tools
- ✅ Run multiple search tests with different parameters
- ✅ Test case-sensitive and case-insensitive searches
- ✅ Test error handling

## Sample Output

The client will run several automated tests and display:
- Available tools from the server
- Search results with line numbers and matches
- Error handling scenarios

This demonstrates that your MCP server is working correctly without needing Claude Desktop!
