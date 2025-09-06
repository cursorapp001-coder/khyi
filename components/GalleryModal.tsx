import React from 'react';
import { type GalleryImage } from '../types';
import { IconX } from './icons';

interface GalleryModalProps {
  image: GalleryImage | null;
  onClose: () => void;
}

const GalleryModal: React.FC<GalleryModalProps> = ({ image, onClose }) => {
  if (!image) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-fade-in" 
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose} 
          className="absolute -top-12 right-0 p-2 text-gray-400 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <IconX size={32} />
        </button>

        <img 
            src={image.imageUrl} 
            alt={image.caption}
            className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
        />
        <p className="mt-4 text-white text-center">{image.caption}</p>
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

export default GalleryModal;