'use client';
import { useState } from 'react';

export default function LabReportPage() {
  const [experimentTitle, setExperimentTitle] = useState('');
  const [field, setField] = useState('');
  const [hypothesis, setHypothesis] = useState('');
  const [materials, setMaterials] = useState('');
  const [procedure, setProcedure] = useState('');
  const [observations, setObservations] = useState('');
  const [data, setData] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!experimentTitle.trim()) return;
    setLoading(true); setError(''); setResult('');
    const prompt = `Write a complete Methods and Results section for the following scientific experiment.

Experiment Title: ${experimentTitle}
Field: ${field || 'General Science'}
Hypothesis: ${hypothesis || 'Not specified'}
Materials Used: ${materials || 'Not specified'}
Procedure Summary: ${procedure || 'Not specified'}
Observations: ${observations || 'Not specified'}
Raw Data: ${data || 'Not specified'}

Write comprehensive scientific Methods and Results sections:

**METHODS SECTION:**
- Study Design description
- Materials & Equipment list
- Step-by-step procedure (past tense, passive voice)
- Data collection methods
- Statistical analysis approach

**RESULTS SECTION:**
- Summary of key findings (narrative form)
- Descriptive statistics
- How to present data tables/figures
- Statistical test results format
- Objective, factual tone — no interpretation`;
    try {
      const res = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-2xl">🔬</div>
            <h1 className="text-3xl font-bold text-white">AI Lab Report Writer</h1>
          </div>
          <p className="text-gray-400 text-sm ml-13">Generate Methods & Results sections for scientific lab reports</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="bg-gray-900/60 border border-gray-700/50 rounded-2xl p-5 backdrop-blur-sm">
            <h2 className="text-sm font-semibold text-blue-300 uppercase tracking-wider mb-4">Experiment Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs text-gray-400 mb-1.5 font-semibold uppercase tracking-wider">Experiment Title</label>
                <input value={experimentTitle} onChange={e => setExperimentTitle(e.target.value)} placeholder="e.g. Effect of pH on Enzyme Activity" className="w-full bg-gray-800/70 border border-gray-700/60 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/70 focus:ring-1 focus:ring-blue-500/30 transition-all" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1.5 font-semibold uppercase tracking-wider">Scientific Field</label>
                <input value={field} onChange={e => setField(e.target.value)} placeholder="e.g. Biology, Chemistry, Physics" className="w-full bg-gray-800/70 border border-gray-700/60 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/70 focus:ring-1 focus:ring-blue-500/30 transition-all" />
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-xs text-gray-400 mb-1.5 font-semibold uppercase tracking-wider">Hypothesis</label>
              <input value={hypothesis} onChange={e => setHypothesis(e.target.value)} placeholder="e.g. If pH increases, enzyme activity will decrease..." className="w-full bg-gray-800/70 border border-gray-700/60 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/70 focus:ring-1 focus:ring-blue-500/30 transition-all" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-gray-400 mb-1.5 font-semibold uppercase tracking-wider">Materials Used</label>
                <textarea value={materials} onChange={e => setMaterials(e.target.value)} placeholder="List equipment and materials..." rows={4} className="w-full bg-gray-800/70 border border-gray-700/60 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/70 focus:ring-1 focus:ring-blue-500/30 transition-all resize-none" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1.5 font-semibold uppercase tracking-wider">Procedure Summary</label>
                <textarea value={procedure} onChange={e => setProcedure(e.target.value)} placeholder="Briefly describe the steps..." rows={4} className="w-full bg-gray-800/70 border border-gray-700/60 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/70 focus:ring-1 focus:ring-blue-500/30 transition-all resize-none" />
              </div>
            </div>
          </div>
          <div className="bg-gray-900/60 border border-gray-700/50 rounded-2xl p-5 backdrop-blur-sm">
            <h2 className="text-sm font-semibold text-blue-300 uppercase tracking-wider mb-4">Data & Observations</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-gray-400 mb-1.5 font-semibold uppercase tracking-wider">Observations</label>
                <textarea value={observations} onChange={e => setObservations(e.target.value)} placeholder="Qualitative observations during experiment..." rows={5} className="w-full bg-gray-800/70 border border-gray-700/60 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/70 focus:ring-1 focus:ring-blue-500/30 transition-all resize-none" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1.5 font-semibold uppercase tracking-wider">Raw Data</label>
                <textarea value={data} onChange={e => setData(e.target.value)} placeholder="Tables, measurements, numerical data..." rows={5} className="w-full bg-gray-800/70 border border-gray-700/60 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/70 focus:ring-1 focus:ring-blue-500/30 transition-all resize-none" />
              </div>
            </div>
          </div>
          <button type="submit" disabled={loading || !experimentTitle.trim()} className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-900 disabled:cursor-not-allowed text-white text-sm font-semibold py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2">
            {loading ? <><span className="animate-spin">⟳</span> Writing Lab Report...</> : <><>✦ Generate Methods & Results</></>}
          </button>
          {error && <div className="bg-red-900/20 border border-red-800/50 rounded-xl px-4 py-3 text-red-300 text-sm">{error}</div>}
        </form>
        {result && (
          <div className="mt-6 bg-gray-900/60 border border-gray-700/50 rounded-2xl p-5 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-blue-300 uppercase tracking-wider">Generated Sections</h3>
              <button onClick={() => navigator.clipboard.writeText(result)} className="text-xs text-gray-400 hover:text-white bg-gray-800/70 px-3 py-1.5 rounded-lg border border-gray-700/50">Copy</button>
            </div>
            <pre className="text-gray-300 text-sm whitespace-pre-wrap font-mono leading-relaxed bg-gray-950/60 rounded-xl p-4 border border-gray-800/50 overflow-auto max-h-[500px]">{result}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
