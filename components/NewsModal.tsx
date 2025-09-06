import React from 'react';
import { type NewsArticle } from '../types';
import { IconX } from './icons';

interface NewsModalProps {
  article: NewsArticle | null;
  onClose: () => void;
}

const NewsModal: React.FC<NewsModalProps> = ({ article, onClose }) => {
  if (!article) return null;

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
        <div className="p-6 md:p-8 border-b border-border-color relative">
           <div className="flex justify-between items-start">
              <div>
                  <p className="text-sm text-gray-400 mb-2">{article.date}</p>
                  <h2 className="text-2xl md:text-3xl font-sans font-bold text-white">{article.title}</h2>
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
        <div className="overflow-y-auto">
            <div className="aspect-video">
                <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover"/>
            </div>
            <div className="p-6 md:p-8">
                <article className="text-gray-300 leading-relaxed space-y-4 whitespace-pre-wrap">
                    <p>{article.fullContent}</p>
                </article>
            </div>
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

export default NewsModal;