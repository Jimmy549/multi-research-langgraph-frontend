'use client';

import ReactMarkdown from 'react-markdown';
import { Copy, Check, AlertTriangle, BookOpen } from 'lucide-react';
import { useState } from 'react';

interface AnswerDisplayProps {
  answer: string;
  contradictions: any[];
  documentsUsed: any[];
}

export default function AnswerDisplay({ answer, contradictions, documentsUsed }: AnswerDisplayProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(answer);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Answer</h2>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-green-600" />
              <span className="text-sm">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span className="text-sm">Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Answer Content */}
      <div className="prose max-w-none mb-6">
        <ReactMarkdown>{answer}</ReactMarkdown>
      </div>

      {/* Contradictions */}
      {contradictions && contradictions.length > 0 && (
        <div className="mb-6 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-yellow-600" />
            <h3 className="font-semibold text-yellow-800">Contradictions Found ({contradictions.length})</h3>
          </div>
          <div className="space-y-3">
            {contradictions.map((contradiction, index) => (
              <div key={index} className="bg-white p-3 rounded border border-yellow-200">
                <div className="flex justify-between items-start mb-2">
                  <p className="font-medium text-gray-700">Topic: {contradiction.topic}</p>
                  {contradiction.confidence && (
                    <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                      Confidence: {(contradiction.confidence * 100).toFixed(0)}%
                    </span>
                  )}
                </div>
                <div className="space-y-2 text-sm">
                  <div className="p-2 bg-red-50 rounded border-l-2 border-red-300">
                    <span className="font-medium text-red-700">{contradiction.source1}:</span>
                    <p className="text-gray-700 mt-1">"{contradiction.statement1}"</p>
                  </div>
                  <div className="p-2 bg-red-50 rounded border-l-2 border-red-300">
                    <span className="font-medium text-red-700">{contradiction.source2}:</span>
                    <p className="text-gray-700 mt-1">"{contradiction.statement2}"</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 text-xs text-yellow-700 bg-yellow-100 p-2 rounded">
            <strong>Note:</strong> These contradictions were detected using algorithmic analysis. Consider the context and sources when interpreting the information.
          </div>
        </div>
      )}

      {/* Sources */}
      {documentsUsed && documentsUsed.length > 0 && (
        <div className="p-4 bg-blue-50 border-l-4 border-blue-400 rounded">
          <div className="flex items-center gap-2 mb-2">
            <BookOpen className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-blue-800">
              Sources Used ({documentsUsed.length})
            </h3>
          </div>
          <ul className="space-y-1">
            {documentsUsed.map((doc, index) => (
              <li key={index} className="text-sm text-gray-700">
                {index + 1}. {doc.title}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}