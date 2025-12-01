import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { ColorSwatchProps } from '../types';

export const ColorSwatch: React.FC<ColorSwatchProps> = ({ color, name, size = 'md', className = '' }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(color);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sizeClasses = {
    sm: 'h-12 w-full',
    md: 'h-24 w-full',
    lg: 'h-32 w-full',
  };

  return (
    <div className={`group relative flex flex-col ${className}`}>
      <div
        onClick={handleCopy}
        className={`${sizeClasses[size]} rounded-xl shadow-sm border border-gray-100 cursor-pointer transition-all duration-300 transform hover:scale-[1.02] hover:shadow-md relative overflow-hidden`}
        style={{ backgroundColor: color }}
      >
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
          <div className="bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg">
            {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4 text-gray-700" />}
          </div>
        </div>
      </div>
      
      <div className="mt-2 flex flex-col">
        {name && <span className="text-xs font-semibold text-gray-800 truncate">{name}</span>}
        <span className="text-[10px] text-gray-500 font-mono tracking-wider uppercase">{color}</span>
      </div>
    </div>
  );
};
