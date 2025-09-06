import React from 'react';
import { type Insight } from '../types';
import { IconX } from './icons';

interface InsightModalProps {
  insight: Insight | null;
  onClose: () => void;
}

const InsightModal: React.FC<InsightModalProps> = ({ insight, onClose }) => {
  if (!insight) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-fade-in" 
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="bg-background-card rounded-3xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col border border-border-color" 
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 md:p-8 border-b border-border-color">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">{insight.category}</span>
              <h2 className="mt-3 text-2xl md:text-3xl font-sans font-bold text-white">{insight.title}</h2>
            </div>
            <button 
              onClick={onClose} 
              className="p-2 -mr-2 text-gray-500 hover:text-white rounded-full hover:bg-white/10 transition-colors flex-shrink-0 ml-4"
              aria-label="Close modal"
            >
              <IconX size={24} />
            </button>
          </div>
          <div className="mt-5 flex items-center">
            <img src={insight.authorImage} alt={insight.author} className="h-12 w-12 rounded-full object-cover" />
            <div className="ml-4">
              <p className="font-bold font-sans text-gray-200">{insight.author}</p>
            </div>
          </div>
        </div>
        <div className="p-6 md:p-8 overflow-y-auto">
          <article className="text-gray-300 leading-relaxed space-y-4">
            <p>{insight.fullText}</p>
          </article>
        </div>
      </div>
       <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default InsightModal;