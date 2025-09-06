import React from 'react';

interface HeroProps {
  onNavigate: (target: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <section className="bg-background-body">
      <div className="container mx-auto px-6 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-sans font-extrabold text-white leading-tight">
              Pendampingan Hukum yang <span className="text-primary">Jelas, Cepat, dan Tepercaya.</span>
            </h1>
            <p className="mt-6 text-lg text-gray-400 max-w-xl mx-auto md:mx-0">
              Kami memahami kompleksitas dunia hukum dan bisnis. Dengan pendekatan yang berorientasi pada solusi, tim kami siap memberikan panduan strategis untuk melindungi dan memajukan kepentingan Anda.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a 
                href="#konsultasi" 
                onClick={(e) => handleLinkClick(e, '#konsultasi')}
                className="px-6 py-4 rounded-2xl font-semibold bg-primary text-white hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background-body transition-all shadow-lg hover:shadow-primary/20"
              >
                Mulai Konsultasi
              </a>
              <a 
                href="#layanan" 
                onClick={(e) => handleLinkClick(e, '#layanan')}
                className="px-6 py-4 rounded-2xl font-semibold bg-background-card text-gray-200 border-2 border-border-color hover:border-primary hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background-body transition-all"
              >
                Lihat Layanan Kami
              </a>
            </div>
          </div>
          <div className="hidden md:block">
            <img 
              src="https://i.ibb.co/TB5cJkws/Whats-App-Image-2025-09-01-at-17-36-48.jpg"
              alt="KHYI Law Firm team in a meeting" 
              className="rounded-3xl shadow-2xl object-cover shadow-primary/10"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;