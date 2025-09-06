import React from 'react';
import { IconFacebook, IconTwitter, IconLinkedin, IconMapPin, IconPhone, IconMail } from './icons';
import { practiceAreaLinks } from '../data';

interface FooterProps {
  onNavigate: (target: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="bg-background-card text-white border-t border-border-color">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About KHYI */}
          <div>
            <div className="flex items-center mb-4">
               <img 
                  src="https://i.ibb.co/s9FsQMwX/Whats-App-Image-2025-09-06-at-11-42-56-removebg-preview.png" 
                  alt="KHYI Law Firm Logo" 
                  className="h-12"
                />
                <span className="ml-3 text-2xl font-sans font-bold text-red-500">KHYI</span>
            </div>
            <p className="mt-4 text-gray-400">
              KHYI adalah firma hukum butik yang berfokus pada layanan hukum korporat dan komersial. Kami menggabungkan keahlian mendalam dengan pendekatan modern untuk memberikan solusi yang efektif dan strategis bagi klien di berbagai sektor industri.
            </p>
            <div className="mt-6 flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors"><IconFacebook /></a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors"><IconTwitter /></a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors"><IconLinkedin /></a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-sans font-bold text-lg text-white">Tautan Cepat</h4>
            <ul className="mt-4 space-y-3">
              <li><a href="layanan" onClick={(e) => handleLinkClick(e, 'layanan')} className="text-gray-400 hover:text-primary transition-colors">Layanan</a></li>
              <li><a href="#tim" onClick={(e) => handleLinkClick(e, '#tim')} className="text-gray-400 hover:text-primary transition-colors">Struktur Pengurus</a></li>
              <li><a href="#portofolio" onClick={(e) => handleLinkClick(e, '#portofolio')} className="text-gray-400 hover:text-primary transition-colors">Portofolio</a></li>
              <li><a href="#berita" onClick={(e) => handleLinkClick(e, '#berita')} className="text-gray-400 hover:text-primary transition-colors">Berita</a></li>
              <li><a href="#galeri" onClick={(e) => handleLinkClick(e, '#galeri')} className="text-gray-400 hover:text-primary transition-colors">Galeri</a></li>
              <li><a href="#insight" onClick={(e) => handleLinkClick(e, '#insight')} className="text-gray-400 hover:text-primary transition-colors">Insight</a></li>
              <li><a href="#hubungi-kami" onClick={(e) => handleLinkClick(e, '#hubungi-kami')} className="text-gray-400 hover:text-primary transition-colors">Hubungi Kami</a></li>
            </ul>
          </div>

          {/* Practice Areas */}
          <div>
            <h4 className="font-sans font-bold text-lg text-white">Bidang Praktik</h4>
            <ul className="mt-4 space-y-3">
              {practiceAreaLinks.map(link => (
                 <li key={link.name}><a href={link.href} onClick={(e) => handleLinkClick(e, link.href)} className="text-gray-400 hover:text-primary transition-colors">{link.name}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-sans font-bold text-lg text-white">Hubungi Kami</h4>
            <ul className="mt-4 space-y-4">
              <li className="flex items-start">
                <IconMapPin className="h-5 w-5 mt-1 mr-3 flex-shrink-0 text-primary" />
                <div>
                  <div className="mb-2">
                    <span className="font-semibold text-gray-300 block">Kantor Pusat (Malang)</span>
                    <span className="text-gray-400">Jln.teluk grajakan blok G pandan wangi.kec.blimbing malang</span>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-300 block">Kantor Cabang (Sidoarjo)</span>
                    <span className="text-gray-400">Ruko GRAHA NIAGA B 17 SIWALAN PANJI .BUDURAN SIDOARJO</span>
                  </div>
                </div>
              </li>
              <li className="flex items-start">
                <IconPhone className="h-5 w-5 mt-1 mr-3 flex-shrink-0 text-primary" />
                <div>
                  <span className="text-gray-400">CP: 08990833777</span>
                  <br />
                  <span className="text-gray-400">WA: 081249340378</span>
                </div>
              </li>
              <li className="flex items-center">
                <IconMail className="h-5 w-5 mr-3 flex-shrink-0 text-primary" />
                <span className="text-gray-400">khyisidoarjo@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-border-color">
        <div className="container mx-auto px-6 py-6 text-sm flex flex-col sm:flex-row justify-between items-center text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} KHYI Law Firm. All Rights Reserved.</p>
           <a href="#" onClick={(e) => handleLinkClick(e, 'adminLogin')} className="mt-2 sm:mt-0 text-xs hover:text-primary transition-colors">Admin Login</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;