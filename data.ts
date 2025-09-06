// Fix: Import Insight and PortfolioItem types
import { type NavItem, type PracticeArea, type TeamMember, type Insight, type PortfolioItem, type NewsArticle, type GalleryImage } from './types';
import { 
    IconFileText, 
    IconHandshake, 
    IconUsers, 
    IconLightbulb, 
    IconGavel, 
    IconScale, 
    IconShieldCheck, 
    IconLandmark,
    IconDatabaseZap,
    IconBriefcase
} from './components/icons';

export const navItems: NavItem[] = [
  { name: 'Layanan', href: 'layanan' },
  { name: 'Struktur Pengurus', href: '#tim' },
  { name: 'Portofolio', href: '#portofolio' },
  { name: 'Berita', href: '#berita' },
  { name: 'Galeri', href: '#galeri' },
  { name: 'Insight', href: '#insight' },
  { name: 'Hubungi Kami', href: '#hubungi-kami' },
];

export const practiceAreaLinks: NavItem[] = [
    { name: 'Hukum Korporasi', href: 'layanan/hukum-korporasi' },
    { name: 'Litigasi', href: 'layanan/litigasi-penyelesaian-sengketa' },
    { name: 'Ketenagakerjaan', href: 'layanan/ketenagakerjaan' },
    { name: 'Kekayaan Intelektual', href: 'layanan/kekayaan-intelektual' },
];

// Fix: Add and export insights data
export const insights: Insight[] = [
  {
    id: 1,
    category: 'Hukum Korporasi',
    title: 'Pentingnya Uji Tuntas (Due Diligence) dalam Transaksi Merger dan Akuisisi',
    author: 'IRAWAN SUKMA, SH.',
    authorImage: 'https://i.ibb.co/DPbx07qJ/Whats-App-Image-2025-09-01-at-17-34-07.jpg',
    href: '#',
    fullText: 'Uji tuntas hukum atau due diligence adalah proses investigasi yang krusial sebelum melakukan transaksi besar seperti merger dan akuisisi. Proses ini bertujuan untuk mengidentifikasi potensi risiko hukum, kewajiban tersembunyi, dan memastikan kepatuhan perusahaan target terhadap peraturan yang berlaku. Mengabaikan due diligence dapat mengakibatkan kerugian finansial yang signifikan dan sengketa hukum di kemudian hari. Artikel ini akan membahas langkah-langkah kunci dalam melakukan due diligence yang efektif dan bagaimana hal tersebut dapat melindungi investasi Anda.'
  },
  {
    id: 2,
    category: 'Ketenagakerjaan',
    title: 'Navigasi Aturan PHK Pasca Terbitnya Perppu Cipta Kerja',
    author: 'HENDRO EKO PRASETYO, SH., MKn.',
    authorImage: 'https://i.ibb.co/C39DWpTn/Whats-App-Image-2025-09-01-at-17-34-36.jpg',
    href: '#',
    fullText: 'Peraturan Pemerintah Pengganti Undang-Undang (Perppu) Nomor 2 Tahun 2022 tentang Cipta Kerja membawa perubahan signifikan dalam hukum ketenagakerjaan, termasuk prosedur Pemutusan Hubungan Kerja (PHK). Pengusaha perlu memahami alasan-alasan PHK yang sah, perhitungan pesangon, dan proses penyelesaian perselisihan yang baru. Kesalahan dalam prosedur dapat berakibat pada gugatan di Pengadilan Hubungan Industrial. Insight ini memberikan panduan praktis bagi departemen HR dan manajemen untuk memastikan proses PHK yang sesuai dengan regulasi terkini.'
  },
  {
    id: 3,
    category: 'Kekayaan Intelektual',
    title: 'Melindungi Merek Dagang di Era Digital: Tantangan dan Strategi',
    author: 'Elizabeth Diah Ayu A., SH',
    authorImage: 'https://i.ibb.co/Z6Z22jbg/Whats-App-Image-2025-09-01-at-17-35-19.jpg',
    href: '#',
    fullText: 'Di dunia digital, merek dagang rentan terhadap penyalahgunaan, seperti cybersquatting pada nama domain atau pelanggaran di media sosial dan marketplace. Perlindungan merek tidak lagi cukup hanya dengan pendaftaran di DJKI. Diperlukan strategi proaktif yang mencakup pemantauan online, penegakan hukum digital, dan pemanfaatan mekanisme sengketa yang tersedia di platform online. Kami akan mengulas cara membangun benteng pertahanan yang kuat untuk aset merek Anda di ranah digital.'
  },
  {
    id: 4,
    category: 'Perlindungan Data',
    title: 'Kewajiban Pengendali Data Pribadi Menurut UU PDP Indonesia',
    author: 'Andre .H.M.S.H',
    authorImage: 'https://i.ibb.co/b5Bs9JJS/Whats-App-Image-2025-09-06-at-15-25-56.jpg',
    href: '#',
    fullText: 'Undang-Undang Pelindungan Data Pribadi (UU PDP) telah menetapkan serangkaian kewajiban yang harus dipatuhi oleh setiap organisasi yang memproses data pribadi di Indonesia. Kewajiban ini mencakup perolehan persetujuan yang sah, penerapan keamanan data yang memadai, pemberitahuan jika terjadi kebocoran data, dan penghormatan terhadap hak-hak subjek data. Kegagalan untuk mematuhi dapat berujung pada sanksi administratif yang berat. Artikel ini merinci kewajiban-kewajiban utama yang perlu menjadi prioritas bagi bisnis Anda.'
  }
];

