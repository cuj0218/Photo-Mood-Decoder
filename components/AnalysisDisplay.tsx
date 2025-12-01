import React, { useState } from 'react';
import { AnalysisResult } from '../types';
import { ColorSwatch } from './ColorSwatch';
import { Search, Aperture, Lightbulb, Type, ExternalLink, Wand2, Copy, Check, ArrowUpRight } from 'lucide-react';

interface AnalysisDisplayProps {
  result: AnalysisResult;
}

export const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ result }) => {
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  // Defensive defaults to prevent crashes if API returns partial data
  const mainColors = result.mainColors || [];
  const colorNames = result.colorNames || [];
  const bgColors = result.suggestions?.backgroundColor || [];
  const accentColors = result.suggestions?.accentColors || [];
  const fonts = result.suggestions?.fontPairings || [];
  const keywords = result.pinterestKeywords || [];
  const tips = result.shootingTips || [];
  const mood = result.mood || "Analysis Complete";
  const moodDesc = result.moodDescription || "";
  const lighting = result.lightingAdvice || "No specific lighting advice available.";
  const prompt = result.generativePrompt || "";

  const handlePinterestSearch = () => {
    if (keywords.length === 0) return;
    const query = keywords.slice(0, 5).join(' ');
    window.open(`https://www.pinterest.com/search/pins/?q=${encodeURIComponent(query)}`, '_blank');
  };

  const handleCopyPrompt = () => {
    if (!prompt) return;
    navigator.clipboard.writeText(prompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  const handleOpenGemini = () => {
    window.open('https://gemini.google.com/app', '_blank');
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
      
      {/* Mood Header */}
      <div className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/50 border border-slate-100">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
            <div>
                <h2 className="text-sm font-bold text-indigo-600 tracking-widest uppercase mb-1">Detected Mood</h2>
                <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight break-keep">{mood}</h1>
            </div>
            <div className="px-4 py-2 bg-indigo-50 rounded-full border border-indigo-100 whitespace-nowrap">
                <p className="text-indigo-700 font-medium text-sm">AI Analysis Complete</p>
            </div>
        </div>
        <p className="text-lg text-slate-600 leading-relaxed max-w-3xl border-l-4 border-indigo-500 pl-4 italic break-keep">
          "{moodDesc}"
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Colors */}
        <div className="lg:col-span-2 space-y-8">
            {/* Primary Palette */}
            <div className="bg-white rounded-3xl p-8 shadow-lg shadow-slate-200/40 border border-slate-100">
                <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                    Extracted Palette
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {mainColors.map((color, idx) => (
                    <ColorSwatch key={idx} color={color} name={colorNames[idx]} />
                ))}
                </div>
            </div>

            {/* Suggestions */}
            <div className="bg-white rounded-3xl p-8 shadow-lg shadow-slate-200/40 border border-slate-100">
                <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    Design Recommendations
                </h3>
                <div className="grid md:grid-cols-2 gap-8">
                    <div>
                        <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Backgrounds</h4>
                        <div className="grid grid-cols-3 gap-3">
                            {bgColors.map((color, idx) => (
                                <ColorSwatch key={idx} color={color} size="sm" />
                            ))}
                        </div>
                    </div>
                    <div>
                        <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Accents</h4>
                        <div className="grid grid-cols-3 gap-3">
                            {accentColors.map((color, idx) => (
                                <ColorSwatch key={idx} color={color} size="sm" />
                            ))}
                        </div>
                    </div>
                </div>
                
                <div className="mt-8 pt-6 border-t border-slate-100">
                     <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                        <Type className="w-4 h-4" /> Typography Pairs
                     </h4>
                     <div className="flex flex-wrap gap-2">
                        {fonts.map((font, idx) => (
                            <span key={idx} className="px-3 py-1.5 bg-slate-100 text-slate-700 text-sm font-medium rounded-md break-keep">
                                {font}
                            </span>
                        ))}
                     </div>
                </div>
            </div>

            {/* Generative AI Prompt (New Feature) */}
            <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-3xl p-8 shadow-xl text-white relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Wand2 className="w-32 h-32" />
                 </div>
                 
                 <div className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                         <div>
                            <h3 className="text-xl font-bold flex items-center gap-2 text-indigo-200">
                                <Wand2 className="w-5 h-5" />
                                Generative AI Prompt
                            </h3>
                             <p className="text-indigo-200/70 text-sm mt-1">
                                Optimized for Gemini Nano/Flash Image
                             </p>
                         </div>
                         <button 
                            onClick={handleOpenGemini}
                            className="hidden md:flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs font-medium px-3 py-2 rounded-lg transition-colors border border-white/10"
                         >
                            Try in Gemini <ArrowUpRight className="w-3 h-3" />
                         </button>
                     </div>
                     
                     <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 border border-white/10 relative mt-4">
                        <p className="font-mono text-sm leading-relaxed text-indigo-50 pr-8">
                            {prompt || "No prompt generated."}
                        </p>
                        <div className="absolute top-3 right-3 flex flex-col gap-2">
                            <button 
                                onClick={handleCopyPrompt}
                                className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                                title="Copy Prompt"
                            >
                                {copiedPrompt ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-white" />}
                            </button>
                             {/* Mobile only Gemini link */}
                            <button 
                                onClick={handleOpenGemini}
                                className="md:hidden p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-white"
                                title="Open Gemini"
                            >
                                <ArrowUpRight className="w-4 h-4" />
                            </button>
                        </div>
                     </div>
                 </div>
            </div>
        </div>

        {/* Right Column: Strategy & Tips */}
        <div className="space-y-8">
            {/* Keywords */}
            <div className="bg-slate-900 text-white rounded-3xl p-8 shadow-xl">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                        <Search className="w-5 h-5 text-indigo-400" />
                        Keywords
                    </h3>
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                    {keywords.map((keyword, idx) => (
                        <span key={idx} className="px-3 py-1 bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-full">
                            #{keyword.replace(/\s+/g, '')}
                        </span>
                    ))}
                </div>
                <button
                  onClick={handlePinterestSearch}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2 group"
                >
                    Find References on Pinterest
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
            </div>

            {/* Shooting Tips */}
            <div className="bg-white rounded-3xl p-8 shadow-lg shadow-slate-200/40 border border-slate-100">
                <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <Aperture className="w-5 h-5 text-indigo-600" />
                    Shooting Guide
                </h3>
                <ul className="space-y-4">
                    {tips.map((tip, idx) => (
                        <li key={idx} className="flex gap-3 text-slate-600 text-sm leading-relaxed">
                            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 font-bold text-xs flex items-center justify-center mt-0.5">
                                {idx + 1}
                            </span>
                            <span className="break-keep">{tip}</span>
                        </li>
                    ))}
                </ul>
                
                <div className="mt-6 pt-6 border-t border-slate-100">
                    <h4 className="font-semibold text-slate-800 mb-2 flex items-center gap-2 text-sm">
                        <Lightbulb className="w-4 h-4 text-amber-500" />
                        Lighting Note
                    </h4>
                    <p className="text-sm text-slate-600 bg-amber-50 p-3 rounded-lg border border-amber-100 break-keep">
                        {lighting}
                    </p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};