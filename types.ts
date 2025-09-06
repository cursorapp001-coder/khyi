import { type LucideProps } from 'lucide-react';
import { type ForwardRefExoticComponent, type RefAttributes } from 'react';

export interface NavItem {
  name: string;
  href: string;
}

export interface Feature {
  icon: ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>;
  title: string;
  description: string;
}

export interface SubService {
    icon: ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>;
    title: string;
    description: string;
}

export interface PracticeArea {
  title: string;
  description:string;
  slug: string;
  intro: string;
  subServices: SubService[];
  keyBenefits: string[];
}

export interface Testimonial {
  quote: string;
  author: string;
  company: string;
}

export interface Insight {
  id: number;
  category: string;
  title: string;
  author: string;
  authorImage: string;
  href: string;
  fullText: string;
}

export interface PortfolioItem {
  id: number;
  category: string;
  title: string;
  description: string;
  challenge: string;
  solution: string;
  result: string;
}

export interface TeamMember {
  id: number;
  name: string;
  title: string;
  imageUrl: string;
  bio?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface NewsArticle {
  id: number;
  title: string;
  date: string;
  imageUrl: string;
  excerpt: string;
  fullContent: string;
}

export interface GalleryImage {
  id: number;
  imageUrl: string;
  caption: string;
  category: 'Kegiatan Kantor' | 'Seminar' | 'Acara Sosial';
}