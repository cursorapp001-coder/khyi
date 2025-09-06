import React from 'react';
import { type NewsArticle } from '../types';
import { IconArrowRight } from './icons';

interface NewsProps {
  newsArticles: NewsArticle[];
  onArticleClick: (article: NewsArticle) => void;
}

const News: React.FC<NewsProps> = ({ newsArticles, onArticleClick }) => {
  return (
    <section id="berita" className="py-20 bg-background-body">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-sans font-bold text-white">Berita & Publikasi KHYI</h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">Ikuti perkembangan terbaru, acara, dan publikasi dari firma kami.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {newsArticles.map((article) => (
            <article 
              key={article.id} 
              className="bg-background-card rounded-3xl border border-border-color shadow-sm hover:border-primary/50 transition-all duration-300 overflow-hidden group flex flex-col cursor-pointer"
              onClick={() => onArticleClick(article)}
            >
              <div className="aspect-video overflow-hidden">
                <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <p className="text-sm text-gray-400 mb-2">{article.date}</p>
                <h3 className="text-xl font-sans font-bold text-white group-hover:text-primary transition-colors flex-grow">
                  {article.title}
                </h3>
                <p className="mt-3 text-gray-400">{article.excerpt}</p>
                 <div className="mt-6 inline-flex items-center text-primary font-semibold">
                    Baca Selengkapnya
                    <IconArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;