import React from 'react';
import { navItems, practiceAreaLinks } from '../data';
import { IconX } from './icons';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (target: string) => void;
}

const MobileNav: React.FC<MobileNavProps> = ({ isOpen, onClose, onNavigate }) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
    onClose();
  };
  
  return (
    <div
      className={`fixed inset-0 z-[100] transition-opacity duration-300 ease-in-out ${
        isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
      aria-modal="true"
      role="dialog"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Menu Panel */}
      <div
        className={`relative ml-auto h-full w-4/5 max-w-sm bg-background-card text-white shadow-xl transition-transform duration-300 ease-in-out transform border-l border-border-color ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-6 flex flex-col h-full overflow-y-auto">
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center">
                   <img 
                      src="https://i.ibb.co/s9FsQMwX/Whats-App-Image-2025-09-06-at-11-42-56-removebg-preview.png" 
                      alt="KHYI Law Firm Logo" 
                      className="h-10"
                    />
                    <span className="ml-3 text-xl font-sans font-bold text-red-500">KHYI</span>
                </div>
                 <button
                    onClick={onClose}
                    className="p-2 text-gray-400 hover:text-white focus:outline-none"
                    aria-label="Close menu"
                >
                    <IconX size={24} />
                </button>
            </div>
          
            <nav className="flex flex-col space-y-2">
                {navItems.map((item) => (
                <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className="px-4 py-3 text-lg text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                >
                    {item.name}
                </a>
                ))}
            </nav>

            <hr className="border-border-color my-8" />

            <div>
                <h3 className="px-4 text-sm font-sans font-bold text-gray-500 uppercase tracking-wider mb-4">Bidang Praktik</h3>
                <nav className="flex flex-col space-y-2">
                    {practiceAreaLinks.map((item) => (
                    <a
                        key={item.name}
                        href={item.href}
                        onClick={(e) => handleLinkClick(e, item.href)}
                        className="px-4 py-3 text-lg text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                    >
                        {item.name}
                    </a>
                    ))}
                </nav>
            </div>
            
            <a 
                href="#konsultasi" 
                onClick={(e) => handleLinkClick(e, '#konsultasi')}
                className="w-full mt-auto text-center px-5 py-4 rounded-2xl font-semibold bg-primary text-white hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background-card transition-all"
              >
                Konsultasi Sekarang
            </a>
        </div>
      </div>
    </div>
  );
};

export default MobileNav;