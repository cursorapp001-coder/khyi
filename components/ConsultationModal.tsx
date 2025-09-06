import React, { useState } from 'react';
import { practiceAreasData } from '../data';
import { IconX, IconShieldCheck } from './icons';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ConsultationModal: React.FC<ConsultationModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({ name: '', email: '', service: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting || isSubmitted) return;
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', service: '', message: '' });
    }, 1500);
  };

  const handleClose = () => {
    onClose();
    // Reset state after a delay for the animation to finish
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', service: '', message: '' });
    }, 300);
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-fade-in" 
      onClick={handleClose}
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="bg-background-card rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col border border-border-color" 
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 md:p-8 border-b border-border-color flex justify-between items-start">
          <div>
             <h2 className="text-2xl md:text-3xl font-sans font-bold text-white">Jadwalkan Konsultasi Awal</h2>
             <p className="mt-2 text-gray-400">Langkah pertama menuju solusi hukum Anda.</p>
          </div>
          <button 
            onClick={handleClose} 
            className="p-2 -mr-2 text-gray-500 hover:text-white rounded-full hover:bg-white/10 transition-colors flex-shrink-0 ml-4"
            aria-label="Close modal"
          >
            <IconX size={24} />
          </button>
        </div>
        
        <div className="p-6 md:p-8 overflow-y-auto">
          {isSubmitted ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-secondary/10 mb-6">
                <IconShieldCheck className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="text-2xl font-sans font-bold text-white">Permintaan Terkirim!</h3>
              <p className="mt-2 text-gray-400 max-w-md">Terima kasih telah menghubungi kami. Tim kami akan segera meninjau permintaan Anda dan akan menghubungi Anda dalam 1x24 jam untuk mengatur jadwal.</p>
               <button onClick={handleClose} className="mt-8 px-6 py-3 rounded-2xl font-semibold bg-primary text-white hover:opacity-90 transition-opacity">
                    Tutup
                </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name-modal" className="block text-sm font-semibold text-gray-400 mb-2">Nama Lengkap</label>
                <input type="text" id="name-modal" name="name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-3 bg-background-body border border-border-color rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-white" />
              </div>
              <div>
                <label htmlFor="email-modal" className="block text-sm font-semibold text-gray-400 mb-2">Alamat Email</label>
                <input type="email" id="email-modal" name="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-3 bg-background-body border border-border-color rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-white" />
              </div>
              <div>
                <label htmlFor="service-modal" className="block text-sm font-semibold text-gray-400 mb-2">Bidang Hukum yang Relevan</label>
                <select id="service-modal" name="service" value={formData.service} onChange={handleChange} required className="w-full px-4 py-3 border border-border-color rounded-xl focus:outline-none focus:ring-2 focus:ring-primary appearance-none bg-background-body text-white bg-no-repeat bg-right-4" style={{backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: 'right 0.75rem center', backgroundSize: '1.5em 1.5em'}}>
                    <option value="" disabled>Pilih bidang hukum...</option>
                    {practiceAreasData.map(area => <option key={area.slug} value={area.title}>{area.title}</option>)}
                    <option value="Lainnya">Lainnya</option>
                </select>
              </div>
              <div>
                <label htmlFor="message-modal" className="block text-sm font-semibold text-gray-400 mb-2">Jelaskan singkat masalah Anda</label>
                <textarea id="message-modal" name="message" rows={4} value={formData.message} onChange={handleChange} required className="w-full px-4 py-3 bg-background-body border border-border-color rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-white"></textarea>
              </div>
              <p className="text-xs text-gray-500">Dengan mengirimkan formulir ini, Anda menyetujui kebijakan privasi kami. Informasi Anda akan dijaga kerahasiaannya.</p>
              <button type="submit" disabled={isSubmitting} className="w-full px-6 py-4 rounded-2xl font-semibold bg-primary text-white hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background-card transition-opacity shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed">
                {isSubmitting ? 'Mengirim...' : 'Kirim Permintaan Konsultasi'}
              </button>
            </form>
          )}
        </div>
      </div>
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default ConsultationModal;