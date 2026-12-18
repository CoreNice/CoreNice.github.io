export const personal = {
  name: 'Justin Virya Rusly',
  location: {
    en: 'West Jakarta, Indonesia',
    id: 'Jakarta Barat, Indonesia',
  },
  email: 'justinviryarusly@gmail.com',
  phoneDisplay: '+62 877-7812-9881',
  phoneLink: '+6287778129881',
  github: 'https://github.com/CoreNice/',
  linkedin: 'https://www.linkedin.com/in/justin-virya-rusly-49b99a451/',
  profileImage: '/images/foto-profesional.jpg',
}

export const roles = [
  'Full-Stack Engineering',
  'Backend Engineering',
  'Frontend Engineering',
  'Software Development',
  'Software Engineering',
]

const tech = (name, slug = '') => ({ name, slug })

export const allSkills = [
  tech('JavaScript', 'javascript'),
  tech('TypeScript', 'typescript'),
  tech('PHP', 'php'),
  tech('Java', 'java'),
  tech('Python', 'python'),
  tech('C++', 'cplusplus'),
  tech('Next.js', 'nextdotjs'),
  tech('Node.js', 'nodedotjs'),
  tech('Express.js', 'express'),
  tech('Laravel', 'laravel'),
  tech('Flutter', 'flutter'),
  tech('MongoDB', 'mongodb'),
  tech('PostgreSQL', 'postgresql'),
  tech('React', 'react'),
  tech('HTML5', 'html5'),
  tech('CSS3', 'css3'),
  tech('Vue', 'vuedotjs'),
  tech('Pandas', 'pandas'),
  tech('NumPy', 'numpy'),
  tech('Matplotlib', 'matplotlib'),
  tech('Scikit-learn', 'scikitlearn'),
  tech('Gradio', 'gradio'),
  tech('SciPy', 'scipy'),
  tech('PyTorch', 'pytorch'),
  tech('TensorFlow', 'tensorflow'),
  tech('Keras', 'keras'),
  tech('Axios', 'axios'),
  tech('JWT', 'jsonwebtokens'),
  tech('Eloquent ORM', 'laravel'),
  tech('TanStack Query', 'tanstack'),
  tech('Bootstrap', 'bootstrap'),
  tech('Zod', 'zod'),
  tech('Lucide', 'lucide'),
  tech('Recharts'),
  tech('Vite', 'vite'),
  tech('Sonner'),
  tech('Tailwind CSS', 'tailwindcss'),
  tech('Neon', 'neon'),
  tech('Git', 'git'),
  tech('GitHub', 'github'),
  tech('VS Code', 'visualstudiocode'),
  tech('Eclipse IDE', 'eclipseide'),
  tech('Vercel', 'vercel'),
  tech('Railway', 'railway'),
  tech('RESTful API'),
  tech('SDLC'),
  tech('Agile'),
  tech('UML'),
  tech('UAT'),
  tech('SUS'),
]

export const experiences = [
  {
    role: { en: 'Teaching Assistant', id: 'Asisten Dosen' },
    company: 'Data Structures Lab - FTI UNTAR',
    period: { en: 'February 2026 — June 2026', id: 'Februari 2026 — Juni 2026' },
    type: { en: 'Teaching · Java Programming', id: 'Pengajar · Pemrograman Java' },
    metric: '36',
    highlights: [
      {
        en: 'Instructed 36 students in Java-based Data Structures lab sessions, taught the implementation of core data structures including arrays, linked lists, stacks, queues, hash tables, binary trees (BST, AVL, RBT, heaps, Huffman trees), and graphs, as well as Huffman coding.',
        id: 'Mengajar 36 mahasiswa dalam sesi praktikum Data Structures berbasis Java, mengajarkan implementasi struktur data inti termasuk arrays, linked lists, stacks, queues, hash tables, binary trees (BST, AVL, RBT, heaps, Huffman trees), dan graphs, serta Huffman coding.',
      },
      {
        en: 'Facilitated interactive coding challenges with bonus-point incentives and provided one-on-one debugging to resolve technical roadblocks and boost classroom engagement.',
        id: 'Memfasilitasi interactive coding challenges dengan insentif bonus point serta melakukan debugging untuk menyelesaikan masalah/kendala teknis dan meningkatkan engagement kelas.',
      },
      {
        en: 'Evaluated weekly programming assignments, graded final projects, and assisted the lecturer in proctoring exam to maintain academic integrity.',
        id: 'Mengevaluasi tugas programming rutin setiap minggu, menilai project akhir, serta membantu dosen dalam mengawasi ujian kuis untuk menjaga integritas akademik.',
      },
    ],
  },
]

