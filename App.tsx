import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import PracticeAreas from './components/PracticeAreas';
import Portfolio from './components/Portfolio';
import Team from './components/Team';
import Testimonials from './components/Testimonials';
import News from './components/News';
import Gallery from './components/Gallery';
import Insights from './components/Insights';
import Contact from './components/Contact';
import Footer from './components/Footer';
import InsightModal from './components/InsightModal';
import PortfolioModal from './components/PortfolioModal';
import NewsModal from './components/NewsModal';
import GalleryModal from './components/GalleryModal';
import ConsultationModal from './components/ConsultationModal';
import Chatbot from './components/Chatbot';
import { type Insight, type TeamMember, type PortfolioItem, type NewsArticle, type GalleryImage } from './types';
import LayananPage from './pages/LayananPage';
import PracticeAreaDetailPage from './pages/PracticeAreaDetailPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import { practiceAreasData, teamMembersData as initialTeamMembersData, insights as initialInsightsData, portfolioItems as initialPortfolioItems, newsArticlesData as initialNewsArticles, galleryImagesData as initialGalleryImages } from './data';

interface PageState {
  page: 'home' | 'layanan' | 'practiceAreaDetail' | 'adminLogin' | 'adminDashboard';
  slug?: string | null;
}

const App: React.FC = () => {
  const [selectedInsight, setSelectedInsight] = useState<Insight | null>(null);
  const [selectedPortfolioItem, setSelectedPortfolioItem] = useState<PortfolioItem | null>(null);
  const [selectedNewsArticle, setSelectedNewsArticle] = useState<NewsArticle | null>(null);
  const [selectedGalleryImage, setSelectedGalleryImage] = useState<GalleryImage | null>(null);
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<PageState>({ page: 'home', slug: null });
  
  // State for dynamic content and admin auth
  const [isAdmin, setIsAdmin] = useState(false);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(initialTeamMembersData);
  const [insights, setInsights] = useState<Insight[]>(initialInsightsData);
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>(initialPortfolioItems);
  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>(initialNewsArticles);
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>(initialGalleryImages);


  const handleInsightClick = (insight: Insight) => {
    setSelectedInsight(insight);
  };

  const handleCloseInsightModal = () => {
    setSelectedInsight(null);
  };
  
  const handlePortfolioItemClick = (item: PortfolioItem) => {
    setSelectedPortfolioItem(item);
  };

  const handleClosePortfolioModal = () => {
    setSelectedPortfolioItem(null);
  };
  
  const handleNewsArticleClick = (article: NewsArticle) => {
    setSelectedNewsArticle(article);
  };

  const handleCloseNewsModal = () => {
    setSelectedNewsArticle(null);
  };
  
  const handleGalleryImageClick = (image: GalleryImage) => {
    setSelectedGalleryImage(image);
  };

  const handleCloseGalleryModal = () => {
    setSelectedGalleryImage(null);
  };

  const handleOpenConsultationModal = () => {
    setIsConsultationModalOpen(true);
  };

  const handleCloseConsultationModal = () => {
    setIsConsultationModalOpen(false);
  };
  
  const handleNavigate = (target: string) => {
    if (target === 'adminLogin') {
      setCurrentPage({ page: 'adminLogin' });
      return;
    }
     if (target === 'adminDashboard') {
      setCurrentPage({ page: 'adminDashboard' });
      return;
    }

    if (target.startsWith('#') && target !== '#konsultasi') {
      if (currentPage.page !== 'home') {
        setCurrentPage({ page: 'home', slug: null });
        setTimeout(() => {
          document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (target === '#konsultasi') {
      handleOpenConsultationModal();
    } else if (target.startsWith('layanan/')) {
        const slug = target.split('/')[1];
        setCurrentPage({ page: 'practiceAreaDetail', slug: slug });
        window.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      setCurrentPage({ page: target as PageState['page'], slug: null });
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  // --- Admin Handlers ---
  const handleLogin = () => {
    setIsAdmin(true);
    handleNavigate('adminDashboard');
  };

  const handleLogout = () => {
    setIsAdmin(false);
    handleNavigate('home');
  };
  
  // Team CRUD
  const handleUpdateTeamMember = (updatedMember: TeamMember) => {
    setTeamMembers(teamMembers.map(m => m.id === updatedMember.id ? updatedMember : m));
  };
  const handleAddTeamMember = (newMember: Omit<TeamMember, 'id'>) => {
    setTeamMembers([...teamMembers, { ...newMember, id: Date.now() }]);
  };
  const handleDeleteTeamMember = (id: number) => {
    setTeamMembers(teamMembers.filter(m => m.id !== id));
  };
  
  // Insight CRUD
  const handleUpdateInsight = (updatedInsight: Insight) => {
    setInsights(insights.map(i => i.id === updatedInsight.id ? updatedInsight : i));
  };
  const handleAddInsight = (newInsight: Omit<Insight, 'id' | 'href'>) => {
    setInsights([...insights, { ...newInsight, id: Date.now(), href: '#' }]);
  };
  const handleDeleteInsight = (id: number) => {
    setInsights(insights.filter(i => i.id !== id));
  };

  // Portfolio CRUD
    const handleUpdatePortfolioItem = (updatedItem: PortfolioItem) => {
    setPortfolioItems(portfolioItems.map(p => p.id === updatedItem.id ? updatedItem : p));
  };
  const handleAddPortfolioItem = (newItem: Omit<PortfolioItem, 'id'>) => {
    setPortfolioItems([...portfolioItems, { ...newItem, id: Date.now() }]);
  };
  const handleDeletePortfolioItem = (id: number) => {
    setPortfolioItems(portfolioItems.filter(p => p.id !== id));
  };

  // News CRUD
  const handleUpdateNewsArticle = (updatedArticle: NewsArticle) => {
    setNewsArticles(newsArticles.map(a => a.id === updatedArticle.id ? updatedArticle : a));
  };
  const handleAddNewsArticle = (newArticle: Omit<NewsArticle, 'id'>) => {
    setNewsArticles([...newsArticles, { ...newArticle, id: Date.now() }]);
  };
  const handleDeleteNewsArticle = (id: number) => {
    setNewsArticles(newsArticles.filter(a => a.id !== id));
  };
  
  // Gallery CRUD
  const handleUpdateGalleryImage = (updatedImage: GalleryImage) => {
    setGalleryImages(galleryImages.map(i => i.id === updatedImage.id ? updatedImage : i));
  };
  const handleAddGalleryImage = (newImage: Omit<GalleryImage, 'id'>) => {
    setGalleryImages([...galleryImages, { ...newImage, id: Date.now() }]);
  };
  const handleDeleteGalleryImage = (id: number) => {
    setGalleryImages(galleryImages.filter(i => i.id !== id));
  };


  const renderPage = () => {
    switch (currentPage.page) {
      case 'home':
        return (
          <>
            <Header onNavigate={handleNavigate} />
            <main className="flex-grow">
              <Hero onNavigate={handleNavigate} />
              <Features />
              <PracticeAreas onNavigate={handleNavigate} />
              <Portfolio portfolioItems={portfolioItems} onPortfolioItemClick={handlePortfolioItemClick} />
              <Team teamMembers={teamMembers} />
              <Testimonials />
              <News newsArticles={newsArticles} onArticleClick={handleNewsArticleClick} />
              <Gallery galleryImages={galleryImages} onImageClick={handleGalleryImageClick} />
              <Insights insights={insights} onInsightClick={handleInsightClick} />
              <Contact />
            </main>
            <Footer onNavigate={handleNavigate} />
            <Chatbot />
          </>
        );
      case 'layanan':
        return (
            <>
                <Header onNavigate={handleNavigate} />
                <main className="flex-grow">
                    <LayananPage onNavigate={handleNavigate} />
                </main>
                <Footer onNavigate={handleNavigate} />
                <Chatbot />
            </>
        );
      case 'practiceAreaDetail':
        const areaData = practiceAreasData.find(area => area.slug === currentPage.slug);
        return (
            <>
                <Header onNavigate={handleNavigate} />
                <main className="flex-grow">
                    {areaData ? <PracticeAreaDetailPage area={areaData} onNavigate={handleNavigate} /> : <LayananPage onNavigate={handleNavigate} />}
                </main>
                <Footer onNavigate={handleNavigate} />
                <Chatbot />
            </>
        );
      case 'adminLogin':
        return <AdminLoginPage onLogin={handleLogin} />;
      case 'adminDashboard':
        if (!isAdmin) {
            // Redirect to login if not authenticated
            return <AdminLoginPage onLogin={handleLogin} />;
        }
        return <AdminDashboardPage 
                    teamMembers={teamMembers}
                    insights={insights}
                    portfolioItems={portfolioItems}
                    newsArticles={newsArticles}
                    galleryImages={galleryImages}
                    onLogout={handleLogout}
                    onUpdateTeamMember={handleUpdateTeamMember}
                    onAddTeamMember={handleAddTeamMember}
                    onDeleteTeamMember={handleDeleteTeamMember}
                    onUpdateInsight={handleUpdateInsight}
                    onAddInsight={handleAddInsight}
                    onDeleteInsight={handleDeleteInsight}
                    onUpdatePortfolioItem={handleUpdatePortfolioItem}
                    onAddPortfolioItem={handleAddPortfolioItem}
                    onDeletePortfolioItem={handleDeletePortfolioItem}
                    onUpdateNewsArticle={handleUpdateNewsArticle}
                    onAddNewsArticle={handleAddNewsArticle}
                    onDeleteNewsArticle={handleDeleteNewsArticle}
                    onUpdateGalleryImage={handleUpdateGalleryImage}
                    onAddGalleryImage={handleAddGalleryImage}
                    onDeleteGalleryImage={handleDeleteGalleryImage}
                />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]">
      {renderPage()}
      <InsightModal insight={selectedInsight} onClose={handleCloseInsightModal} />
      <PortfolioModal item={selectedPortfolioItem} onClose={handleClosePortfolioModal} />
      <NewsModal article={selectedNewsArticle} onClose={handleCloseNewsModal} />
      <GalleryModal image={selectedGalleryImage} onClose={handleCloseGalleryModal} />
      <ConsultationModal isOpen={isConsultationModalOpen} onClose={handleCloseConsultationModal} />
    </div>
  );
};

export default App;