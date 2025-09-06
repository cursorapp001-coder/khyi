import React from 'react';
import { type Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    quote: "Dalam proses merger kami yang kompleks, KHYI tidak hanya bertindak sebagai penasihat hukum, tetapi sebagai mitra strategis yang memastikan setiap detail berjalan lancar. Responsivitas dan wawasan bisnis mereka luar biasa.",
    author: "Andi Wijaya",
    company: "CEO, TechCorp Indonesia"
  },
  {
    quote: "Kami memenangkan sengketa komersial yang krusial berkat strategi litigasi yang brilian dari tim KHYI. Mereka berhasil membalikkan keadaan dan melindungi aset perusahaan kami. Profesionalisme tingkat tinggi.",
    author: "Siti Rahayu",
    company: "Direktur, Manufaktur Jaya"
  },
    {
    quote: "Pendampingan KHYI dalam ronde pendanaan Seri-B kami sangat vital. Uji tuntas yang mereka lakukan sangat teliti dan negosiasi dengan investor berjalan efisien. Kami sangat merekomendasikan mereka untuk startup teknologi.",
    author: "Budi Santoso",
    company: "CFO, Investa Kapital"
  },
  {
    quote: "Kepatuhan terhadap regulasi e-commerce sangat rumit. KHYI memberikan panduan yang jelas dan praktis, membantu kami meluncurkan platform baru dengan percaya diri dan aman secara hukum. Mereka adalah mitra yang tak ternilai.",
    author: "Diana Putri",
    company: "Founder, UrbanStyle.id"
  },
  {
    quote: "Sebagai platform e-commerce yang berkembang pesat, kami membutuhkan nasihat hukum yang gesit dan memahami industri kami. KHYI memberikan panduan yang tak ternilai tentang perlindungan konsumen, privasi data, dan perjanjian dengan mitra logistik.",
    author: "Rian Suryo",
    company: "CEO, KirimCepat"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background-card to-background-body">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-sans font-bold text-white">Apa Kata Klien Kami</h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">Kepercayaan klien adalah aset terbesar kami.</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <figure key={index} className="bg-background-body/50 p-8 rounded-3xl backdrop-blur-sm border border-border-color">
              <blockquote className="text-lg text-gray-300">
                <p>"{testimonial.quote}"</p>
              </blockquote>
              <figcaption className="mt-6">
                <div className="font-bold font-sans text-white">{testimonial.author}</div>
                <div className="text-gray-400">{testimonial.company}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;