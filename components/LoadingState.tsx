'use client';

import { useEffect, useState } from 'react';
import { Loader2, CheckCircle, Clock } from 'lucide-react';

const WORKFLOW_STEPS = [
  'Breaking down your question...',
  'Searching through documents...',
  'Ranking relevant content...',
  'Summarizing information...',
  'Cross-checking for contradictions...',
  'Generating final answer...'
];

export default function LoadingState() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < WORKFLOW_STEPS.length - 1) {
          return prev + 1;
        }
        return 0; // Reset to create a cycling effect
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
          <h2 className="text-2xl font-bold text-gray-800">Processing Your Question</h2>
        </div>
        <p className="text-gray-600">Our multi-agent system is working on your request...</p>
      </div>

      <div className="space-y-4">
        {WORKFLOW_STEPS.map((step, index) => (
          <div
            key={index}
            className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-500 ${
              index === currentStep
                ? 'bg-blue-50 border-l-4 border-blue-500'
                : index < currentStep
                ? 'bg-green-50 border-l-4 border-green-500'
                : 'bg-gray-50 border-l-4 border-gray-300'
            }`}
          >
            {index < currentStep ? (
              <CheckCircle className="w-5 h-5 text-green-600" />
            ) : index === currentStep ? (
              <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
            ) : (
              <Clock className="w-5 h-5 text-gray-400" />
            )}
            
            <span
              className={`font-medium ${
                index === currentStep
                  ? 'text-blue-800'
                  : index < currentStep
                  ? 'text-green-800'
                  : 'text-gray-600'
              }`}
            >
              {step}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 rounded-full">
          <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
          <span className="text-sm text-blue-800 font-medium">
            Step {currentStep + 1} of {WORKFLOW_STEPS.length}
          </span>
        </div>
      </div>
    </div>
  );
}