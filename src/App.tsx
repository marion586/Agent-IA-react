import React, { useState } from 'react';
import { ImageUpload } from './components/ImageUpload';
import { AnalysisResults } from './components/AnalysisResults';
import { LoadingState } from './components/LoadingState';
import { analyzeImage } from './services/openai';
import { AnalysisResult } from './types';
import { Brain, AlertCircle, RefreshCw } from 'lucide-react';

function App() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = async (file: File, dataUrl: string) => {
    setSelectedImage(dataUrl);
    setResults(null);
    setError(null);
    setIsAnalyzing(true);

    try {
      const analysisResults = await analyzeImage(dataUrl);
      setResults(analysisResults);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleClear = () => {
    setSelectedImage(null);
    setResults(null);
    setError(null);
  };

  const handleRetry = () => {
    if (selectedImage) {
      setError(null);
      setIsAnalyzing(true);
      analyzeImage(selectedImage)
        .then(setResults)
        .catch(err => setError(err instanceof Error ? err.message : 'An error occurred'))
        .finally(() => setIsAnalyzing(false));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl">
              <Brain className="text-white" size={32} />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AI Image Analyzer
            </h1>
          </div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Upload any image and let AI extract questions from the content and provide intelligent answers
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl p-8 mb-8">
            <ImageUpload
              onImageSelect={handleImageSelect}
              selectedImage={selectedImage}
              onClear={handleClear}
              isAnalyzing={isAnalyzing}
            />

            {/* Analyze Button */}
            {selectedImage && !isAnalyzing && !results && !error && (
              <div className="mt-6 text-center">
                <button
                  onClick={() => selectedImage && analyzeImage(selectedImage).then(setResults)}
                  className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  <Brain className="inline-block mr-2" size={20} />
                  Analyze Image
                </button>
              </div>
            )}
          </div>

          {/* Loading State */}
          {isAnalyzing && (
            <div className="bg-white rounded-3xl shadow-xl p-8">
              <LoadingState />
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="bg-white rounded-3xl shadow-xl p-8">
              <div className="text-center">
                <div className="flex items-center justify-center space-x-2 mb-4">
                  <AlertCircle className="text-red-500" size={24} />
                  <h3 className="text-lg font-semibold text-red-700">Analysis Failed</h3>
                </div>
                <p className="text-red-600 mb-6">{error}</p>
                <button
                  onClick={handleRetry}
                  className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors duration-300 inline-flex items-center space-x-2"
                >
                  <RefreshCw size={16} />
                  <span>Try Again</span>
                </button>
              </div>
            </div>
          )}

          {/* Results */}
          {results && !isAnalyzing && (
            <div className="bg-white rounded-3xl shadow-xl p-8">
              <AnalysisResults results={results} />
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-500">
          <p>Powered by OpenAI GPT-4 Vision • Upload images to get started</p>
        </div>
      </div>
    </div>
  );
}

export default App;