// Fix: Add and export portfolioItems data
export const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    category: 'Merger & Akuisisi',
    title: 'Pendampingan Akuisisi Strategis Perusahaan Teknologi',
    description: 'Mewakili klien, sebuah perusahaan modal ventura terkemuka, dalam akuisisi startup logistik senilai $50 juta.',
    challenge: 'Klien kami, sebuah perusahaan modal ventura, menghadapi tantangan untuk mengakuisisi startup logistik dengan cepat tanpa mengabaikan potensi risiko hukum dan finansial yang tersembunyi. Proses ini membutuhkan kecepatan tinggi untuk mengungguli investor lain, namun juga ketelitian mendalam untuk memastikan valuasi yang adil dan struktur transaksi yang aman.',
    solution: 'Tim KHYI membentuk tim khusus yang bekerja secara paralel. Kami melakukan uji tuntas (due diligence) yang dipercepat namun tetap komprehensif, mencakup aspek korporat, ketenagakerjaan, kekayaan intelektual, dan kontrak-kontrak material. Kami juga merancang struktur akuisisi yang efisien dari segi pajak dan memberikan nasihat strategis selama negosiasi klausul-klausul penting dalam perjanjian jual beli saham.',
    result: 'Transaksi akuisisi senilai $50 juta berhasil diselesaikan dalam waktu 6 minggu, memenuhi target waktu klien. Klien kami berhasil mengamankan aset strategis tanpa menghadapi kewajiban tersembunyi pasca-akuisisi, memungkinkan integrasi yang mulus dan realisasi sinergi bisnis yang cepat.'
  },
  {
    id: 2,
    category: 'Litigasi Komersial',
    title: 'Memenangkan Sengketa Wanprestasi Kontrak Konstruksi',
    description: 'Berhasil mempertahankan klien, sebuah kontraktor nasional, dari gugatan wanprestasi senilai Rp 200 Miliar terkait proyek pembangunan infrastruktur.',
    challenge: 'Klien kami, sebuah perusahaan konstruksi besar, digugat atas tuduhan wanprestasi terkait keterlambatan penyelesaian proyek infrastruktur vital. Gugatan tersebut tidak hanya mengancam finansial perusahaan tetapi juga reputasinya di industri.',
    solution: 'Tim litigasi kami melakukan investigasi mendalam dan menemukan bukti kuat bahwa keterlambatan disebabkan oleh faktor-faktor di luar kendali klien (force majeure) dan perubahan lingkup pekerjaan yang diminta oleh pemilik proyek. Kami menyusun strategi pembelaan yang solid, menghadirkan saksi ahli, dan menyajikan argumen tandingan yang persuasif di pengadilan.',
    result: 'Pengadilan menolak seluruh gugatan terhadap klien kami. Putusan ini tidak hanya menyelamatkan perusahaan dari kerugian finansial sebesar Rp 200 Miliar, tetapi juga memperkuat posisi tawar klien dalam negosiasi kontrak di masa depan dan mempertahankan reputasi baiknya.'
  },
  {
    id: 3,
    category: 'Kekayaan Intelektual',
    title: 'Penegakan Hukum Merek Dagang Terhadap Produk Palsu',
    description: 'Mewakili merek fashion internasional dalam serangkaian tindakan hukum terhadap peredaran produk palsu di platform e-commerce besar.',
    challenge: 'Sebuah merek fashion mewah internasional mengalami kerugian signifikan akibat maraknya penjualan produk palsu di berbagai platform e-commerce di Indonesia, yang merusak citra merek dan membingungkan konsumen.',
    solution: 'Kami meluncurkan kampanye penegakan hukum multi-cabang. Ini termasuk mengirimkan somasi (cease and desist letters), bekerja sama dengan platform e-commerce untuk menurunkan (takedown) ribuan daftar produk ilegal, dan mengajukan gugatan pelanggaran merek dagang terhadap distributor utama barang palsu.',
    result: 'Lebih dari 500 toko online ilegal berhasil ditutup. Pengadilan mengeluarkan putusan yang memenangkan klien kami, memberikan ganti rugi dan perintah penghentian permanen terhadap para pelanggar. Kampanye ini secara signifikan mengurangi peredaran produk palsu dan mengirimkan pesan kuat ke pasar.'
  },
  {
    id: 4,
    category: 'Restrukturisasi & PHK',
    title: 'Nasihat Hukum untuk Restrukturisasi Perusahaan Ritel',
    description: 'Memberikan panduan kepada perusahaan ritel multinasional dalam proses restrukturisasi yang melibatkan efisiensi dan PHK terhadap 500+ karyawan.',
    challenge: 'Akibat perubahan pasar, klien kami, sebuah perusahaan ritel multinasional, harus melakukan restrukturisasi besar-besaran yang berdampak pada lebih dari 500 karyawan di seluruh Indonesia. Proses ini sangat sensitif dan berisiko tinggi menimbulkan sengketa hubungan industrial.',
    solution: 'Kami merancang dan mengawasi seluruh proses hukum dari awal hingga akhir. Ini termasuk memastikan kriteria efisiensi yang sah, merumuskan paket pesangon yang sesuai dengan (bahkan melebihi) peraturan, melakukan negosiasi dengan serikat pekerja, dan menyiapkan semua dokumentasi hukum untuk memastikan proses PHK berjalan sesuai dengan UU Ketenagakerjaan.',
    result: 'Proses restrukturisasi selesai dengan lancar, tepat waktu, dan dengan jumlah sengketa di Pengadilan Hubungan Industrial yang sangat minim (kurang dari 1% dari total karyawan terdampak). Klien berhasil mencapai tujuan efisiensi bisnisnya sambil tetap menjaga citra positif sebagai perusahaan yang bertanggung jawab.'
  },
  {
    id: 5,
    category: 'Pendanaan Startup',
    title: 'Pendampingan Pendanaan Seri-A untuk Startup Fintech',
    description: 'Membantu startup fintech dalam mengamankan pendanaan Seri-A sebesar $15 juta dari investor internasional.',
    challenge: 'Sebuah startup fintech yang sedang berkembang pesat membutuhkan pendanaan Seri-A untuk ekspansi. Mereka harus menavigasi proses uji tuntas yang ketat dari investor asing dan memastikan struktur investasi sesuai dengan regulasi OJK dan Bank Indonesia.',
    solution: 'Kami bertindak sebagai penasihat hukum utama bagi startup. Peran kami meliputi persiapan ruang data (data room) untuk uji tuntas, meninjau dan menegosiasikan term sheet, menyusun perjanjian pemegang saham (shareholders\' agreement) dan perjanjian langganan saham (subscription agreement), serta memastikan seluruh struktur transaksi patuh terhadap peraturan fintech yang berlaku.',
    result: 'Startup berhasil menutup putaran pendanaan Seri-A senilai $15 juta dengan valuasi yang menguntungkan. Struktur hukum yang kami bangun memberikan fondasi yang kuat untuk pertumbuhan di masa depan dan hubungan yang jelas antara pendiri dan investor.'
  },
  {
    id: 6,
    category: 'Kepatuhan Regulasi',
    title: 'Implementasi Kepatuhan UU Perlindungan Data Pribadi (PDP)',
    description: 'Melakukan audit dan implementasi kepatuhan UU PDP untuk sebuah perusahaan asuransi terkemuka.',
    challenge: 'Dengan berlakunya UU Pelindungan Data Pribadi (PDP) yang baru, sebuah perusahaan asuransi besar harus segera memastikan bahwa seluruh operasional mereka yang melibatkan data nasabah telah sepenuhnya patuh untuk menghindari sanksi yang berat.',
    solution: 'Tim kami melakukan audit kepatuhan (gap analysis) secara menyeluruh. Berdasarkan temuan, kami membantu klien menyusun ulang kebijakan privasi mereka, merancang SOP internal untuk pemrosesan data, membuat mekanisme persetujuan dari nasabah, dan memberikan pelatihan intensif kepada karyawan kunci mengenai kewajiban berdasarkan UU PDP.',
    result: 'Klien berhasil mencapai tingkat kepatuhan yang tinggi terhadap UU PDP sebelum batas waktu yang ditentukan. Kerangka kerja tata kelola data yang baru tidak hanya memitigasi risiko hukum, tetapi juga meningkatkan kepercayaan nasabah terhadap cara perusahaan menangani data sensitif mereka.'
  }
];


