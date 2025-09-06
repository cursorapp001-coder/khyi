import React, { useState } from 'react';
import { type TeamMember, type Insight, type PortfolioItem, type NewsArticle, type GalleryImage } from '../types';
import { 
    IconLayoutDashboard,
    IconUsers,
    IconFileText,
    IconLogOut,
    IconX,
    IconPlusCircle,
    IconEdit,
    IconTrash2,
    IconBriefcase,
    IconNewspaper,
    IconImage
} from '../components/icons';

type View = 'dashboard' | 'team' | 'insights' | 'portfolio' | 'news' | 'gallery';

interface AdminDashboardPageProps {
    teamMembers: TeamMember[];
    insights: Insight[];
    portfolioItems: PortfolioItem[];
    newsArticles: NewsArticle[];
    galleryImages: GalleryImage[];
    onLogout: () => void;
    
    onUpdateTeamMember: (member: TeamMember) => void;
    onAddTeamMember: (member: Omit<TeamMember, 'id'>) => void;
    onDeleteTeamMember: (id: number) => void;

    onUpdateInsight: (insight: Insight) => void;
    onAddInsight: (insight: Omit<Insight, 'id' | 'href'>) => void;
    onDeleteInsight: (id: number) => void;
    
    onUpdatePortfolioItem: (item: PortfolioItem) => void;
    onAddPortfolioItem: (item: Omit<PortfolioItem, 'id'>) => void;
    onDeletePortfolioItem: (id: number) => void;

    onUpdateNewsArticle: (article: NewsArticle) => void;
    onAddNewsArticle: (article: Omit<NewsArticle, 'id'>) => void;
    onDeleteNewsArticle: (id: number) => void;

    onUpdateGalleryImage: (image: GalleryImage) => void;
    onAddGalleryImage: (image: Omit<GalleryImage, 'id'>) => void;
    onDeleteGalleryImage: (id: number) => void;
}

