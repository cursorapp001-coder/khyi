import React, { useState } from 'react';
import { IconMapPin, IconPhone, IconMail, IconShieldCheck } from './icons';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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
      setFormData({ name: '', email: '', subject: '', message: '' });

      // Revert to form after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    }, 1500);
  };

  return (
    <section id="hubungi-kami" className="py-20 bg-background-card">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-sans font-bold text-white">Hubungi Kami</h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">Kami siap menjadi mitra hukum Anda. Jadwalkan konsultasi awal tanpa komitmen atau kirimkan pertanyaan Anda.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 bg-background-body p-8 md:p-12 rounded-3xl shadow-2xl shadow-black/20 border border-border-color">
          {/* Contact Form */}
          <div className="relative">
            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-secondary/10 mb-6">
                  <IconShieldCheck className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-2xl font-sans font-bold text-white">Pesan Terkirim!</h3>
                <p className="mt-2 text-gray-400">Terima kasih telah menghubungi kami. Tim kami akan segera menindaklanjuti pesan Anda dalam waktu 1x24 jam.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 className="text-2xl font-sans font-bold text-white mb-6">Kirim Pesan</h3>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-400 mb-2">Nama Lengkap</label>
                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-3 bg-background-card border border-border-color rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-white" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-400 mb-2">Alamat Email</label>
                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-3 bg-background-card border border-border-color rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-white" />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-gray-400 mb-2">Subjek</label>
                    <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} required className="w-full px-4 py-3 bg-background-card border border-border-color rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-white" />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-400 mb-2">Pesan Anda</label>
                    <textarea id="message" name="message" rows={4} value={formData.message} onChange={handleChange} required className="w-full px-4 py-3 bg-background-card border border-border-color rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-white"></textarea>
                  </div>
                  <button type="submit" disabled={isSubmitting} className="w-full px-6 py-4 rounded-2xl font-semibold bg-primary text-white hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background-body transition-opacity shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed">
                    {isSubmitting ? 'Mengirim...' : 'Kirim Pertanyaan'}
                  </button>
                </div>
              </form>
            )}
          </div>
          
          {/* Contact Info */}
          <div className="space-y-8">
             <h3 className="text-2xl font-sans font-bold text-white">Informasi Kontak</h3>
             <ul className="space-y-6">
              <li className="flex items-start">
                <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center rounded-full bg-primary/20">
                    <IconMapPin className="h-5 w-5 text-primary" />
                </div>
                <div className="ml-4">
                    <h4 className="font-semibold text-gray-200">Kantor Pusat (Malang)</h4>
                    <p className="text-gray-400">Jln.teluk grajakan blok G pandan wangi.kec.blimbing malang</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center rounded-full bg-primary/20">
                    <IconMapPin className="h-5 w-5 text-primary" />
                </div>
                <div className="ml-4">
                    <h4 className="font-semibold text-gray-200">Kantor Cabang (Sidoarjo)</h4>
                    <p className="text-gray-400">Ruko GRAHA NIAGA B 17 SIWALAN PANJI .BUDURAN SIDOARJO</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center rounded-full bg-primary/20">
                    <IconPhone className="h-5 w-5 text-primary" />
                </div>
                <div className="ml-4">
                    <h4 className="font-semibold text-gray-200">Telepon & WhatsApp</h4>
                    <p className="text-gray-400">Contact Person: 08990833777</p>
                    <p className="text-gray-400">WA: 081249340378</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center rounded-full bg-primary/20">
                    <IconMail className="h-5 w-5 text-primary" />
                </div>
                <div className="ml-4">
                    <h4 className="font-semibold text-gray-200">Email</h4>
                    <p className="text-gray-400">khyisidoarjo@gmail.com</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;