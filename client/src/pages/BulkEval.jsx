import { useState } from 'react';
import { Play, FileText, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import Layout from '../components/Layout';

const DEFAULT_INPUT = `Explain quantum computing in one sentence.
Write a python function to reverse a string.
What is the capital of France?
Summarize the benefits of exercise.`;

export default function BulkEval() {
    const [input, setInput] = useState('');
    const [model, setModel] = useState(localStorage.getItem('defaultModel') || 'llama3.2');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleRun = async () => {
        setLoading(true);
        setError(null);
        setResults([]);

        try {
            // Parse input (assume simple line-separated prompts for now, or JSON)
            let items = [];
            try {
                // Try JSON first
                items = JSON.parse(input);
                if (!Array.isArray(items)) throw new Error("JSON must be an array");
            } catch (e) {
                // Fallback to line-separated
                items = input.split('\n').filter(line => line.trim()).map(line => ({
                    prompt: line.trim(),
                    model: model // Use selected model
                }));
            }

            // Normalize items if they are just strings from JSON
            items = items.map(item => typeof item === 'string' ? {
                prompt: item,
                model: model // Use selected model
            } : {
                ...item,
                model: item.model || model // Use selected model if not specified in JSON object
            });

            const response = await fetch('http://localhost:8000/api/v1/bulk', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ items })
            });

            if (!response.ok) throw new Error('Failed to run bulk evaluation');

            const data = await response.json();
            setResults(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Layout>
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">Bulk Evaluation</h1>
                        <p className="text-gray-500 mt-1">Run multiple prompts at once to benchmark performance.</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <select
                            value={model}
                            onChange={(e) => setModel(e.target.value)}
                            className="p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                        >
                            <option value="llama3.2">Llama 3.2 (Local)</option>
                            <option value="mistral">Mistral (Local)</option>
                            <option value="gemma">Gemma (Local)</option>
                        </select>
                        <button
                            onClick={handleRun}
                            disabled={loading || !input.trim()}
                            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? <Loader2 className="animate-spin" size={20} /> : <Play size={20} />}
                            Run Batch
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Input Section */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 h-full flex flex-col">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="font-bold text-gray-900 flex items-center gap-2">
                                    <FileText size={18} className="text-blue-500" />
                                    Input Dataset
                                </h3>
                                <button
                                    onClick={() => setInput(DEFAULT_INPUT)}
                                    className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                                >
                                    Load Example
                                </button>
                            </div>
                            <p className="text-xs text-gray-400 mb-2">
                                Enter one prompt per line, or paste a JSON array of objects.
                            </p>
                            <textarea
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Explain quantum computing...&#10;Write a poem about rust...&#10;Summarize the constitution..."
                                className="flex-1 w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none font-mono text-sm"
                            />
                            {error && (
                                <div className="mt-4 p-3 bg-red-50 text-red-700 text-sm rounded-lg flex items-center gap-2">
                                    <AlertCircle size={16} />
                                    {error}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Results Section */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden min-h-[500px]">
                            <div className="p-6 border-b border-gray-100">
                                <h3 className="font-bold text-gray-900">Results</h3>
                            </div>

                            {results.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-96 text-gray-400">
                                    <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                                        <FileText size={32} className="text-gray-300" />
                                    </div>
                                    <p>No results yet. Run a batch to see data.</p>
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-sm">
                                        <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-100">
                                            <tr>
                                                <th className="p-4">Prompt</th>
                                                <th className="p-4">Score</th>
                                                <th className="p-4">Feedback</th>
                                                <th className="p-4">Latency</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            {results.map((res) => (
                                                <tr key={res.id} className="hover:bg-gray-50 transition">
                                                    <td className="p-4 max-w-xs truncate" title={res.output}>
                                                        {/* We don't have prompt text directly in evaluation result unless we fetch prompt, 
                                 but we saved it in backend. For now, let's just show output preview or fetch prompt.
                                 Actually, the backend returns Evaluation object which has prompt_id. 
                                 Ideally we should return prompt text too. 
                                 For this MVP, let's just show the output preview.
                             */}
                                                        <span className="font-medium text-gray-900">Output:</span> {res.output.substring(0, 50)}...
                                                    </td>
                                                    <td className="p-4">
                                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${res.result.score >= 7 ? 'bg-green-100 text-green-800' :
                                                            res.result.score >= 4 ? 'bg-yellow-100 text-yellow-800' :
                                                                'bg-red-100 text-red-800'
                                                            }`}>
                                                            {res.result.score}/10
                                                        </span>
                                                    </td>
                                                    <td className="p-4 text-gray-600 max-w-xs truncate" title={res.result.feedback}>
                                                        {res.result.feedback}
                                                    </td>
                                                    <td className="p-4 text-gray-500 font-mono text-xs">
                                                        {res.result.latency}s
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