export const education = [
  {
    id: 'university-education',
    institution: 'Universitas Tarumanagara',
    degree: {
      en: 'Bachelor of Informatics Engineering',
      id: 'Sarjana Teknik Informatika',
    },
    major: {
      en: 'Informatics Engineering',
      id: 'Teknik Informatika',
    },
    location: {
      en: 'West Jakarta, Indonesia',
      id: 'Jakarta Barat, Indonesia',
    },
    period: {
      en: 'August 2024 — Present',
      id: 'Agustus 2024 — Sekarang',
    },
    semester: {
      en: '5th Semester',
      id: 'Semester 5',
    },
    logo: '/images/education/UNTAR.png',
    description: {
      en: 'Throughout my studies in Informatics Engineering, I have studied algorithms, data structures, programming fundamentals, computation, numerical methods, and software development, I have built functional applications across frontend, backend, full-stack web, mobile, and other domains through intensive semester projects and my Capstone Project. Hands-on execution enabled me to work across diverse tech stacks and adopt sound engineering practices. Complementing my technical foundation, coursework in the humanities and collaborative social research strengthened my interpersonal skills, while team-based work honed my communication and collaboration. Throughout my studies, I also participated in student organization programs as an organizer and usher, building teamwork, cohesion, and coordination skills. One of my most exciting university experiences was taking part in a software showcase, where I presented a scientific poster and demonstrated the software product I had built.',
      id: 'Selama perkuliahan pada jurusan Teknik Informatika, saya telah belajar algoritma, struktur data, dasar pemrograman, komputasi, metode numerik, dan pengembangan perangkat lunak, saya telah membangun berbagai aplikasi fungsional di ranah frontend, backend, full-stack web, mobile, serta bidang lainnya melalui proyek semester yang intensif dan Capstone Project saya. Pengalaman langsung memungkinkan saya bekerja lintas tech stack serta menerapkan praktik engineering yang baik. Melengkapi keahlian teknis tersebut, perkuliahan di bidang humaniora dan riset sosial kolaboratif mengasah keterampilan interpersonal saya, sementara kerja tim melatih kemampuan komunikasi dan kolaborasi. Selama perkuliahan, saya juga terlibat dalam berbagai program kerja unit kegiatan mahasiswa sebagai panitia maupun usher, yang memperkuat kerja sama, kekompakan, dan koordinasi. Salah satu pengalaman yang paling berkesan selama kuliah adalah bisa turut berpartisipasi dalam software showcase, tempat saya mempresentasikan poster ilmiah sekaligus mendemonstrasikan software yang telah saya buat.',
    },
    publications: [
      {
        title: {
          en: 'Design of a Web-Based Sales Management Information System for Motorcycle Spare Parts Store',
          id: 'Perancangan Sistem Informasi Manajemen Penjualan Berbasis Web Toko Sparepart Motor',
        },
        kind: { en: 'Jurnal Ilmu Komputer Dan Sistem Informasi (JIKSI)', id: 'Jurnal Ilmu Komputer Dan Sistem Informasi (JIKSI)' },
        url: 'https://doi.org/10.24912/jiksi.v14i2.38564',
      },
    ],
  },
]

