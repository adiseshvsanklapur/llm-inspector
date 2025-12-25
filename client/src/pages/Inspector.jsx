import { useState } from 'react';
import { Play, CheckCircle } from 'lucide-react';
import Layout from '../components/Layout';

export default function Inspector() {
    const [prompt, setPrompt] = useState('');
    const [model, setModel] = useState(localStorage.getItem('defaultModel') || 'llama3.2');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const handleEvaluate = async () => {
        setLoading(true);
        try {
            // Create prompt first
            const promptRes = await fetch('http://localhost:8000/api/v1/prompts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title: 'Inspector Test', content: prompt, model }),
            });
            const promptData = await promptRes.json();

            // Run evaluation
            const evalRes = await fetch(`http://localhost:8000/api/v1/evaluations/${promptData.id}`, {
                method: 'POST',
            });
            const evalData = await evalRes.json();
            setResult(evalData);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Layout>
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">LLM Inspector</h1>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Model</label>
                        <select
                            value={model}
                            onChange={(e) => setModel(e.target.value)}
                            className="w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        >
                            <option value="llama3.2">Llama 3.2 (Local)</option>
                            <option value="mistral">Mistral (Local)</option>
                            <option value="gemma">Gemma (Local)</option>
                        </select>
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Prompt</label>
                        <textarea
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            className="w-full h-40 p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                            placeholder="Enter your prompt here..."
                        />
                    </div>

                    <button
                        onClick={handleEvaluate}
                        disabled={loading || !prompt}
                        className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-white transition
              ${loading || !prompt ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
                    >
                        {loading ? 'Evaluating...' : <><Play size={18} /> Run Inspection</>}
                    </button>
                </div>

                {result && (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 animate-fade-in">
                        <h2 className="text-xl font-bold text-gray-800 mb-4">Inspection Results</h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                            <div className="p-4 bg-gray-50 rounded-lg">
                                <div className="text-sm text-gray-500">Quality Score</div>
                                <div className="text-2xl font-bold text-blue-600">{result.result.score}/10</div>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-lg">
                                <div className="text-sm text-gray-500">Latency</div>
                                <div className="text-2xl font-bold text-gray-700">{result.result.latency}s</div>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-lg">
                                <div className="text-sm text-gray-500">Est. Cost</div>
                                <div className="text-2xl font-bold text-gray-700">${result.result.cost}</div>
                            </div>
                        </div>

                        <div className="mb-6">
                            <h3 className="font-medium text-gray-700 mb-2">Model Output</h3>
                            <div className="p-4 bg-gray-50 rounded-lg font-mono text-sm whitespace-pre-wrap">
                                {result.output}
                            </div>
                        </div>

                        <div>
                            <h3 className="font-medium text-gray-700 mb-2">Inspector Feedback</h3>
                            <div className="flex items-start gap-3 p-4 bg-blue-50 text-blue-800 rounded-lg">
                                <CheckCircle size={20} className="mt-0.5 flex-shrink-0" />
                                <p>{result.result.feedback}</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
}
