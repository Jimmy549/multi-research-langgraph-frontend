'use client';

import { Brain, Network } from 'lucide-react';

export default function Logo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <Brain className={`${className} text-blue-600`} />
        <Network className="w-4 h-4 text-blue-400 absolute -bottom-1 -right-1" />
      </div>
      <span className="text-xl font-bold text-gray-900">Research AI</span>
    </div>
  );
}