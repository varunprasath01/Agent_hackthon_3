import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { analyzeCode } from './api';
import ReviewDashboard from './components/ReviewDashboard';
import { Terminal, Loader2, Code2, Check, AlertCircle } from 'lucide-react';

const LANGUAGES = [
    'JavaScript', 'TypeScript', 'Python', 'Go', 'Java', 'C++', 'Rust', 'PHP', 'Ruby', 'HTML'
];

function App() {
    const [code, setCode] = useState('// Paste your source code here...');
    const [language, setLanguage] = useState('JavaScript');

    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [results, setResults] = useState(null);
    const [errorMsg, setErrorMsg] = useState('');

    const handleEditorChange = (value) => {
        setCode(value || '');
    };

    const handleAnalyze = async () => {
        if (!code.trim() || code === '// Paste your source code here...') return;

        setIsAnalyzing(true);
        setResults(null);
        setErrorMsg('');

        try {
            const res = await analyzeCode(code, language);
            if (res.success) {
                setResults(res.data);
            }
        } catch (err) {
            setErrorMsg(err.message);
        } finally {
            setIsAnalyzing(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-950 text-gray-200">

            {/* Header */}
            <header className="border-b border-gray-900 bg-gray-900/40 backdrop-blur-md sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="bg-gradient-to-tr from-blue-500 to-cyan-500 p-2 rounded-lg text-gray-950">
                            <Terminal size={24} />
                        </div>
                        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">
                            AI Code Review Agent
                        </h1>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-gray-400">Target Language:</span>
                        <select
                            value={language}
                            onChange={(e) => setLanguage(e.target.value)}
                            className="bg-gray-800 border-none rounded-lg text-sm px-3 py-1.5 focus:ring-1 focus:ring-blue-500 text-gray-200 outline-none"
                            disabled={isAnalyzing}
                        >
                            {LANGUAGES.map(lang => (
                                <option key={lang} value={lang}>{lang}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-8">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Left Column: Monaco Editor */}
                    <div className="flex flex-col h-[calc(100vh-160px)] sticky top-28 border border-gray-800 rounded-2xl overflow-hidden shadow-2xl bg-gray-900">
                        <div className="px-4 py-3 bg-gray-800/50 border-b border-gray-800 flex justify-between items-center">
                            <span className="font-mono text-sm text-gray-400 flex items-center gap-2">
                                <Code2 size={16} /> source_code.{language.toLowerCase()}
                            </span>
                            <button
                                onClick={handleAnalyze}
                                disabled={isAnalyzing}
                                className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold px-4 py-1.5 rounded-md transition-colors flex items-center gap-2 disabled:bg-gray-700 disabled:text-gray-500"
                            >
                                {isAnalyzing ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
                                {isAnalyzing ? 'Analyzing...' : 'Run Analysis'}
                            </button>
                        </div>
                        <div className="flex-grow">
                            <Editor
                                height="100%"
                                language={language.toLowerCase()}
                                theme="vs-dark"
                                value={code}
                                onChange={handleEditorChange}
                                options={{
                                    minimap: { enabled: false },
                                    fontSize: 14,
                                    wordWrap: 'on',
                                    padding: { top: 16 }
                                }}
                            />
                        </div>
                    </div>

                    {/* Right Column: Review Dashboard */}
                    <div className="overflow-y-auto w-full pb-16">
                        {!results && !isAnalyzing && !errorMsg && (
                            <div className="h-full flex flex-col items-center justify-center text-gray-500 border-2 border-dashed border-gray-800 rounded-2xl p-12 text-center pt-32">
                                <Terminal size={48} className="mb-4 text-gray-700" />
                                <h3 className="text-xl font-bold text-gray-400 mb-2">Ready to Analyze</h3>
                                <p className="text-sm max-w-sm">Paste your source code in the editor, select the language, and click "Run Analysis" to get feedback.</p>
                            </div>
                        )}

                        {isAnalyzing && (
                            <div className="h-full flex flex-col items-center justify-center text-blue-500 space-y-4 pt-48">
                                <Loader2 size={48} className="animate-spin" />
                                <p className="font-mono text-sm animate-pulse text-blue-400">Deep inspecting abstract syntax tree...</p>
                            </div>
                        )}

                        {errorMsg && (
                            <div className="bg-red-950/40 border border-red-500/30 rounded-xl p-4 text-red-400 flex items-start gap-3 mt-4">
                                <AlertCircle className="mt-0.5 flex-shrink-0" size={18} />
                                <p className="text-sm">{errorMsg}</p>
                            </div>
                        )}

                        <ReviewDashboard results={results} language={language} />
                    </div>
                </div>
            </main>
        </div>
    );
}

export default App;