export const teamMembersData: TeamMember[] = [
  {
    id: 1,
    name: 'KRA. DWI INDROTITO CAHYONO, SH., MM.',
    title: 'Presiden Direktur KHYI',
    imageUrl: 'https://i.ibb.co/FLNb5Qng/Whats-App-Image-2025-09-01-at-17-26-42.jpg',
  },
  {
    id: 2,
    name: 'IRAWAN SUKMA, SH.',
    title: 'Direktur Pekara',
    imageUrl: 'https://i.ibb.co/DPbx07qJ/Whats-App-Image-2025-09-01-at-17-34-07.jpg',
  },
  {
    id: 3,
    name: 'HENDRO EKO PRASETYO, SH., MKn.',
    title: 'Wakil Direktur KHYI',
    imageUrl: 'https://i.ibb.co/C39DWpTn/Whats-App-Image-2025-09-01-at-17-34-36.jpg',
  },
  {
    id: 4,
    name: 'Herdia Kumalawati, SH.',
    title: 'Komisaris KHYI',
    imageUrl: 'https://i.ibb.co/bj7zDzx3/Whats-App-Image-2025-09-01-at-17-34-59.jpg',
  },
  {
    id: 5,
    name: 'Elizabeth Diah Ayu A., SH',
    title: 'Bendahara KHYI',
    imageUrl: 'https://i.ibb.co/Z6Z22jbg/Whats-App-Image-2025-09-01-at-17-35-19.jpg',
  },
  {
    id: 6,
    name: 'Andre .H.M.S.H',
    title: 'Direktur KHYI SIDOARJO',
    imageUrl: 'https://i.ibb.co/b5Bs9JJS/Whats-App-Image-2025-09-06-at-15-25-56.jpg',
  }
];

