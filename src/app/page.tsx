'use client';

import { useState } from 'react';
import { analyzeEmail, AnalysisResult } from '@/utils/scanner';

export default function PhishGuard() {
  const [emailContent, setEmailContent] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleScan = () => {
    if (!emailContent.trim()) return;
    const analysis = analyzeEmail(emailContent);
    setResult(analysis);
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Safe': return 'text-green-400 border-green-400';
      case 'Warning': return 'text-yellow-400 border-yellow-400';
      case 'Danger': return 'text-red-500 border-red-500';
      default: return 'text-gray-400 border-gray-400';
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 font-sans p-6 md:p-12">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="mb-12 text-center">
          <h1 className="text-5xl font-extrabold tracking-tight mb-4 bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            PhishGuard
          </h1>
          <p className="text-slate-400 text-lg">
            Protect yourself from phishing and scam emails with instant heuristic analysis.
          </p>
        </header>

        {/* Scanner Input */}
        <section className="bg-slate-900/50 rounded-2xl p-6 border border-slate-800 shadow-2xl mb-8">
          <label className="block text-sm font-medium text-slate-400 mb-3 ml-1">
            PASTE EMAIL CONTENT BELOW
          </label>
          <textarea
            className="w-full h-64 bg-slate-950/50 rounded-xl border border-slate-700 p-4 text-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
            placeholder="Drop the suspicious email content here..."
            value={emailContent}
            onChange={(e) => setEmailContent(e.target.value)}
          />
          <button
            onClick={handleScan}
            className="w-full mt-6 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold py-4 rounded-xl shadow-lg transform transition-all active:scale-[0.98] focus:ring-2 focus:ring-blue-400 outline-none"
          >
            SCAN FOR THREATS
          </button>
        </section>

        {/* Results Dashboard */}
        {result && (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className={`p-8 rounded-2xl border-2 ${getLevelColor(result.level)} bg-slate-900 shadow-xl`}>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <h2 className="text-3xl font-bold mb-2">RISK LEVEL: {result.level.toUpperCase()}</h2>
                  <p className="text-slate-300 text-lg leading-relaxed">
                    {result.recommendation}
                  </p>
                </div>
                
                {/* Visual Meter */}
                <div className="flex flex-col items-center">
                  <div className="relative w-32 h-32 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="64"
                        cy="64"
                        r="58"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        className="opacity-20"
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="58"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        strokeDasharray={364.4}
                        strokeDashoffset={364.4 - (364.4 * result.score) / 100}
                        strokeLinecap="round"
                        className="transition-all duration-1000 ease-out"
                      />
                    </svg>
                    <span className="absolute text-2xl font-black">{result.score}%</span>
                  </div>
                  <span className="text-xs uppercase tracking-widest mt-2 opacity-60">Risk Score</span>
                </div>
              </div>

              {/* Red Flags List */}
              {result.redFlags.length > 0 && (
                <div className="mt-8 pt-6 border-t border-slate-800">
                  <h3 className="text-sm font-bold tracking-widest text-slate-400 mb-4">RED FLAGS DETECTED</h3>
                  <ul className="space-y-3">
                    {result.redFlags.map((flag, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-slate-300 bg-slate-950/40 p-3 rounded-lg border border-slate-800/50">
                        <span className="mt-1 flex-shrink-0 w-2 h-2 rounded-full bg-current" />
                        {flag}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        )}

        <footer className="mt-16 text-center text-slate-500 text-sm">
          Built with PhishGuard Engine • Hackathon 2026
        </footer>
      </div>
    </main>
  );
}
