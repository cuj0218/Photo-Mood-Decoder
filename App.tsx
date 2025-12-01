import React, { useState } from 'react';
import { Aperture, Github, Instagram, ArrowRight, Languages, Sparkles } from 'lucide-react';
import { ImageUploader } from './components/ImageUploader';
import { AnalysisDisplay } from './components/AnalysisDisplay';
import { analyzeImageWithGemini } from './services/geminiService';
import { AnalysisResult } from './types';

export default function App() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState<'en' | 'ko'>('en'); // Default to English

  const handleImageSelect = (file: File) => {
    setSelectedImage(file);
    setResult(null); // Clear previous results
    setError(null);
  };

  const handleClear = () => {
    setSelectedImage(null);
    setResult(null);
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!selectedImage) return;

    setLoading(true);
    setError(null);

    try {
      const reader = new FileReader();
      reader.readAsDataURL(selectedImage);
      reader.onload = async () => {
        const base64String = reader.result as string;
        // Extract the base64 part and mime type
        const matches = base64String.match(/^data:(.+);base64,(.+)$/);
        
        if (!matches || matches.length !== 3) {
           throw new Error("Invalid image format");
        }
        
        const mimeType = matches[1];
        const base64Data = matches[2];

        const analysisData = await analyzeImageWithGemini(base64Data, mimeType, language);
        setResult(analysisData);
        setLoading(false);
      };
      reader.onerror = () => {
        throw new Error("Failed to read image file");
      };
    } catch (err) {
      console.error(err);
      setError("Failed to analyze image. Please try again with a different file.");
      setLoading(false);
    }
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'ko' : 'en');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col font-sans selection:bg-indigo-100">
      
      {/* Header */}
      <header className="w-full bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200/60">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => window.location.reload()}>
            <div className="bg-indigo-600 p-1.5 rounded-lg shadow-sm">
                <Aperture className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">MoodLens</span>
          </div>
          <div className="flex items-center gap-4">
            <button 
                onClick={toggleLanguage}
                className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors px-3 py-2 rounded-lg hover:bg-slate-50"
            >
                <Languages className="w-4 h-4" />
                {language === 'en' ? 'English' : '한국어'}
            </button>
            <div className="hidden md:flex items-center gap-6">
                <span className="text-xs font-medium text-slate-400 border border-slate-200 px-2 py-1 rounded-md">v2.1</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow w-full max-w-6xl mx-auto px-6 py-12">
        
        {/* Hero Section (Only show if no result yet) */}
        {!result && (
            <div className="text-center mb-12 max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700">
                {/* Dedication Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold uppercase tracking-wide mb-6">
                    <Sparkles className="w-3 h-3" />
                    Dedicated to LG H&H Digital Content Project
                </div>

                <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight leading-tight">
                    {language === 'en' ? 'Decode the visual language of your photos.' : '촬영과 AI의 만남.'}
                </h1>
                <p className="text-lg md:text-xl text-slate-500 mb-8 leading-relaxed break-keep">
                    {language === 'en' 
                        ? 'Upload a reference image to instantly extract professional color palettes, mood keywords, and shooting strategies using AI.'
                        : '레퍼런스 이미지를 업로드하여 전문적인 컬러 팔레트, 무드 키워드를 AI로 분석해보세요.'}
                </p>
            </div>
        )}

        {/* Upload Area */}
        <ImageUploader 
            onImageSelect={handleImageSelect} 
            selectedImage={selectedImage} 
            onClear={handleClear}
            isAnalyzing={loading}
        />

        {/* Action Button */}
        {selectedImage && !result && !loading && (
            <div className="flex justify-center mb-16 animate-in fade-in slide-in-from-bottom-4">
                <button 
                    onClick={handleAnalyze}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white text-lg font-semibold py-4 px-10 rounded-full shadow-xl shadow-indigo-500/30 transition-all transform hover:-translate-y-1 flex items-center gap-3 group"
                >
                    {language === 'en' ? 'Analyze Mood' : '무드 분석 시작'}
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
            </div>
        )}

        {/* Error Message */}
        {error && (
            <div className="max-w-xl mx-auto mb-10 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-center">
                {error}
            </div>
        )}

        {/* Results */}
        {result && <AnalysisDisplay result={result} />}

      </main>

      {/* Footer */}
      <footer className="w-full bg-white border-t border-slate-100 py-8 mt-auto">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-col md:flex-row gap-2 md:gap-8 items-center text-center md:text-left">
                <p className="text-slate-400 text-sm">
                    &copy; {new Date().getFullYear()} MoodLens AI.
                </p>
                <p className="text-slate-400 text-xs">
                   For LG H&H Digital Contents Project
                </p>
            </div>
            
            <div className="flex items-center gap-6">
                 {/* Requested Credit */}
                <span className="text-slate-300 text-xs font-medium uppercase tracking-widest">
                    made by choi
                </span>
                
                <div className="flex gap-4 border-l border-slate-100 pl-6">
                    <a href="#" className="text-slate-400 hover:text-slate-600 transition-colors">
                        <Github className="w-5 h-5" />
                    </a>
                    <a href="#" className="text-slate-400 hover:text-pink-600 transition-colors">
                        <Instagram className="w-5 h-5" />
                    </a>
                </div>
            </div>
        </div>
      </footer>
    </div>
  );
}