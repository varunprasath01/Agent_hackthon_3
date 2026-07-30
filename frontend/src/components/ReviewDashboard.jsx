import React from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { ShieldAlert, Zap, BookOpen, AlertTriangle, Lightbulb, Activity, Code2, ClipboardCheck } from 'lucide-react';

const ReviewDashboard = ({ results, language }) => {
    if (!results) return null;

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
            {/* Top Banner (Score & Complexity) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-1 bg-gray-900 border border-gray-800 rounded-2xl flex flex-col items-center justify-center p-8 shadow-xl">
                    <div className="text-gray-400 font-medium mb-2 uppercase tracking-widest text-xs flex items-center gap-2">
                        <Activity size={14} /> Overall Score
                    </div>
                    <div className="text-6xl font-black bg-clip-text text-transparent bg-gradient-to-br from-green-400 to-blue-500">
                        {results.overallScore}
                    </div>
                    <span className="text-gray-500 text-sm mt-1">/ 100</span>
                </div>

                <div className="md:col-span-2 bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-xl flex flex-col justify-center">
                    <h3 className="text-gray-300 font-medium flex items-center gap-2 mb-3">
                        <Zap size={18} className="text-yellow-500" /> Complexity Analysis
                    </h3>
                    <p className="text-gray-400 leading-relaxed text-sm">
                        {results.complexity}
                    </p>
                </div>
            </div>

            {/* Grid for Issues & Suggestions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Security Issues */}
                <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-xl">
                    <h3 className="text-gray-300 font-medium flex items-center gap-2 mb-4">
                        <ShieldAlert size={18} className="text-red-500" /> Security Issues
                    </h3>
                    {results.securityIssues?.length > 0 ? (
                        <ul className="space-y-2">
                            {results.securityIssues.map((issue, idx) => (
                                <li key={idx} className="flex gap-3 text-sm text-gray-400 items-start">
                                    <span className="text-red-500 font-bold">•</span>
                                    {issue}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="text-gray-500 text-sm flex items-center gap-2"><ClipboardCheck size={16} className="text-green-500" /> No apparent security vulnerabilities found.</div>
                    )}
                </div>

                {/* Performance Issues */}
                <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-xl">
                    <h3 className="text-gray-300 font-medium flex items-center gap-2 mb-4">
                        <AlertTriangle size={18} className="text-yellow-500" /> Performance Bottlenecks
                    </h3>
                    {results.performanceIssues?.length > 0 ? (
                        <ul className="space-y-2">
                            {results.performanceIssues.map((issue, idx) => (
                                <li key={idx} className="flex gap-3 text-sm text-gray-400 items-start">
                                    <span className="text-yellow-500 font-bold">•</span>
                                    {issue}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="text-gray-500 text-sm flex items-center gap-2"><ClipboardCheck size={16} className="text-green-500" /> No significant performance issues detected.</div>
                    )}
                </div>
            </div>

            {/* Best Practices & Edge Cases */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-xl">
                    <h3 className="text-gray-300 font-medium flex items-center gap-2 mb-4">
                        <Lightbulb size={18} className="text-green-400" /> Best Practices & Suggestions
                    </h3>
                    <ul className="space-y-2">
                        {results.bestPractices?.map((bp, idx) => (
                            <li key={idx} className="flex gap-3 text-sm text-gray-400 items-start">
                                <span className="text-green-400 font-bold">•</span> {bp}
                            </li>
                        ))}
                        {results.unitTestSuggestions?.map((uts, idx) => (
                            <li key={idx + "-uts"} className="flex gap-3 text-sm text-gray-400 items-start">
                                <span className="text-purple-400 font-bold text-xs mt-0.5">TEST</span> {uts}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-xl">
                    <h3 className="text-gray-300 font-medium flex items-center gap-2 mb-4">
                        <AlertTriangle size={18} className="text-orange-500" /> Edge Cases to Consider
                    </h3>
                    <ul className="space-y-2">
                        {results.edgeCases?.map((ec, idx) => (
                            <li key={idx} className="flex gap-2 text-sm text-gray-400 items-start">
                                <span className="text-orange-500 font-bold">↳</span> {ec}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Refactored Code */}
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-xl overflow-hidden">
                <h3 className="text-gray-300 font-medium flex items-center gap-2 mb-4">
                    <Code2 size={18} className="text-blue-400" /> Refactored Code Segment
                </h3>
                <p className="text-gray-400 text-sm mb-4">
                    <BookOpen className="inline-block mr-1 text-gray-500" size={14} />
                    <strong>Documentation:</strong> {results.documentation}
                </p>
                <div className="rounded-xl overflow-hidden border border-gray-800">
                    <SyntaxHighlighter
                        language={language.toLowerCase()}
                        style={vscDarkPlus}
                        showLineNumbers={true}
                        customStyle={{ margin: 0, padding: '1.5rem', background: '#0F111A' }}
                    >
                        {results.refactoredCode || '// No code outputted by agent.'}
                    </SyntaxHighlighter>
                </div>
            </div>
        </div>
    );
};

export default ReviewDashboard;
