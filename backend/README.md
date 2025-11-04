# MCP File Search Server

A Model Context Protocol (MCP) server that provides a tool for searching keywords within files.

## Features

- **File Search Tool**: Search for keywords in any text file
- Case-sensitive and case-insensitive search options
- Returns line numbers and content with highlighted matches
- Supports multiple matches per line
- Built with TypeScript and the MCP SDK

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

## Building

Build the TypeScript code:
```bash
npm run build
```

## Running the Server

Start the MCP server:
```bash
npm start
```

Or for development with auto-rebuild:
```bash
npm run watch
```

## Tool: search_file

Searches for a keyword within a file and returns all matching lines.

### Parameters

- `filePath` (string, required): Absolute or relative path to the file to search
- `keyword` (string, required): The keyword to search for in the file
- `caseSensitive` (boolean, optional): Whether the search should be case-sensitive (default: false)

### Example Usage

When connected to an MCP client, you can use the `search_file` tool:

```json
{
  "name": "search_file",
  "arguments": {
    "filePath": "example.txt",
    "keyword": "hello",
    "caseSensitive": false
  }
}
```

### Example Output

```
Found 3 matches for "hello" in "example.txt":

Line 1: **hello** world
Line 5: say **hello** to everyone
Line 10: **hello** there!
```

## Project Structure

```
backend/
├── src/
│   ├── index.ts           # Main MCP server
│   └── fileSearch.ts      # File search implementation
├── dist/                  # Compiled JavaScript
├── package.json
├── tsconfig.json
└── README.md
```

## Development

### Watch Mode

For development with automatic recompilation:
```bash
npm run watch
```

### Type Checking

TypeScript will check types during build. Ensure all files pass type checking before running.

## Connecting to MCP Clients

This server uses stdio transport and can be connected to any MCP-compatible client. Configure your client to run:

```bash
node dist/index.js
```

## Error Handling

The server handles various error cases:
- File not found
- Invalid file path
- Permission errors
- Invalid parameters

All errors are returned with descriptive messages.

## License

MIT
