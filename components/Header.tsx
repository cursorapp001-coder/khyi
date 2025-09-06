import React, { useState } from 'react';
import { navItems } from '../data';
import { IconMenu } from './icons';
import MobileNav from './MobileNav';

interface HeaderProps {
  onNavigate: (target: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMenu = () => setIsMobileMenuOpen(false);
  const openMenu = () => setIsMobileMenuOpen(true);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <>
      <header className="sticky top-0 bg-background-body/80 backdrop-blur-lg border-b border-border-color/50 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <a href="#" onClick={(e) => handleLinkClick(e, 'home')} className="flex items-center">
              <img 
                src="https://i.ibb.co/s9FsQMwX/Whats-App-Image-2025-09-06-at-11-42-56-removebg-preview.png" 
                alt="KHYI Law Firm Logo" 
                className="h-12"
              />
              <span className="ml-3 text-2xl font-sans font-bold text-red-500">KHYI</span>
            </a>

            <nav className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <a 
                  key={item.name} 
                  href={item.href} 
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="text-gray-300 hover:text-primary font-medium transition-colors"
                >
                  {item.name}
                </a>
              ))}
            </nav>

            <div className="flex items-center">
              <a 
                href="#konsultasi" 
                onClick={(e) => handleLinkClick(e, '#konsultasi')}
                className="hidden md:inline-block px-5 py-3 rounded-2xl font-semibold bg-primary text-white hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background-body transition-all"
              >
                Konsultasi Sekarang
              </a>
              <button
                onClick={openMenu}
                className="md:hidden ml-4 p-2 text-gray-300 hover:text-primary focus:outline-none"
                aria-label="Toggle menu"
              >
                <IconMenu size={24} />
              </button>
            </div>
          </div>
        </div>
      </header>
      <MobileNav isOpen={isMobileMenuOpen} onClose={closeMenu} onNavigate={onNavigate} />
    </>
  );
};

export default Header;