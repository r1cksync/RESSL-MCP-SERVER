import { searchInFile, formatSearchResults } from './fileSearch.js';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function testSearch() {
  console.log('🔍 Testing File Search Functionality\n');
  
  const testFile = path.join(__dirname, '..', 'test-file.txt');
  
  // Test 1: Case-insensitive search for "hello"
  console.log('Test 1: Searching for "hello" (case-insensitive)');
  console.log('='.repeat(50));
  try {
    const results1 = await searchInFile(testFile, 'hello', false);
    console.log(formatSearchResults(results1, 'hello', testFile));
    console.log('\n');
  } catch (error) {
    console.error('Error:', error);
  }
  
  // Test 2: Case-sensitive search for "hello"
  console.log('Test 2: Searching for "hello" (case-sensitive)');
  console.log('='.repeat(50));
  try {
    const results2 = await searchInFile(testFile, 'hello', true);
    console.log(formatSearchResults(results2, 'hello', testFile));
    console.log('\n');
  } catch (error) {
    console.error('Error:', error);
  }
  
  // Test 3: Search for "test"
  console.log('Test 3: Searching for "test" (case-insensitive)');
  console.log('='.repeat(50));
  try {
    const results3 = await searchInFile(testFile, 'test', false);
    console.log(formatSearchResults(results3, 'test', testFile));
    console.log('\n');
  } catch (error) {
    console.error('Error:', error);
  }
  
  // Test 4: Search for non-existent keyword
  console.log('Test 4: Searching for "xyz" (should find nothing)');
  console.log('='.repeat(50));
  try {
    const results4 = await searchInFile(testFile, 'xyz', false);
    console.log(formatSearchResults(results4, 'xyz', testFile));
    console.log('\n');
  } catch (error) {
    console.error('Error:', error);
  }
  
  console.log('✅ All tests completed!');
}

testSearch().catch(console.error);
