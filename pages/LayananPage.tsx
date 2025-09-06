import React from 'react';
import { practiceAreasData } from '../data';
import { IconArrowRight, IconChevronRight } from '../components/icons';

interface LayananPageProps {
  onNavigate: (target: string) => void;
}

const LayananPage: React.FC<LayananPageProps> = ({ onNavigate }) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };
  
   const handleNavigate = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <div className="animate-fade-in bg-background-body">
       <div className="bg-background-card border-b border-border-color">
        <div className="container mx-auto px-6 py-3">
          <nav className="flex items-center text-sm text-gray-500">
            <a href="#" onClick={(e) => handleNavigate(e, 'home')} className="hover:text-primary">Home</a>
            <IconChevronRight className="h-4 w-4 mx-2" />
            <span className="font-semibold text-gray-300">Layanan</span>
          </nav>
        </div>
      </div>
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-sans font-extrabold text-white">
              Bidang Praktik & Layanan Unggulan Kami
            </h1>
            <p className="mt-6 text-lg text-gray-400 max-w-3xl mx-auto">
              KHYI Law Firm menyediakan spektrum layanan hukum yang komprehensif, dirancang untuk menjawab tantangan bisnis modern. Dengan keahlian mendalam dan pendekatan yang berorientasi pada hasil, tim kami siap menjadi mitra strategis Anda dalam menavigasi kompleksitas hukum di berbagai sektor.
            </p>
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
                  Lihat Detail Layanan
                  <IconArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default LayananPage;