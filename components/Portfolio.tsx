import React from 'react';
import { type PortfolioItem } from '../types';
import { IconArrowRight } from './icons';

interface PortfolioProps {
  portfolioItems: PortfolioItem[];
  onPortfolioItemClick: (item: PortfolioItem) => void;
}

const Portfolio: React.FC<PortfolioProps> = ({ portfolioItems, onPortfolioItemClick }) => {
  return (
    <section id="portofolio" className="py-20 bg-background-card">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-sans font-bold text-white">Portofolio & Studi Kasus</h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">Rekam jejak keberhasilan kami dalam menangani berbagai tantangan hukum.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item) => (
            <div 
              key={item.id} 
              onClick={() => onPortfolioItemClick(item)}
              className="bg-background-body p-8 rounded-3xl transition-all duration-300 border border-border-color hover:border-secondary/50 hover:shadow-2xl hover:shadow-secondary/10 hover:-translate-y-1 flex flex-col cursor-pointer group"
            >
              <span className="text-sm font-semibold text-secondary bg-secondary/10 px-3 py-1 rounded-full self-start">{item.category}</span>
              <h3 className="mt-4 text-xl font-sans font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-gray-400 flex-grow">{item.description}</p>
               <div className="mt-6 inline-flex items-center text-secondary font-semibold">
                  Lihat Detail Studi Kasus
                  <IconArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;