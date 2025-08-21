import React from 'react';
import { Brain, Sparkles } from 'lucide-react';

export const LoadingState: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12 space-y-6">
      <div className="relative">
        <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center animate-pulse">
          <Brain className="text-white" size={32} />
        </div>
        <div className="absolute -top-2 -right-2">
          <Sparkles className="text-yellow-500 animate-bounce" size={20} />
        </div>
      </div>
      
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          Analyzing Image...
        </h3>
        <p className="text-gray-600 max-w-md">
          Our AI is examining your image and generating relevant questions and answers. This may take a moment.
        </p>
      </div>
      
      <div className="flex space-x-1">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"
            style={{ animationDelay: `${i * 0.1}s` }}
          />
        ))}
      </div>
    </div>
  );
};