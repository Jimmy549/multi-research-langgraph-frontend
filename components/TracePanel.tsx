'use client';

import { useState } from 'react';
import { ChevronDown, ChevronRight, Clock, CheckCircle } from 'lucide-react';

interface TracePanelProps {
  trace: {
    steps: any[];
    contradictions: any[];
    documentsUsed: any[];
    totalDuration: number;
  };
}

export default function TracePanel({ trace }: TracePanelProps) {
  const [expandedSteps, setExpandedSteps] = useState<Set<number>>(new Set());

  const toggleStep = (index: number) => {
    const newExpanded = new Set(expandedSteps);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedSteps(newExpanded);
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6 mt-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Workflow Trace</h2>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Clock className="w-4 h-4" />
          <span>Total: {trace.totalDuration}ms</span>
        </div>
      </div>

      {/* Workflow Summary */}
      <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
        <h3 className="font-semibold text-gray-800 mb-2">Workflow Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{trace.steps.length}</div>
            <div className="text-gray-600">Processing Steps</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{trace.documentsUsed.length}</div>
            <div className="text-gray-600">Documents Analyzed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-600">{trace.contradictions.length}</div>
            <div className="text-gray-600">Contradictions Found</div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {trace.steps.map((step, index) => (
          <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
            {/* Step Header */}
            <button
              onClick={() => toggleStep(index)}
              className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="font-semibold text-gray-800">{step.node}</span>
                {step.duration && (
                  <span className="text-xs text-gray-500">({step.duration}ms)</span>
                )}
              </div>
              {expandedSteps.has(index) ? (
                <ChevronDown className="w-5 h-5 text-gray-600" />
              ) : (
                <ChevronRight className="w-5 h-5 text-gray-600" />
              )}
            </button>

            {/* Step Details */}
            {expandedSteps.has(index) && (
              <div className="p-4 bg-white space-y-3">
                {/* Input */}
                {step.input && (
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-1">Input:</p>
                    <pre className="text-sm bg-gray-50 p-2 rounded overflow-x-auto">
                      {typeof step.input === 'string'
                        ? step.input
                        : JSON.stringify(step.input, null, 2)}
                    </pre>
                  </div>
                )}

                {/* Output */}
                {step.output && (
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-1">Output:</p>
                    {step.node === 'Question Splitter' && step.output.subQuestions ? (
                      <div className="space-y-2">
                        <p className="text-sm text-gray-600 mb-2">
                          Your question was broken down into {step.output.subQuestions.length} focused sub-questions:
                        </p>
                        <div className="grid gap-2">
                          {step.output.subQuestions.map((subQ: string, idx: number) => (
                            <div key={idx} className="flex items-start gap-2 p-2 bg-blue-50 rounded border-l-4 border-blue-400">
                              <span className="text-xs bg-blue-200 text-blue-800 px-2 py-1 rounded-full font-medium min-w-[24px] text-center">
                                {idx + 1}
                              </span>
                              <span className="text-sm text-gray-700">{subQ}</span>
                            </div>
                          ))}
                        </div>
                        <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded mt-2">
                          <strong>Strategy:</strong> Each sub-question targets specific aspects to ensure comprehensive coverage.
                        </div>
                      </div>
                    ) : (
                      <pre className="text-sm bg-gray-50 p-2 rounded overflow-x-auto max-h-48">
                        {typeof step.output === 'string'
                          ? step.output
                          : JSON.stringify(step.output, null, 2)}
                      </pre>
                    )}
                  </div>
                )}

                {/* Documents Found */}
                {step.documentsFound && step.documentsFound.length > 0 && (
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">
                      Documents Found: {step.documentsFound.length}
                    </p>
                    <div className="space-y-1">
                      {step.documentsFound.slice(0, 5).map((docTitle: string, idx: number) => (
                        <div key={idx} className="flex items-center gap-2 text-sm">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-gray-700">{docTitle}</span>
                        </div>
                      ))}
                      {step.documentsFound.length > 5 && (
                        <div className="text-xs text-gray-500 italic">
                          ... and {step.documentsFound.length - 5} more documents
                        </div>
                      )}
                    </div>
                    <div className="text-xs text-gray-500 bg-green-50 p-2 rounded mt-2">
                      <strong>Search Strategy:</strong> Multi-field matching on content, title, keywords, and topic using extracted search terms.
                    </div>
                  </div>
                )}

                {/* Scores */}
                {step.scores && step.scores.length > 0 && (
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">Document Ranking Results:</p>
                    <div className="space-y-2">
                      {step.scores.slice(0, 5).map((score: any, i: number) => (
                        <div key={i} className="bg-gray-50 p-3 rounded border">
                          <div className="flex justify-between items-start mb-2">
                            <span className="font-medium text-sm text-gray-800">
                              #{i + 1}: {score.title}
                            </span>
                            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                              Score: {score.score.toFixed(3)}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                            <div className="flex justify-between">
                              <span>TF-IDF:</span>
                              <span className="font-mono">{score.tfidfScore.toFixed(3)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Cosine Similarity:</span>
                              <span className="font-mono">{score.cosineSimilarity.toFixed(3)}</span>
                            </div>
                          </div>
                          <div className="mt-2">
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${Math.min(score.score * 100, 100)}%` }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-2 text-xs text-gray-500 bg-blue-50 p-2 rounded">
                      <strong>Ranking Formula:</strong> Combined Score = (TF-IDF × 0.7) + (Cosine Similarity × 0.3)
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}