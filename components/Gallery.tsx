import React, { useState } from 'react';
import { type GalleryImage } from '../types';

interface GalleryProps {
  galleryImages: GalleryImage[];
  onImageClick: (image: GalleryImage) => void;
}

const categories = ['Semua', 'Kegiatan Kantor', 'Seminar', 'Acara Sosial'];

const Gallery: React.FC<GalleryProps> = ({ galleryImages, onImageClick }) => {
  const [activeCategory, setActiveCategory] = useState('Semua');

  const filteredImages = activeCategory === 'Semua' 
    ? galleryImages 
    : galleryImages.filter(image => image.category === activeCategory);

  return (
    <section id="galeri" className="py-20 bg-background-card">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-sans font-bold text-white">Galeri Kegiatan</h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">Melihat lebih dekat budaya dan aktivitas di KHYI Law Firm.</p>
        </div>
        
        <div className="flex justify-center flex-wrap gap-2 md:gap-4 mb-10">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 text-sm md:text-base font-semibold rounded-full transition-colors duration-300 ${
                activeCategory === category 
                  ? 'bg-primary text-white' 
                  : 'bg-background-body text-gray-300 hover:bg-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredImages.map((image) => (
            <div 
              key={image.id} 
              className="group aspect-square overflow-hidden rounded-2xl cursor-pointer relative"
              onClick={() => onImageClick(image)}
            >
              <img 
                src={image.imageUrl} 
                alt={image.caption}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <p className="text-white text-sm opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">{image.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;