export const newsArticlesData: NewsArticle[] = [
    {
        id: 1,
        title: "KHYI Law Firm Meresmikan Kantor Cabang Baru di Sidoarjo",
        date: "15 Oktober 2023",
        imageUrl: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2832&auto=format&fit=crop",
        excerpt: "Untuk mendekatkan layanan hukum premium kepada para pelaku bisnis di Jawa Timur, KHYI Law Firm dengan bangga meresmikan kantor cabang baru kami di Sidoarjo...",
        fullContent: "Sebagai bagian dari komitmen kami untuk memperluas jangkauan dan memberikan akses yang lebih mudah terhadap layanan hukum berkualitas, KHYI Law Firm secara resmi membuka kantor cabang baru di Sidoarjo. Acara peresmian yang dihadiri oleh para klien, mitra bisnis, dan tokoh masyarakat ini menandai langkah strategis KHYI dalam mendukung ekosistem bisnis yang berkembang pesat di wilayah industri Jawa Timur. Kantor baru ini akan menawarkan spektrum layanan penuh, mulai dari hukum korporasi hingga penyelesaian sengketa, dengan tim pengacara yang berdedikasi dan berpengalaman."
    },
    {
        id: 2,
        title: "Managing Partner KHYI Menjadi Pembicara di Seminar Nasional Hukum Digital",
        date: "2 November 2023",
        imageUrl: "https://images.unsplash.com/photo-1551822253-678d951d64aa?q=80&w=2670&auto=format&fit=crop",
        excerpt: "Presiden Direktur kami, KRA. DWI INDROTITO CAHYONO, SH., MM., diundang sebagai pembicara utama dalam Seminar Nasional tentang 'Tantangan Hukum di Era Ekonomi Digital'...",
        fullContent: "Dalam acara yang diselenggarakan oleh Asosiasi Praktisi Hukum Digital Indonesia, KRA. DWI INDROTITO CAHYONO, SH., MM., membagikan wawasannya mengenai perlindungan data pribadi, sengketa kekayaan intelektual di platform online, dan kerangka regulasi untuk startup teknologi. Beliau menekankan pentingnya bagi perusahaan untuk mengadopsi pendekatan proaktif dalam kepatuhan hukum digital untuk memitigasi risiko dan membangun kepercayaan konsumen. Partisipasi ini menegaskan posisi KHYI sebagai firma hukum yang berada di garis depan dalam isu-isu hukum teknologi."
    }
];

