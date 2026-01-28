'use client';

import { useState } from 'react';
import SearchBox from '@/components/SearchBox';
import AnswerDisplay from '@/components/AnswerDisplay';
import TracePanel from '@/components/TracePanel';
import LoadingState from '@/components/LoadingState';
import Logo from '@/components/Logo';
import { apiService, AskQuestionResponse } from '@/lib/api';
import Link from 'next/link';

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AskQuestionResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (question: string) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await apiService.askQuestion(question);
      setResult(response);
    } catch (err: any) {
      setError(err.message || 'An error occurred while processing your question');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <Logo />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Multi-Agent Research Assistant
                </h1>
                <p className="mt-1 text-gray-600">
                  Ask questions and get comprehensive answers from multiple sources
                </p>
              </div>
            </div>
            <Link
              href="/upload"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Upload Document
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Search Box */}
          <SearchBox onSearch={handleSearch} loading={loading} />

          {/* Loading State */}
          {loading && <LoadingState />}

          {/* Error State */}
          {error && (
            <div className="w-full max-w-4xl mx-auto bg-red-50 border-l-4 border-red-400 p-4 rounded">
              <p className="text-red-800">
                <strong>Error:</strong> {error}
              </p>
            </div>
          )}

          {/* Results */}
          {result && !loading && (
            <>
              <AnswerDisplay
                answer={result.answer}
                contradictions={result.trace.contradictions}
                documentsUsed={result.trace.documentsUsed}
              />
              <TracePanel trace={result.trace} />
            </>
          )}

          {/* Empty State */}
          {!loading && !result && !error && (
            <div className="w-full max-w-4xl mx-auto text-center py-12">
              <p className="text-gray-500 text-lg">
                Enter a question above to get started
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}