export const projects = [
  {
    id: 'store-management',
    title: { en: 'Store Sales & Management Information System', id: 'Sistem Informasi Manajemen & Penjualan Toko' },
    category: { en: 'MSME · Business System · Web-Based', id: 'UMKM · Sistem Bisnis · Berbasis Web' },
    context: { en: 'Software Development Project · MSME Business Partner', id: 'Software Development Project · Mitra UMKM' },
    image: '/images/projects/store-management.svg',
    imageAlt: { en: 'Preview of a store management dashboard', id: 'Pratinjau dashboard manajemen toko' },
    stack: [tech('Next.js', 'nextdotjs'), tech('Laravel', 'laravel'), tech('PostgreSQL', 'postgresql'), tech('Axios', 'axios'), tech('Zod', 'zod'), tech('Lucide', 'lucide'), tech('Recharts'), tech('Tailwind CSS', 'tailwindcss')],
    description: {
      en: 'Built a store management and POS information system for a motorcycle spare-parts MSME, supporting inventory tracking and daily sales. Applied SDLC and Agile, including requirements analysis, UML diagrams, iterative sprints, feedback, UAT, and SUS evaluation.',
      id: 'Membangun sistem informasi manajemen toko dan POS untuk UMKM toko spare-part sepeda motor, dengan fitur inventaris dan penjualan harian. Menerapkan SDLC dan Agile, mulai dari analisis kebutuhan, diagram UML, sprint iteratif, feedback, UAT, hingga evaluasi SUS.',
    },
    links: {
      github: 'https://github.com/CoreNice/just1nice-frontend',
      demo: 'https://drive.google.com/file/d/1_s_7yRsRTMI_N0Kmh8m0PBJ6cSr-C-U0/view?usp=drivesdk',
      live: 'https://just1nice-sparepart.vercel.app',
      paper: 'https://doi.org/10.24912/jiksi.v14i2.38564',
    },
  },
  {
    id: 'ecommerce-marketplace',
    title: { en: 'E-Commerce Marketplace Web Application', id: 'Aplikasi Web Marketplace E-Commerce' },
    category: { en: 'E-Commerce · Full-Stack', id: 'E-Commerce · Full-Stack' },
    context: { en: 'Full-Stack Development Project · Capstone Project', id: 'Proyek Pengembangan Full-Stack · Capstone Project' },
    image: '/images/projects/ecommerce-marketplace.svg',
    imageAlt: { en: 'Illustrated preview of an e-commerce marketplace', id: 'Ilustrasi pratinjau marketplace e-commerce' },
    stack: [tech('Next.js', 'nextdotjs'), tech('Node.js', 'nodedotjs'), tech('Express.js', 'express'), tech('MongoDB', 'mongodb'), tech('JWT', 'jsonwebtokens'), tech('Lucide', 'lucide'), tech('Tailwind CSS', 'tailwindcss')],
    description: {
      en: 'Developed an end-to-end marketplace with product management, browsing, shopping cart, order processing, RESTful APIs, and JWT-backed authentication with role-based access control.',
      id: 'Mengembangkan marketplace end-to-end dengan manajemen dan penelusuran produk, keranjang belanja, pemrosesan pesanan, RESTful API, autentikasi JWT, serta kontrol akses berbasis peran.',
    },
    links: {
      github: 'https://github.com/CoreNice/BeliGo-FrontEnd',
      demo: 'https://drive.google.com/file/d/1ecXcpePwkxo372XTohQhO4zbbhUI3guM/view?usp=drivesdk',
      live: '',
      paper: '',
    },
  },
  {
    id: 'absa',
    title: { en: 'Aspect-Based Sentiment Analysis (ABSA)', id: 'Aspect-Based Sentiment Analysis (ABSA)' },
    category: { en: 'NLP · ML', id: 'AI · NLP · Riset' },
    context: { en: 'Indonesian E-Commerce Review Analysis', id: 'Analisis Ulasan E-Commerce Indonesia' },
    image: '/images/projects/absa-analysis.svg',
    imageAlt: { en: 'Illustrated preview of an aspect-based sentiment analysis dashboard', id: 'Ilustrasi pratinjau dashboard analisis sentimen berbasis aspek' },
    stack: [tech('Python', 'python'), tech('NLP'), tech('TF-IDF'), tech('Linear SVM'), tech('Scikit-learn', 'scikitlearn')],
    description: {
      en: 'Built a two-stage ABSA pipeline with text normalization, stemming, stop-word removal, TF-IDF, and Linear SVM. It reached 92% accuracy with 86% macro-F1 in Stage 1 and 89% accuracy in Stage 2, drawing aspect-level insights from four major Indonesian marketplaces.',
      id: 'Membangun pipeline ABSA dua tahap dengan normalisasi teks, stemming, penghapusan stopword, TF-IDF, dan Linear SVM. Hasilnya mencapai akurasi 92% dengan macro-F1 86% pada Tahap 1 dan akurasi 89% pada Tahap 2, dengan analisis aspek dari empat marketplace besar Indonesia.',
    },
    links: {
      github: 'https://github.com/CoreNice/ABSA_E-commerce',
      demo: '',
      live: '',
      paper: '',
    },
  },
  {
    id: 'organization-portal',
    title: { en: 'Organization Portal & Fundraising Web', id: 'Portal Organisasi & Website Penggalangan Dana' },
    category: { en: 'Community · Fundraising', id: 'Komunitas · Penggalangan Dana' },
    context: { en: 'Full-Stack Development Project', id: 'Proyek Pengembangan Full-Stack' },
    image: '/images/projects/organization-portal.svg',
    imageAlt: { en: 'Illustrated preview of a university organization portal', id: 'Ilustrasi pratinjau portal organisasi universitas' },
    stack: [tech('Next.js', 'nextdotjs'), tech('Laravel', 'laravel'), tech('MongoDB', 'mongodb'), tech('Tailwind CSS', 'tailwindcss')],
    description: {
      en: 'Built a university organization portal and fundraising module with authenticated checkout, processing orders across any campus events. Also supported public browsing, member registration, order tracking, and RESTful content updates.',
      id: 'Membangun portal organisasi universitas dan modul penggalangan dana dengan checkout terautentikasi, yang memproses pesanan dalam berbagai acara kampus. Sistem juga mendukung penelusuran publik, registrasi anggota, pelacakan pesanan, dan pembaruan konten melalui RESTful API.',
    },
    links: {
      github: 'https://github.com/CoreNice/POUT-Portal-Web',
      demo: '',
      live: 'https://pout.vercel.app/',
      paper: '',
    },
  },
]

