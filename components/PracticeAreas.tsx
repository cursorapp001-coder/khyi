import React from 'react';
import { practiceAreasData } from '../data';
import { IconArrowRight } from './icons';

interface PracticeAreasProps {
  onNavigate: (target: string) => void;
}

const PracticeAreas: React.FC<PracticeAreasProps> = ({ onNavigate }) => {

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <section id="layanan" className="py-20 bg-background-body">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-sans font-bold text-white">Bidang Praktik & Layanan</h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">Keahlian kami mencakup berbagai aspek hukum untuk mendukung bisnis dan individu.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {practiceAreasData.map((area) => (
            <article key={area.title} className="rounded-3xl border border-border-color p-8 shadow-sm hover:shadow-2xl hover:shadow-primary/10 hover:border-primary/50 hover:-translate-y-2 transition-all duration-300 bg-background-card flex flex-col">
              <h3 className="text-2xl font-sans font-bold text-white">{area.title}</h3>
              <p className="text-gray-400 mt-3 flex-grow">{area.description}</p>
              <a 
                href={`/layanan/${area.slug}`}
                onClick={(e) => handleLinkClick(e, `layanan/${area.slug}`)} 
                className="mt-6 inline-flex items-center text-primary font-semibold group"
              >
                Pelajari Layanan
                <IconArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PracticeAreas;