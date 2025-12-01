import React, { useCallback, useState } from 'react';
import { Upload, ImageIcon, X, Loader2, Sparkles } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelect: (file: File) => void;
  selectedImage: File | null;
  onClear: () => void;
  isAnalyzing: boolean;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelect, selectedImage, onClear, isAnalyzing }) => {
  const [dragActive, setDragActive] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  React.useEffect(() => {
    if (selectedImage) {
      const objectUrl = URL.createObjectURL(selectedImage);
      setPreview(objectUrl);
      return () => URL.revokeObjectURL(objectUrl);
    } else {
      setPreview(null);
    }
  }, [selectedImage]);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onImageSelect(e.dataTransfer.files[0]);
    }
  }, [onImageSelect]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      onImageSelect(e.target.files[0]);
    }
  };

  if (selectedImage && preview) {
    return (
      <div className="relative group w-full max-w-2xl mx-auto mb-10">
        <div className="relative overflow-hidden rounded-3xl shadow-2xl ring-1 ring-black/5 bg-slate-900 transition-all duration-500">
          <img 
            src={preview} 
            alt="Uploaded analysis target" 
            className={`w-full max-h-[500px] object-contain mx-auto transition-opacity duration-500 ${isAnalyzing ? 'opacity-50 blur-sm' : 'opacity-100'}`} 
          />
          
          {isAnalyzing && (
            <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
              <div className="relative">
                <div className="w-20 h-20 border-4 border-indigo-200/30 border-t-indigo-500 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <Sparkles className="w-8 h-8 text-indigo-400 animate-pulse" />
                </div>
              </div>
              <p className="mt-4 text-white font-medium animate-pulse tracking-wide">Analyzing Visuals...</p>
            </div>
          )}

          {!isAnalyzing && (
            <button 
              onClick={onClear}
              className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full backdrop-blur-md transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto mb-10">
      <label 
        className={`
          relative flex flex-col items-center justify-center w-full h-80 
          rounded-3xl border-3 border-dashed transition-all duration-300 cursor-pointer overflow-hidden
          ${dragActive ? 'border-indigo-500 bg-indigo-50/50 scale-[1.02]' : 'border-slate-200 bg-white hover:bg-slate-50 hover:border-indigo-300'}
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center z-10 p-6">
          <div className={`p-4 rounded-full mb-4 transition-colors duration-300 ${dragActive ? 'bg-indigo-100' : 'bg-slate-100'}`}>
            <Upload className={`w-10 h-10 ${dragActive ? 'text-indigo-600' : 'text-slate-400'}`} />
          </div>
          <p className="mb-2 text-xl font-semibold text-slate-700">
            Click or drag image to analyze
          </p>
          <p className="text-sm text-slate-400 max-w-xs mx-auto">
            Supports high-res PNG, JPG, WEBP. <br/> Optimized for professional content workflows.
          </p>
        </div>
        
        {/* Decorative background elements */}
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl pointer-events-none"></div>

        <input 
          type="file" 
          className="hidden" 
          accept="image/*" 
          onChange={handleChange} 
        />
      </label>
    </div>
  );
};