export const certificates = [
  {
    id: 'asdos',
    title: { en: 'Teaching Assistant', id: 'Asisten Dosen' },
    issuer: 'FTI UNTAR',
    issued: { en: 'July 2026', id: 'Juli 2026' },
    description: {
      en: 'I received this certificate after completing my duties and responsibilities as a teaching assistant for a Data Structures Lab over the span of one semester. Through this experience, I gained valuable skills, including teamwork, teaching, empathy, the refinement of technical abilities, verbal communication, and coordination with the lecturer.',
      id: 'saya mendapat sertifikat ini setelah menyelesaikan tugas & tanggung jawab saya sebagai asisten dosen selama 1 semester perkuliahan mata kuliah Data Structures sesi Lab. Melalui ini, saya mendapatkan pengalaman berharga, seperti bekerja sama dalam tim, mengajar, empati, pengasahan keterampilan teknis, komunikasi verbal, serta koordinasi dengan dosen.',
    },
    image: '/images/certificates/Asdos.png',
    imageAlt: { en: 'Placeholder illustration for a web development certificate', id: 'Ilustrasi placeholder sertifikat pengembangan web' },
    url: 'https://drive.google.com/file/d/1HqP1sIomf58_yjkWxCiV_jYBP_WBVj0n/view?usp=drivesdk',
  },
  {
    id: 'java-fundamentals',
    title: { en: 'Java Fundamentals', id: 'Dasar-Dasar Java' },
    issuer: 'Oracle Academy',
    issued: { en: 'November 2024', id: 'November 2024' },
    description: {
      en: 'Through this official Oracle training program, I learned foundation in object-oriented programming (OOP) using Java. The coursework covered core data types, control flow, and exception handling. This training equipped me with programming logic to develop structured and efficient Java-based applications.',
      id: 'Melalui program pelatihan resmi dari Oracle ini, saya mempelajari fondasi utama pemrograman berorientasi objek (OOP) menggunakan bahasa Java. Materi yang dikuasai mencakup tipe data dasar, alur kontrol program, hingga mekanisme exception handling. Pemahaman ini membekali saya dengan logika pemrograman untuk membangun aplikasi berbasis Java yang terstruktur dan efisien.',
    },
    image: '/images/certificates/Oracle.png',
    imageAlt: { en: 'Placeholder illustration for a Java programming certificate', id: 'Ilustrasi placeholder sertifikat pemrograman Java' },
    url: 'https://drive.google.com/file/d/17eybszQhpVKjL9GmoFPrWgWTaFwmNrrh/view?usp=drivesdk',
  },
  {
    id: 'mongodb-nodejs',
    title: { en: 'MongoDB Node.js Developer Path', id: 'MongoDB Node.js Developer Path for SmartBridge' },
    issuer: 'MongoDB, Inc',
    issued: { en: 'October 2026', id: 'Oktober 2026' },
    description: {
      en: 'This training gave me a comprehensive understanding of NoSQL databases, ranging from core concepts to MongoDB’s document model architecture. I also learned about data modeling, executing CRUD operations, building aggregation pipelines, optimizing query performance through indexing, and MongoDB Compass for managing databases.',
      id: 'Pelatihan ini membangun pemahaman menyeluruh saya mengenai basis data NoSQL, mulai dari konsep dasar (basics) hingga arsitektur document model pada MongoDB. Saya juga belajar mengenai data modeling, mengeksekusi operasi CRUD, menyusun aggregation pipeline, mengoptimalkan performa kueri melalui indexing, serta mengelola database dengan menggunakan MongoDB Compass.',
    },
    image: '/images/certificates/MongoDB_NodeJS.png',
    imageAlt: { en: 'Placeholder illustration for a data science certificate', id: 'Ilustrasi placeholder sertifikat data science' },
    url: 'https://drive.google.com/file/d/1X_Wpw7GrdeMFXeZo0ktnF6Q_6VS7gFcg/view?usp=drivesdk',
  },
  {
    id: 'mongodb-c2',
    title: { en: 'MongoDB MERN Developer', id: 'MongoDB MERN Developer' },
    issuer: 'SmartBridge',
    issued: { en: 'November 2026', id: 'November 2026' },
    description: {
      en: 'In this intensive program, I completed a full curriculum combining self-paced learning with interactive, instructor-led virtual training (VILT). My technical proficiency and conceptual understanding were validated through a comprehensive final evaluation (grand assessment). To cap off the program, I designed and built a capstone project implementing MongoDB database solutions to solve a real-world case study.',
      id: 'Dalam program intensif ini, saya berhasil menyelesaikan seluruh rangkaian kursus melalui metode pembelajaran mandiri (self-paced) serta sesi pelatihan interaktif bersama instruktur (VILT). Penguasaan teknis dan pemahaman konsep saya kemudian divalidasi secara komprehensif melalui ujian evaluasi akhir (grand assessment). Sebagai puncak pelatihan, saya merancang dan membangun sebuah capstone project yang mengimplementasikan solusi basis data MongoDB untuk menyelesaikan studi kasus nyata.',
    },
    image: '/images/certificates/MongoDB.png',
    imageAlt: { en: 'Placeholder illustration for a data science certificate', id: 'Ilustrasi placeholder sertifikat data science' },
    url: 'https://drive.google.com/file/d/1fKPlAdhrep7ihBX0iJVf0rCnlsV5INib/view?usp=drivesdk',
  },
  {
    id: 'servicenow-c3',
    title: { en: 'ServiceNow App Developer', id: 'ServiceNow App Developer' },
    issuer: 'SmartBridge',
    issued: { en: 'December 2026', id: 'Desember 2026' },
    description: {
      en: 'I completed a six-course curriculum blending self-paced modules and virtual instructor-led training (VILT) on the ServiceNow platform. I validated my configuration skills and understanding of system workflows by passing the final grand assessment. At the end of the program, I delivered a capstone project to build ServiceNow based application.',
      id: 'Saya menuntaskan rangkaian 6 kursus komprehensif yang memadukan metode pembelajaran mandiri (self-paced) dan sesi pelatihan virtual bersama instruktur (VILT) pada platform ServiceNow. Kemampuan konfigurasi dan pemahaman alur kerja sistem tersebut berhasil saya buktikan dengan lulus dari tahap grand assessment. Di akhir program, saya menyelesaikan sebuah capstone project untuk pengembangan aplikasi berbasis ServiceNow.',
    },
    image: '/images/certificates/ServiceNow.png',
    imageAlt: { en: 'Placeholder illustration for a data science certificate', id: 'Ilustrasi placeholder sertifikat data science' },
    url: 'https://drive.google.com/file/d/1fZZpTu1s99EgVGSzIAObsvHw7kFjr_U7/view?usp=drivesdk',
  },
]