export const galleryImagesData: GalleryImage[] = [
    { id: 1, imageUrl: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=2670&auto=format&fit=crop', caption: 'Diskusi tim mingguan untuk membahas strategi kasus.', category: 'Kegiatan Kantor' },
    { id: 2, imageUrl: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2670&auto=format&fit=crop', caption: 'Sesi pelatihan internal mengenai UU Perlindungan Data Pribadi.', category: 'Kegiatan Kantor' },
    { id: 3, imageUrl: 'https://images.unsplash.com/photo-1573496773905-f5b17e76b254?q=80&w=2669&auto=format&fit=crop', caption: 'Partner kami memberikan paparan di seminar hukum properti.', category: 'Seminar' },
    { id: 4, imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2670&auto=format&fit=crop', caption: 'Workshop tentang negosiasi kontrak untuk klien startup.', category: 'Seminar' },
    { id: 5, imageUrl: 'https://images.unsplash.com/photo-1590650213764-326b18501e03?q=80&w=2670&auto=format&fit=crop', caption: 'Perayaan ulang tahun firma bersama seluruh tim.', category: 'Acara Sosial' },
    { id: 6, imageUrl: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2670&auto=format&fit=crop', caption: 'Kegiatan bakti sosial di panti asuhan terdekat.', category: 'Acara Sosial' }
];

export const practiceAreasData: PracticeArea[] = [
  { 
    title: 'Hukum Korporasi', 
    slug: 'hukum-korporasi',
    description: 'Panduan hukum strategis untuk setiap siklus hidup perusahaan, dari pendirian hingga transaksi M&A yang kompleks.', 
    intro: 'Dalam lanskap bisnis yang dinamis, kepatuhan dan strategi hukum korporat yang solid adalah fondasi bagi pertumbuhan berkelanjutan. Tim kami menyediakan nasihat hukum yang komprehensif dan berorientasi bisnis, memastikan setiap langkah korporat Anda, mulai dari pembentukan hingga transaksi transformasional, dilandasi oleh kerangka hukum yang kuat dan dirancang untuk memitigasi risiko serta memaksimalkan peluang.',
    subServices: [
        { icon: IconLandmark, title: 'Pendirian Perusahaan & Perizinan', description: 'Membantu proses pendirian PT, PMA, dan badan usaha lainnya, serta pengurusan perizinan yang relevan.' },
        { icon: IconHandshake, title: 'Merger & Akuisisi (M&A)', description: 'Memberikan pendampingan menyeluruh dalam transaksi M&A, termasuk uji tuntas, negosiasi, dan penyusunan dokumen.' },
        { icon: IconFileText, title: 'Penyusunan Kontrak Komersial', description: 'Merancang dan meninjau berbagai perjanjian bisnis untuk melindungi kepentingan komersial Anda.' },
        { icon: IconShieldCheck, title: 'Kepatuhan & Tata Kelola Perusahaan', description: 'Memastikan perusahaan Anda mematuhi regulasi yang berlaku dan menerapkan praktik GCG (Good Corporate Governance).'},
    ],
    keyBenefits: [
        'Pendekatan Berorientasi Bisnis',
        'Keahlian Transaksi Kompleks',
        'Mitigasi Risiko Proaktif',
        'Jaringan Luas di Pemerintahan',
    ],
  },
  { 
    title: 'Litigasi & Penyelesaian Sengketa',
    slug: 'litigasi-penyelesaian-sengketa',
    description: 'Representasi hukum yang kuat dan strategis di pengadilan, arbitrase, dan mediasi untuk melindungi kepentingan Anda.',
    intro: 'Ketika sengketa tidak dapat dihindari, Anda memerlukan tim litigasi yang tidak hanya memahami hukum, tetapi juga seni advokasi dan strategi. Kami mewakili klien dalam berbagai sengketa komersial, perdata, dan pidana dengan pendekatan yang tegas dan terukur. Tujuan kami adalah mencapai resolusi yang paling menguntungkan, baik melalui proses pengadilan yang ketat maupun melalui jalur alternatif seperti arbitrase dan mediasi yang efisien.',
    subServices: [
        { icon: IconGavel, title: 'Sengketa Komersial & Perdata', description: 'Mewakili klien dalam sengketa wanprestasi, perbuatan melawan hukum, dan sengketa bisnis lainnya.' },
        { icon: IconScale, title: 'Arbitrase & Mediasi', description: 'Menyediakan representasi dalam forum penyelesaian sengketa alternatif, baik domestik maupun internasional.' },
        { icon: IconBriefcase, title: 'Sengketa Ketenagakerjaan', description: 'Menangani perselisihan hubungan industrial, PHK, dan sengketa ketenagakerjaan lainnya di pengadilan.' },
        { icon: IconShieldCheck, title: 'Hukum Pidana Korporasi', description: 'Memberikan pembelaan dan nasihat terkait investigasi dan tuntutan pidana terhadap korporasi atau manajemen.' },
    ],
    keyBenefits: [
        'Strategi Litigasi yang Teruji',
        'Advokasi yang Persuasif',
        'Keahlian Arbitrase Internasional',
        'Fokus pada Resolusi Efisien',
    ],
   },
  { 
    title: 'Ketenagakerjaan', 
    slug: 'ketenagakerjaan',
    description: 'Solusi praktis untuk menavigasi kompleksitas hukum ketenagakerjaan dan hubungan industrial di Indonesia.',
    intro: 'Hubungan antara pemberi kerja dan pekerja diatur oleh kerangka hukum yang kompleks dan terus berkembang. Kami membantu perusahaan mengelola sumber daya manusia mereka secara efektif dan patuh hukum. Dari penyusunan dokumen kerja yang fundamental hingga penanganan perselisihan yang sensitif, kami memberikan solusi praktis yang menyeimbangkan kebutuhan bisnis dengan kewajiban hukum.',
    subServices: [
        { icon: IconFileText, title: 'Penyusunan Perjanjian Kerja & PP/PKB', description: 'Menyusun Perjanjian Kerja (PKWT/PKWTT), Peraturan Perusahaan (PP), dan Perjanjian Kerja Bersama (PKB).' },
        { icon: IconUsers, title: 'Penanganan Perselisihan Hubungan Industrial', description: 'Memberikan pendampingan dalam proses bipartit, mediasi, hingga litigasi di Pengadilan Hubungan Industrial (PHI).'},
        { icon: IconBriefcase, title: 'Restrukturisasi & PHK', description: 'Memberikan nasihat hukum mengenai proses efisiensi, reorganisasi, dan pemutusan hubungan kerja (PHK) massal.' },
        { icon: IconShieldCheck, title: 'Izin Tenaga Kerja Asing (TKA)', description: 'Membantu pengurusan RPTKA, Notifikasi, dan dokumen keimigrasian lainnya untuk tenaga kerja asing.' },
    ],
    keyBenefits: [
        'Nasihat yang Praktis & Aplikatif',
        'Pengalaman Mediasi yang Luas',
        'Update Regulasi Terkini',
        'Manajemen Risiko SDM',
    ],
  },
  { 
    title: 'Kekayaan Intelektual',
    slug: 'kekayaan-intelektual',
    description: 'Perlindungan komprehensif untuk aset tak berwujud Anda, dari merek dagang hingga paten di era digital.',
    intro: 'Di ekonomi berbasis pengetahuan, aset kekayaan intelektual (KI) sering kali menjadi aset paling berharga bagi sebuah perusahaan. Tim kami berdedikasi untuk membantu Anda melindungi, mengelola, dan mengkomersialkan aset KI Anda. Kami menyediakan spektrum layanan penuh, mulai dari pendaftaran dan penegakan hukum hingga penyusunan perjanjian lisensi dan strategi KI yang selaras dengan tujuan bisnis Anda.',
    subServices: [
        { icon: IconLightbulb, title: 'Pendaftaran Merek, Paten, & Hak Cipta', description: 'Mengelola seluruh proses pendaftaran KI Anda di Direktorat Jenderal Kekayaan Intelektual (DJKI).' },
        { icon: IconGavel, title: 'Penegakan Hukum & Sengketa KI', description: 'Mengambil tindakan hukum terhadap pelanggaran, termasuk somasi, litigasi perdata, dan laporan pidana.' },
        { icon: IconHandshake, title: 'Lisensi & Waralaba (Franchise)', description: 'Menyusun dan menegosiasikan perjanjian lisensi, waralaba, dan transfer teknologi untuk monetisasi KI Anda.' },
        { icon: IconShieldCheck, title: 'Audit & Uji Tuntas KI', description: 'Melakukan audit aset KI sebagai bagian dari transaksi korporat atau untuk manajemen internal.' },
    ],
    keyBenefits: [
        'Strategi Perlindungan Holistik',
        'Keahlian di Ekonomi Digital',
        'Penegakan Hukum yang Tegas',
        'Pendekatan Komersialisasi Aset',
    ],
  },
  { 
    title: 'Properti & Real Estate',
    slug: 'properti-real-estate',
    description: 'Pendampingan hukum untuk setiap tahap transaksi dan pengembangan properti, dari akuisisi lahan hingga penyelesaian sengketa.',
    intro: 'Transaksi properti dan real estate melibatkan investasi yang signifikan dan risiko hukum yang kompleks. Kami menyediakan pendampingan hukum yang teliti untuk pengembang, investor, dan pemilik properti. Layanan kami mencakup seluruh siklus hidup aset real estate, memastikan bahwa setiap aspek, mulai dari legalitas tanah hingga perjanjian konstruksi, ditangani dengan cermat untuk melindungi investasi Anda.',
    subServices: [
        { icon: IconLandmark, title: 'Akuisisi & Divestasi Properti', description: 'Melakukan uji tuntas hukum atas tanah dan properti, serta membantu proses transaksi jual beli.' },
        { icon: IconFileText, title: 'Pengembangan Properti & Konstruksi', description: 'Menyusun perjanjian terkait konstruksi, pengelolaan properti, dan perjanjian dengan penyewa (tenant).'},
        { icon: IconGavel, title: 'Sengketa Pertanahan', description: 'Mewakili klien dalam sengketa kepemilikan tanah, sengketa sewa-menyewa, dan masalah pertanahan lainnya.' },
        { icon: IconShieldCheck, title: 'Perizinan & Zonasi', description: 'Membantu dalam pengurusan Izin Mendirikan Bangunan (IMB/PBG) dan perizinan terkait lainnya.' },
    ],
    keyBenefits: [
        'Uji Tuntas yang Mendalam',
        'Pemahaman Regulasi Lokal',
        'Struktur Transaksi yang Aman',
        'Penyelesaian Sengketa Efektif',
    ],
  },
  { 
    title: 'Perlindungan Data & Privasi',
    slug: 'perlindungan-data-privasi',
    description: 'Membantu bisnis Anda mematuhi UU PDP, melindungi data pelanggan, dan membangun kepercayaan di era digital.',
    intro: 'Kepatuhan terhadap regulasi perlindungan data dan privasi bukan lagi sekadar kewajiban hukum, melainkan sebuah keunggulan kompetitif. Kami membantu organisasi menavigasi lanskap regulasi data yang kompleks, khususnya UU Pelindungan Data Pribadi (PDP). Pendekatan kami bersifat proaktif, berfokus pada pembangunan kerangka kerja tata kelola data yang kuat untuk memitigasi risiko, menghindari sanksi, dan memperkuat kepercayaan pelanggan.',
    subServices: [
        { icon: IconDatabaseZap, title: 'Audit Kepatuhan UU PDP', description: 'Menganalisis kesenjangan (gap analysis) antara praktik Anda saat ini dengan kewajiban berdasarkan UU PDP.' },
        { icon: IconFileText, title: 'Penyusunan Kebijakan & Pemberitahuan Privasi', description: 'Merancang dokumen internal dan eksternal yang diperlukan untuk kepatuhan, seperti kebijakan privasi dan SOP.' },
        { icon: IconShieldCheck, title: 'Manajemen Insiden Kebocoran Data', description: 'Memberikan respons hukum yang cepat dan strategis jika terjadi insiden kebocoran data pribadi.' },
        { icon: IconUsers, title: 'Pelatihan & Peningkatan Kesadaran', description: 'Menyediakan pelatihan bagi karyawan Anda mengenai prinsip-prinsip perlindungan data dan privasi.' },
    ],
    keyBenefits: [
        'Pemahaman Mendalam UU PDP',
        'Pendekatan Berbasis Risiko',
        'Solusi Praktis & Terintegrasi',
        'Manajemen Krisis yang Responsif',
    ],
   },
];