import { Link } from 'react-router-dom';
import { ArrowRight, Scale, Code, Building2, ShieldCheck } from 'lucide-react';
import Layout from '../components/Layout';

export default function Dashboard() {
    return (
        <Layout>
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-10 text-white mb-10 shadow-lg">
                <div className="max-w-3xl">
                    <h1 className="text-4xl font-bold mb-4">Quality Control for Your AI</h1>
                    <p className="text-lg text-blue-100 mb-8 leading-relaxed">
                        LLM Inspector doesn't just ask the model for answers—it checks how good they really are.
                        Input a prompt, and get structured scoring, error categorization, and actionable feedback.
                    </p>
                    <Link
                        to="/inspector"
                        className="inline-flex items-center gap-2 bg-white text-blue-700 px-6 py-3 rounded-lg font-bold hover:bg-blue-50 transition shadow-md"
                    >
                        Start Inspecting <ArrowRight size={20} />
                    </Link>
                </div>
            </div>

            {/* Use Cases */}
            <div className="mb-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Real-World Use Cases</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
                        <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center mb-4">
                            <Scale size={24} />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Legal Tech</h3>
                        <p className="text-gray-600">
                            Evaluate which model writes the clearest, most accurate legal summaries. Ensure contracts are summarized without hallucinations.
                        </p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
                        <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mb-4">
                            <Code size={24} />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Code Generation</h3>
                        <p className="text-gray-600">
                            Compare Python vs. JavaScript generation. Check for syntax errors and adherence to best practices automatically.
                        </p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
                        <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center mb-4">
                            <Building2 size={24} />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Enterprise AI Teams</h3>
                        <p className="text-gray-600">
                            Deploy trustworthy, explainable models. Validate outputs against strict corporate guidelines and compliance standards.
                        </p>
                    </div>
                </div>
            </div>

            {/* How it Works / Features */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">
                <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">How It Works</h2>
                    <div className="space-y-6">
                        <div className="flex gap-4">
                            <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">1</div>
                            <div>
                                <h4 className="font-bold text-gray-900">Input Prompt</h4>
                                <p className="text-gray-600 text-sm">Enter your prompt and select a model (Llama, Mistral, etc.).</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">2</div>
                            <div>
                                <h4 className="font-bold text-gray-900">Generate & Measure</h4>
                                <p className="text-gray-600 text-sm">The system runs the model, measuring real latency and capturing the output.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">3</div>
                            <div>
                                <h4 className="font-bold text-gray-900">AI Evaluation</h4>
                                <p className="text-gray-600 text-sm">A "Judge" model critiques the response for accuracy, clarity, and relevance, providing a score.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-gray-900 rounded-xl p-8 text-white flex flex-col justify-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <ShieldCheck size={200} />
                    </div>
                    <h3 className="text-2xl font-bold mb-4 relative z-10">Why LLM Inspector?</h3>
                    <ul className="space-y-4 relative z-10">
                        <li className="flex items-center gap-3">
                            <ShieldCheck className="text-green-400" size={20} />
                            <span>Trustworthy, explainable models</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <ShieldCheck className="text-green-400" size={20} />
                            <span>Structured scoring & error taxonomy</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <ShieldCheck className="text-green-400" size={20} />
                            <span>Cost-effective model selection</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <ShieldCheck className="text-green-400" size={20} />
                            <span>Debug hallucinations effectively</span>
                        </li>
                    </ul>
                </div>
            </div>
        </Layout>
    );
}
