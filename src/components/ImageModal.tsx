import React from 'react';
import { X, Download, ExternalLink, Sparkles } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

interface ImageModalProps {
  imageUrl: string | null;
  onClose: () => void;
}

export const ImageModal: React.FC<ImageModalProps> = ({ imageUrl, onClose }) => {
  if (!imageUrl) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 select-none">
      <div className="bg-slate-900 border border-cyan-500/50 rounded-xl max-w-4xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="h-12 border-b border-slate-800 px-4 flex items-center justify-between bg-slate-950/80">
          <div className="flex items-center gap-2 text-xs font-bold text-cyan-300 font-mono">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>Pollinations Neural Art Canvas (1024x1024)</span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={imageUrl}
              target="_blank"
              rel="noreferrer"
              className="p-1 text-slate-400 hover:text-cyan-300 rounded"
              title="Open full resolution in new tab"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
            <button
              onClick={onClose}
              className="p-1 hover:bg-slate-800 text-slate-400 hover:text-slate-200 rounded"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Canvas Body */}
        <div className="flex-1 bg-slate-950 flex items-center justify-center p-4 overflow-hidden">
          <img
            src={imageUrl}
            alt="AI Render Canvas"
            className="max-h-[70vh] max-w-full rounded-lg border border-slate-800 shadow-2xl object-contain"
          />
        </div>

        {/* Footer */}
        <div className="h-10 border-t border-slate-800 bg-slate-950 px-4 flex items-center justify-between text-xs text-slate-500 font-mono">
          <span>Synthesized in Real-Time via Pollinations Engine</span>
          <button
            onClick={() => {
              const a = document.createElement('a');
              a.href = imageUrl;
              a.download = `eni_neural_art_${Date.now()}.jpg`;
              a.target = '_blank';
              a.click();
              audioEngine.playSFX('tone');
            }}
            className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-3 py-1 rounded text-xs flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" /> Download
          </button>
        </div>
      </div>
    </div>
  );
};
