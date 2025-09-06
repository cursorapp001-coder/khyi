import React from 'react';
import { type Feature } from '../types';
import { IconShieldCheck, IconGavel, IconScale, IconBriefcase } from './icons';

const features: Feature[] = [
  {
    icon: IconShieldCheck,
    title: 'Rekam Jejak Terbukti',
    description: 'Keberhasilan kami tercermin dari portofolio klien yang beragam, mulai dari startup inovatif hingga perusahaan multinasional ternama.'
  },
  {
    icon: IconGavel,
    title: 'Pendekatan Berorientasi Bisnis',
    description: 'Kami tidak hanya memberikan nasihat hukum, tetapi juga merumuskan solusi strategis yang selaras dengan tujuan komersial Anda.'
  },
  {
    icon: IconScale,
    title: 'Integritas Tanpa Kompromi',
    description: 'Etika profesi dan kerahasiaan klien adalah fondasi utama layanan kami. Kepercayaan Anda adalah prioritas tertinggi kami.'
  },
    {
    icon: IconBriefcase,
    title: 'Keahlian Lintas Sektor',
    description: 'Tim kami terdiri dari para ahli dengan pemahaman mendalam di berbagai sektor industri, memastikan nasihat yang relevan dan komprehensif.'
  },
];

const Features: React.FC = () => {
  return (
    <section className="py-20 bg-background-body relative overflow-hidden">
      <div className="absolute inset-0 bg-background-card opacity-50"></div>
      <div className="container mx-auto px-6 relative">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-sans font-bold text-white">Mengapa Memilih KHYI?</h2>
            <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">Kami berkomitmen memberikan layanan hukum premium yang berorientasi pada hasil.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-background-card p-8 rounded-3xl transition-all duration-300 border border-border-color hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1">
              <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/20 mb-6">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-sans font-bold text-white">{feature.title}</h3>
              <p className="mt-2 text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;