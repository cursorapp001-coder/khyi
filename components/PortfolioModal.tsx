import React from 'react';
import { type PortfolioItem } from '../types';
import { IconX } from './icons';

interface PortfolioModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
}

const PortfolioModal: React.FC<PortfolioModalProps> = ({ item, onClose }) => {
  if (!item) return null;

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
              <span className="text-sm font-semibold text-secondary bg-secondary/10 px-3 py-1 rounded-full">{item.category}</span>
              <h2 className="mt-3 text-2xl md:text-3xl font-sans font-bold text-white">{item.title}</h2>
            </div>
            <button 
              onClick={onClose} 
              className="p-2 -mr-2 text-gray-500 hover:text-white rounded-full hover:bg-white/10 transition-colors flex-shrink-0 ml-4"
              aria-label="Close modal"
            >
              <IconX size={24} />
            </button>
          </div>
        </div>
        <div className="p-6 md:p-8 overflow-y-auto">
          <article className="text-gray-300 leading-relaxed space-y-6">
            <div>
              <h3 className="text-lg font-sans font-bold text-primary mb-2">Tantangan</h3>
              <p>{item.challenge}</p>
            </div>
            <div>
              <h3 className="text-lg font-sans font-bold text-primary mb-2">Solusi</h3>
              <p>{item.solution}</p>
            </div>
            <div>
              <h3 className="text-lg font-sans font-bold text-primary mb-2">Hasil</h3>
              <p>{item.result}</p>
            </div>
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

export default PortfolioModal;
