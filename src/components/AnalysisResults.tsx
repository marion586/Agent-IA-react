import React from 'react';
import { MessageSquare, Lightbulb, Sparkles } from 'lucide-react';
import { AnalysisResult } from '../types';

interface AnalysisResultsProps {
  results: AnalysisResult;
}

export const AnalysisResults: React.FC<AnalysisResultsProps> = ({ results }) => {
  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-100">
        <div className="flex items-center space-x-2 mb-3">
          <Sparkles className="text-purple-600" size={20} />
          <h3 className="text-lg font-semibold text-gray-800">Image Summary</h3>
        </div>
        <p className="text-gray-700 leading-relaxed">{results.summary}</p>
      </div>

      {/* Questions and Answers */}
      <div>
        <div className="flex items-center space-x-2 mb-4">
          <MessageSquare className="text-blue-600" size={20} />
          <h3 className="text-lg font-semibold text-gray-800">
            Questions & Answers ({results.questions.length})
          </h3>
        </div>
        
        <div className="space-y-4">
          {results.questions.map((qa, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-semibold text-sm">{index + 1}</span>
                </div>
                <div className="flex-1 space-y-3">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <MessageSquare size={16} className="text-blue-500" />
                      <span className="text-sm font-medium text-blue-600">Question</span>
                    </div>
                    <p className="text-gray-800 font-medium">{qa.question}</p>
                  </div>
                  
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <Lightbulb size={16} className="text-green-500" />
                      <span className="text-sm font-medium text-green-600">Answer</span>
                    </div>
                    <p className="text-gray-700 leading-relaxed">{qa.answer}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};