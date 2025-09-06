import React from 'react';
import { type Insight } from '../types';

interface InsightsProps {
  insights: Insight[];
  onInsightClick: (insight: Insight) => void;
}

const Insights: React.FC<InsightsProps> = ({ insights, onInsightClick }) => {

  return (
    <section id="insight" className="py-20 bg-background-body">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-sans font-bold text-white">Artikel & Insight Terbaru</h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">Tetap terinformasi dengan analisis hukum terkini dari para ahli kami.</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-8">
          {insights.map((insight) => (
              <article 
                key={insight.id} 
                className="bg-background-card rounded-3xl border border-border-color shadow-sm hover:border-primary/50 transition-all duration-300 overflow-hidden group cursor-pointer flex flex-col"
                onClick={() => onInsightClick(insight)}
              >
                <div className="p-8 flex-grow">
                  <span className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">{insight.category}</span>
                  <h3 className="mt-4 text-xl font-sans font-bold text-white group-hover:text-primary transition-colors">
                    {insight.title}
                  </h3>
                </div>
                <div className="p-8 pt-4 flex items-center border-t border-border-color bg-black/20">
                  <img src={insight.authorImage} alt={insight.author} className="h-10 w-10 rounded-full object-cover" />
                  <div className="ml-4">
                    <p className="font-semibold text-gray-300">{insight.author}</p>
                  </div>
                </div>
              </article>
            ))
          }
        </div>
      </div>
    </section>
  );
};

export default Insights;
