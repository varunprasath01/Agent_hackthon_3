# 🔍 AI Code Review Agent

An advanced, production-scale static analyzer powered by NVIDIA's most powerful LLMs (e.g. `meta/llama-3.1-405b-instruct`). It ingests raw source code via an embedded Monaco Editor interface and delivers a comprehensive dashboard outlining security vulnerabilities, performance bottlenecks, and best practice improvements, complete with a fully refactored, optimized version of the code snippet.

## ✨ Features
- **Embedded Editor Engine:** Fully functional embedded Monaco Editor with syntax highlighting mapping dynamically to the user's selected language.
- **Strictly Parsed AI Responses:** Forces NVIDIA's API to respond perfectly in structured JSON.
- **Specialized Dashboard Components:** A beautiful Lucide-React powered grid highlighting Complexity analysis, Unit Test suggestions, and Edge Case considerations.
- **Syntax-Highlighted Output:** Renders the AI-refactored code cleanly via `react-syntax-highlighter`.
- **Dark Mode UI:** Utilizes TailwindCSS standard deep-gray (zinc/gray) theming.

## 🚀 Setup Instructions

### 1. Requirements
- Node.js installed (v16+)
- NVIDIA API Key

### 2. Configure Backend
```bash
cd backend
npm install
cp .env.example .env
```
Ensure your `NVIDIA_API_KEY` is present inside `.env`.

### 3. Starters
- Start Backend (`localhost:5000`): `npm run dev`
- Start Frontend (`localhost:5176`): `npm run dev` inside the `frontend` dir.
