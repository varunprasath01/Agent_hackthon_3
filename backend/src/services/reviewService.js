const { generateWithNvidia } = require('./nvidiaService');

async function analyzeCode(code, language) {
  const systemPrompt = `You are an elite Senior Staff Code Reviewer.
Your goal is to deeply statically analyze the user's source code and return a robust JSON review containing exactly the keys below. NO markdown, NO backticks around the JSON.
{
  "overallScore": 85,
  "complexity": "e.g. O(N^2) or cyclomatic complexity insights",
  "performanceIssues": ["issue 1", "issue 2"],
  "securityIssues": ["issue 1", "issue 2"],
  "bestPractices": ["practice 1", "practice 2"],
  "refactoredCode": "// Complete rewritten optimized code snippet in same language",
  "documentation": "Generated inline docs or summary",
  "unitTestSuggestions": ["Mock X", "Test for null"],
  "edgeCases": ["What if input is empty?", "Integer overflow"]
}`;

  try {
    const userPrompt = `Target Language: ${language}\nSource Code:\n${code}`;
    const rawResult = await generateWithNvidia(userPrompt, systemPrompt);
    const cleanJsonString = rawResult.replace(/^\s*```json/i, '').replace(/\s*```$/i, '').trim();
    return JSON.parse(cleanJsonString);
  } catch (err) {
    throw new Error('Failed to analyze code successfully. Ensure prompt conforms to format. ' + err.message);
  }
}

module.exports = { analyzeCode };