const AdminDashboardPage: React.FC<AdminDashboardPageProps> = (props) => {
    const [view, setView] = useState<View>('dashboard');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<TeamMember | Insight | PortfolioItem | NewsArticle | GalleryImage | null>(null);
    const [modalType, setModalType] = useState<View | null>(null);
    
    const openModal = (type: View, item: any | null = null) => {
        setModalType(type);
        setEditingItem(item);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingItem(null);
        setModalType(null);
    };
    
    const handleDelete = (type: View, id: number) => {
        if (confirm('Apakah Anda yakin ingin menghapus item ini?')) {
            switch(type) {
                case 'team': props.onDeleteTeamMember(id); break;
                case 'insights': props.onDeleteInsight(id); break;
                case 'portfolio': props.onDeletePortfolioItem(id); break;
                case 'news': props.onDeleteNewsArticle(id); break;
                case 'gallery': props.onDeleteGalleryImage(id); break;
            }
        }
    };
    
    const navItems = [
        { name: 'Dashboard', icon: IconLayoutDashboard, view: 'dashboard' as View },
        { name: 'Struktur Pengurus', icon: IconUsers, view: 'team' as View },
        { name: 'Portofolio', icon: IconBriefcase, view: 'portfolio' as View },
        { name: 'Berita', icon: IconNewspaper, view: 'news' as View },
        { name: 'Galeri', icon: IconImage, view: 'gallery' as View },
        { name: 'Insights', icon: IconFileText, view: 'insights' as View },
    ];

    const renderContent = () => {
        const createTable = (title: string, headers: string[], data: any[], renderRow: (item: any) => JSX.Element, type: View) => (
            <div>
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-sans font-bold text-white">Kelola {title}</h2>
                    <button onClick={() => openModal(type)} className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold bg-primary text-white hover:opacity-90 transition-opacity">
                        <IconPlusCircle size={20} />
                        Tambah {title}
                    </button>
                </div>
                <div className="bg-background-card border border-border-color rounded-2xl overflow-hidden">
                   <table className="w-full text-sm text-left text-gray-400">
                       <thead className="text-xs text-gray-300 uppercase bg-background-body/50">
                           <tr>
                               {headers.map(h => <th key={h} scope="col" className="px-6 py-3">{h}</th>)}
                               <th scope="col" className="px-6 py-3 text-right">Aksi</th>
                           </tr>
                       </thead>
                       <tbody>
                           {data.map(renderRow)}
                       </tbody>
                   </table>
                </div>
            </div>
        );

        switch (view) {
            case 'team':
                return createTable('Struktur Pengurus', ['Nama', 'Jabatan'], props.teamMembers, (member: TeamMember) => (
                    <tr key={member.id} className="border-b border-border-color hover:bg-white/5">
                        <td className="px-6 py-4 font-medium text-white flex items-center gap-3">
                            <img src={member.imageUrl} alt={member.name} className="h-8 w-8 rounded-full object-cover" />
                            {member.name}
                        </td>
                        <td className="px-6 py-4">{member.title}</td>
                        <td className="px-6 py-4 text-right space-x-2">
                            <button onClick={() => openModal('team', member)} className="p-2 text-gray-400 hover:text-primary"><IconEdit size={16}/></button>
                            <button onClick={() => handleDelete('team', member.id)} className="p-2 text-gray-400 hover:text-red-500"><IconTrash2 size={16}/></button>
                        </td>
                    </tr>
                ), 'team');
            case 'insights':
                 return createTable('Insights', ['Judul', 'Kategori', 'Penulis'], props.insights, (insight: Insight) => (
                    <tr key={insight.id} className="border-b border-border-color hover:bg-white/5">
                        <td className="px-6 py-4 font-medium text-white">{insight.title}</td>
                        <td className="px-6 py-4">{insight.category}</td>
                        <td className="px-6 py-4">{insight.author}</td>
                        <td className="px-6 py-4 text-right space-x-2">
                            <button onClick={() => openModal('insights', insight)} className="p-2 text-gray-400 hover:text-primary"><IconEdit size={16}/></button>
                            <button onClick={() => handleDelete('insights', insight.id)} className="p-2 text-gray-400 hover:text-red-500"><IconTrash2 size={16}/></button>
                        </td>
                    </tr>
                 ), 'insights');
            case 'portfolio':
                return createTable('Portofolio', ['Judul', 'Kategori'], props.portfolioItems, (item: PortfolioItem) => (
                    <tr key={item.id} className="border-b border-border-color hover:bg-white/5">
                        <td className="px-6 py-4 font-medium text-white">{item.title}</td>
                        <td className="px-6 py-4">{item.category}</td>
                        <td className="px-6 py-4 text-right space-x-2">
                            <button onClick={() => openModal('portfolio', item)} className="p-2 text-gray-400 hover:text-primary"><IconEdit size={16}/></button>
                            <button onClick={() => handleDelete('portfolio', item.id)} className="p-2 text-gray-400 hover:text-red-500"><IconTrash2 size={16}/></button>
                        </td>
                    </tr>
                ), 'portfolio');
            case 'news':
                return createTable('Berita', ['Judul', 'Tanggal'], props.newsArticles, (article: NewsArticle) => (
                    <tr key={article.id} className="border-b border-border-color hover:bg-white/5">
                        <td className="px-6 py-4 font-medium text-white">{article.title}</td>
                        <td className="px-6 py-4">{article.date}</td>
                        <td className="px-6 py-4 text-right space-x-2">
                            <button onClick={() => openModal('news', article)} className="p-2 text-gray-400 hover:text-primary"><IconEdit size={16}/></button>
                            <button onClick={() => handleDelete('news', article.id)} className="p-2 text-gray-400 hover:text-red-500"><IconTrash2 size={16}/></button>
                        </td>
                    </tr>
                ), 'news');
            case 'gallery':
                return createTable('Galeri', ['Gambar', 'Keterangan', 'Kategori'], props.galleryImages, (image: GalleryImage) => (
                    <tr key={image.id} className="border-b border-border-color hover:bg-white/5">
                        <td className="px-6 py-4">
                             <img src={image.imageUrl} alt={image.caption} className="h-10 w-16 rounded-md object-cover" />
                        </td>
                        <td className="px-6 py-4 font-medium text-white">{image.caption}</td>
                        <td className="px-6 py-4">{image.category}</td>
                        <td className="px-6 py-4 text-right space-x-2">
                            <button onClick={() => openModal('gallery', image)} className="p-2 text-gray-400 hover:text-primary"><IconEdit size={16}/></button>
                            <button onClick={() => handleDelete('gallery', image.id)} className="p-2 text-gray-400 hover:text-red-500"><IconTrash2 size={16}/></button>
                        </td>
                    </tr>
                ), 'gallery');
            default:
                return (
                    <div>
                        <h2 className="text-3xl font-sans font-bold text-white">Selamat Datang, Admin!</h2>
                        <p className="mt-2 text-gray-400">Pilih menu dari sidebar untuk mulai mengelola konten website.</p>
                        <div className="mt-8 grid grid-cols-2 lg:grid-cols-3 gap-6">
                           <div className="bg-background-card p-6 rounded-2xl border border-border-color">
                               <h3 className="font-sans font-bold text-white text-lg">Total Pengurus</h3>
                               <p className="text-3xl font-sans font-extrabold text-primary mt-2">{props.teamMembers.length}</p>
                           </div>
                             <div className="bg-background-card p-6 rounded-2xl border border-border-color">
                               <h3 className="font-sans font-bold text-white text-lg">Total Portofolio</h3>
                               <p className="text-3xl font-sans font-extrabold text-primary mt-2">{props.portfolioItems.length}</p>
                           </div>
                           <div className="bg-background-card p-6 rounded-2xl border border-border-color">
                               <h3 className="font-sans font-bold text-white text-lg">Total Berita</h3>
                               <p className="text-3xl font-sans font-extrabold text-primary mt-2">{props.newsArticles.length}</p>
                           </div>
                        </div>
                    </div>
                );
        }
    };

    return (
        <div className="min-h-screen bg-background-body text-gray-300 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-background-card border-r border-border-color flex flex-col p-4">
                <div className="flex items-center mb-8 px-2">
                     <img src="https://i.ibb.co/s9FsQMwX/Whats-App-Image-2025-09-06-at-11-42-56-removebg-preview.png" alt="KHYI Logo" className="h-10"/>
                     <span className="ml-2 text-lg font-sans font-bold text-red-500">KHYI Admin</span>
                </div>
                <nav className="flex-grow">
                    <ul className="space-y-2">
                        {navItems.map(item => (
                            <li key={item.name}>
                                <button onClick={() => setView(item.view)} className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-colors ${view === item.view ? 'bg-primary text-white' : 'hover:bg-white/5 text-gray-300'}`}>
                                    <item.icon size={20} />
                                    <span className="font-semibold">{item.name}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>
                <div>
                     <button onClick={props.onLogout} className="w-full flex items-center gap-3 p-3 rounded-lg text-left transition-colors hover:bg-white/5 text-gray-300">
                        <IconLogOut size={20} />
                        <span className="font-semibold">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-y-auto">
                {renderContent()}
            </main>
            
            {/* Modal */}
            {isModalOpen && <AdminFormModal type={modalType!} item={editingItem} onClose={closeModal} {...props} />}
        </div>
    );
};

// Simplified props for the modal
type AdminFormModalProps = {
    type: View;
    item: any | null;
    onClose: () => void;
} & Omit<AdminDashboardPageProps, 'teamMembers' | 'insights' | 'portfolioItems' | 'newsArticles' | 'galleryImages' | 'onLogout'>;


const AdminFormModal: React.FC<AdminFormModalProps> = ({ type, item, onClose, ...props }) => {
    
    const isEditMode = item !== null;
    const [formData, setFormData] = useState(() => {
        const initialData: { [key: string]: any } = {};
        if (isEditMode) return item;

        switch(type) {
            case 'team': return { name: '', title: '', imageUrl: '' };
            case 'insights': return { category: '', title: '', author: '', authorImage: '', fullText: '' };
            case 'portfolio': return { category: '', title: '', description: '', challenge: '', solution: '', result: '' };
            case 'news': return { title: '', date: '', imageUrl: '', excerpt: '', fullContent: '' };
            case 'gallery': return { imageUrl: '', caption: '', category: 'Kegiatan Kantor' };
            default: return {};
        }
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        switch(type) {
            case 'team':
                isEditMode ? props.onUpdateTeamMember(formData) : props.onAddTeamMember(formData);
                break;
            case 'insights':
                isEditMode ? props.onUpdateInsight(formData) : props.onAddInsight(formData);
                break;
            case 'portfolio':
                isEditMode ? props.onUpdatePortfolioItem(formData) : props.onAddPortfolioItem(formData);
                break;
            case 'news':
                 isEditMode ? props.onUpdateNewsArticle(formData) : props.onAddNewsArticle(formData);
                 break;
            case 'gallery':
                isEditMode ? props.onUpdateGalleryImage(formData) : props.onAddGalleryImage(formData);
                break;
        }
        onClose();
    };
    
    const getFields = () => {
        switch(type) {
            case 'team': return [
                { name: 'name', label: 'Nama', type: 'text' },
                { name: 'title', label: 'Jabatan', type: 'text' },
                { name: 'imageUrl', label: 'URL Gambar', type: 'text' },
            ];
            case 'insights': return [
                { name: 'title', label: 'Judul', type: 'text' },
                { name: 'category', label: 'Kategori', type: 'text' },
                { name: 'author', label: 'Penulis', type: 'text' },
                { name: 'authorImage', label: 'URL Gambar Penulis', type: 'text' },
                { name: 'fullText', label: 'Teks Lengkap', type: 'textarea' },
            ];
            case 'portfolio': return [
                { name: 'title', label: 'Judul', type: 'text' },
                { name: 'category', label: 'Kategori', type: 'text' },
                { name: 'description', label: 'Deskripsi Singkat', type: 'textarea' },
                { name: 'challenge', label: 'Tantangan', type: 'textarea' },
                { name: 'solution', label: 'Solusi', type: 'textarea' },
                { name: 'result', label: 'Hasil', type: 'textarea' },
            ];
            case 'news': return [
                { name: 'title', label: 'Judul', type: 'text' },
                { name: 'date', label: 'Tanggal', type: 'text', placeholder: 'e.g., 1 Januari 2024' },
                { name: 'imageUrl', label: 'URL Gambar', type: 'text' },
                { name: 'excerpt', label: 'Kutipan Singkat', type: 'textarea' },
                { name: 'fullContent', label: 'Konten Lengkap', type: 'textarea' },
            ];
             case 'gallery': return [
                { name: 'imageUrl', label: 'URL Gambar', type: 'text' },
                { name: 'caption', label: 'Keterangan', type: 'text' },
                { name: 'category', label: 'Kategori', type: 'select', options: ['Kegiatan Kantor', 'Seminar', 'Acara Sosial'] },
            ];
            default: return [];
        }
    };
    const fields = getFields();
    
    const titleMap = {
        'dashboard': 'Dashboard',
        'team': 'Anggota Tim',
        'insights': 'Insight',
        'portfolio': 'Portofolio',
        'news': 'Artikel Berita',
        'gallery': 'Gambar Galeri',
    };
    
    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <div className="bg-background-card rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col border border-border-color">
                <div className="p-6 border-b border-border-color flex justify-between items-center">
                    <h2 className="text-xl font-sans font-bold text-white">{isEditMode ? 'Edit' : 'Tambah'} {titleMap[type!]}</h2>
                    <button onClick={onClose} className="p-2 text-gray-500 hover:text-white"><IconX size={24} /></button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
                    {fields.map(field => (
                        <div key={field.name}>
                            <label htmlFor={field.name} className="block text-sm font-semibold text-gray-400 mb-2">{field.label}</label>
                            {field.type === 'textarea' ? (
                                <textarea id={field.name} name={field.name} value={(formData as any)[field.name]} onChange={handleChange} rows={5} required className="w-full px-4 py-3 bg-background-body border border-border-color rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-white"></textarea>
                            ) : field.type === 'select' ? (
                                <select id={field.name} name={field.name} value={(formData as any)[field.name]} onChange={handleChange} required className="w-full px-4 py-3 border border-border-color rounded-xl focus:outline-none focus:ring-2 focus:ring-primary appearance-none bg-background-body text-white bg-no-repeat bg-right-4" style={{backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`}}>
                                    {field.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                </select>
                            ) : (
                                <input type={field.type} id={field.name} name={field.name} value={(formData as any)[field.name]} onChange={handleChange} placeholder={field.placeholder} required className="w-full px-4 py-3 bg-background-body border border-border-color rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-white" />
                            )}
                        </div>
                    ))}
                    <div className="pt-4 flex justify-end gap-3">
                        <button type="button" onClick={onClose} className="px-5 py-2 rounded-lg font-semibold bg-background-body border border-border-color text-gray-300 hover:bg-white/5">Batal</button>
                        <button type="submit" className="px-5 py-2 rounded-lg font-semibold bg-primary text-white hover:opacity-90">{isEditMode ? 'Simpan Perubahan' : 'Tambah'}</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AdminDashboardPage;