import { useState, useEffect } from 'react';
import { Clock, CheckCircle, XCircle } from 'lucide-react';
import Layout from '../components/Layout';

export default function History() {
    const [evaluations, setEvaluations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:8000/api/v1/evaluations')
            .then(res => res.json())
            .then(data => {
                setEvaluations(data.reverse()); // Show newest first
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    return (
        <Layout>
            <div className="max-w-5xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-8">Evaluation History</h1>

                {loading ? (
                    <div className="text-gray-500">Loading history...</div>
                ) : evaluations.length === 0 ? (
                    <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
                        <Clock size={48} className="mx-auto text-gray-300 mb-4" />
                        <h3 className="text-lg font-medium text-gray-900">No evaluations yet</h3>
                        <p className="text-gray-500">Run your first inspection to see it here.</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {evaluations.map((evalItem) => (
                            <div key={evalItem.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <div className="text-sm text-gray-500 mb-1">
                                            {new Date(evalItem.created_at).toLocaleString()}
                                        </div>
                                        <div className="font-medium text-gray-900 line-clamp-2">
                                            {evalItem.output.substring(0, 100)}...
                                        </div>
                                    </div>
                                    <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-bold ${evalItem.result.score >= 7 ? 'bg-green-100 text-green-700' :
                                            evalItem.result.score >= 4 ? 'bg-yellow-100 text-yellow-700' :
                                                'bg-red-100 text-red-700'
                                        }`}>
                                        {evalItem.result.score}/10
                                    </div>
                                </div>

                                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg text-sm text-gray-700">
                                    <CheckCircle size={16} className="mt-0.5 flex-shrink-0 text-blue-500" />
                                    {evalItem.result.feedback}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </Layout>
    );
}
