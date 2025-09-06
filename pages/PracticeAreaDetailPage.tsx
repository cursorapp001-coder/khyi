import React from 'react';
import { type PracticeArea } from '../types';
import { IconArrowRight, IconShieldCheck, IconChevronRight } from '../components/icons';

interface PracticeAreaDetailPageProps {
  area: PracticeArea;
  onNavigate: (target: string) => void;
}

const PracticeAreaDetailPage: React.FC<PracticeAreaDetailPageProps> = ({ area, onNavigate }) => {
  const handleNavigate = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <div className="bg-background-body text-gray-300 animate-fade-in">
      {/* Breadcrumbs */}
      <div className="bg-background-card border-b border-border-color">
        <div className="container mx-auto px-6 py-3">
          <nav className="flex items-center text-sm text-gray-500">
            <a href="#" onClick={(e) => handleNavigate(e, 'home')} className="hover:text-primary">Home</a>
            <IconChevronRight className="h-4 w-4 mx-2" />
            <a href="#" onClick={(e) => handleNavigate(e, 'layanan')} className="hover:text-primary">Layanan</a>
            <IconChevronRight className="h-4 w-4 mx-2" />
            <span className="font-semibold text-gray-300">{area.title}</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-6 py-16 md:py-24">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <h1 className="text-4xl md:text-5xl font-sans font-extrabold text-white">{area.title}</h1>
            <p className="mt-6 text-lg text-gray-400 leading-relaxed">
              {area.intro}
            </p>

            <div className="mt-12">
              <h2 className="text-3xl font-sans font-bold text-white">Cakupan Layanan Kami</h2>
              <div className="mt-8 grid sm:grid-cols-2 gap-8">
                {area.subServices.map(service => (
                  <div key={service.title} className="flex">
                    <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center rounded-full bg-primary/20 mr-4 mt-1">
                        <service.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-sans font-bold text-gray-200">{service.title}</h3>
                      <p className="mt-1 text-gray-400">{service.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside>
            <div className="sticky top-28 space-y-8">
              {/* Why Choose Us */}
              <div className="bg-background-card p-6 rounded-3xl border border-border-color">
                <h3 className="text-xl font-sans font-bold text-white">Mengapa Memilih Kami?</h3>
                <ul className="mt-4 space-y-3">
                  {area.keyBenefits.map(benefit => (
                    <li key={benefit} className="flex items-start">
                      <IconShieldCheck className="h-5 w-5 text-secondary mr-3 mt-1 flex-shrink-0" />
                      <span className="text-gray-400">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Consultation CTA */}
              <div className="bg-background-card p-6 rounded-3xl border border-border-color">
                 <h3 className="text-xl font-sans font-bold text-white mb-4">Butuh Bantuan Hukum?</h3>
                 <p className="text-gray-400 mb-6">Tim kami siap membantu Anda. Jadwalkan konsultasi untuk mendiskusikan kebutuhan Anda.</p>
                 <a 
                  href="#konsultasi"
                  onClick={(e) => handleNavigate(e, '#konsultasi')}
                  className="w-full text-center block px-6 py-3 rounded-2xl font-semibold bg-primary text-white hover:opacity-90 transition-opacity"
                >
                  Jadwalkan Konsultasi
                </a>
              </div>
              
              <a href="#" onClick={(e) => handleNavigate(e, 'layanan')} className="inline-flex items-center text-primary font-semibold group">
                <IconArrowRight className="mr-2 h-5 w-5 transition-transform group-hover:-translate-x-1" style={{transform: 'rotate(180deg)'}} />
                Kembali ke Semua Layanan
              </a>
            </div>
          </aside>
        </div>
      </div>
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

export default PracticeAreaDetailPage;