export const skillGroups = [
  {
    key: 'programming',
    title: { en: 'Programming Languages', id: 'Bahasa Pemrograman' },
    icon: 'code',
    items: ['JavaScript', 'TypeScript', 'PHP', 'Java', 'Python', 'C++'],
  },
  {
    key: 'frontend',
    title: { en: 'Frontend Development', id: 'Pengembangan Frontend' },
    icon: 'panels-top-left',
    items: ['Next.js', 'React', 'Vue', 'Flutter', 'HTML5', 'CSS3', 'Bootstrap', 'Tailwind CSS'],
  },
  {
    key: 'backend',
    title: { en: 'Backend Development', id: 'Pengembangan Backend' },
    icon: 'server',
    items: ['Node.js', 'Express.js', 'Laravel', 'RESTful API', 'Axios', 'JWT', 'Eloquent ORM', 'TanStack Query', 'Zod'],
  },
  {
    key: 'data',
    title: { en: 'Data Science & Machine Learning', id: 'Data Science & Machine Learning' },
    icon: 'chart',
    items: ['Pandas', 'NumPy', 'Matplotlib', 'SciPy', 'Scikit-learn', 'Gradio', 'PyTorch', 'TensorFlow', 'Keras'],
  },
  {
    key: 'database',
    title: { en: 'Databases & Developer Tools', id: 'Database & Tools Developer' },
    icon: 'database',
    items: ['PostgreSQL', 'MongoDB', 'Neon', 'Git', 'GitHub', 'VS Code', 'Eclipse IDE', 'Vite', 'Lucide', 'Recharts', 'Sonner', 'Vercel', 'Railway'],
  },
  {
    key: 'engineering',
    title: { en: 'Engineering Practices', id: 'Praktik Rekayasa Perangkat Lunak' },
    icon: 'workflow ',
    items: ['SDLC', 'Agile', 'UML', 'UAT', 'SUS'],
  },
]

export const softSkills = [
  { en: 'Technical Mentorship', id: 'Mentoring Teknis', icon: 'users' },
  { en: 'Cross-functional Collaboration', id: 'Kolaborasi Lintas Fungsi', icon: 'network' },
  { en: 'Communication', id: 'Komunikasi', icon: 'messages' },
  { en: 'Adaptability', id: 'Kemampuan Beradaptasi', icon: 'refresh' },
  { en: 'Interpersonal Skills', id: 'Keterampilan Interpersonal', icon: 'handshake' },
  { en: 'Patience Under Pressure', id: 'Kesabaran dalam Tekanan', icon: 'hourglass' },
  { en: 'Resilience & Grit', id: 'Ketahanan & Kegigihan', icon: 'shield-check' },
  { en: 'Empathy', id: 'Empati', icon: 'heart-handshake' },
]
