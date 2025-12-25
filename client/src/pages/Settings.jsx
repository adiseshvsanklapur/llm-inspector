import { useState } from 'react';
import Layout from '../components/Layout';

export default function Settings() {
    const [defaultModel, setDefaultModel] = useState(localStorage.getItem('defaultModel') || 'llama3.2');

    const handleModelChange = (e) => {
        const model = e.target.value;
        setDefaultModel(model);
        localStorage.setItem('defaultModel', model);
    };

    return (
        <Layout>
            <div className="max-w-2xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-8">Settings</h1>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b border-gray-100">
                        <h2 className="text-lg font-bold text-gray-900 mb-1">General Preferences</h2>
                        <p className="text-gray-500 text-sm">Manage your application settings.</p>
                    </div>

                    <div className="p-6 space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Default Model</label>
                            <select
                                value={defaultModel}
                                onChange={handleModelChange}
                                className="w-full p-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white text-gray-900"
                            >
                                <option value="llama3.2">Llama 3.2 (Local)</option>
                                <option value="mistral">Mistral (Local)</option>
                                <option value="gemma">Gemma (Local)</option>
                            </select>
                            <p className="text-xs text-gray-400 mt-1">This model will be selected by default in the Inspector.</p>
                        </div>

                        <div className="pt-4 border-t border-gray-100">
                            <h3 className="font-medium text-red-600 mb-2">Danger Zone</h3>
                            <button
                                onClick={async () => {
                                    if (confirm('Are you sure you want to clear all history? This cannot be undone.')) {
                                        await fetch('http://localhost:8000/api/v1/evaluations', { method: 'DELETE' });
                                        alert('History cleared!');
                                    }
                                }}
                                className="px-4 py-2 border border-red-200 text-red-600 rounded-lg hover:bg-red-50 transition text-sm font-medium"
                            >
                                Clear All History
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
