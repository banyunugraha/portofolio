/**
 * ============================================================================
 * KONFIGURASI DATA PORTOFOLIO
 * ============================================================================
 * Ubah data di bawah ini sesuai dengan biodata, pendidikan, pengalaman,
 * keahlian, proyek, dan sertifikasi Anda. Seluruh tampilan website,
 * terminal interaktif, dan CV siap cetak akan otomatis menyesuaikan.
 */

window.PORTFOLIO_DATA = {
  // Pengaturan Umum & Avatar
  meta: {
    brandName: "Banyu.dev",
    // Isi dengan path foto Anda, misal "assets/foto-profil.jpg".
    // Kosongkan ("") untuk menggunakan avatar inisial otomatis.
    avatarUrl: "",
    initials: "BN",
    cvFileName: "CV_Banyu_Nugraha",
  },

  // Data Kontak & Tautan Sosial
  contact: {
    email: "banyunugraha78@gmail.com",
    phone: "+62 858-9487-3110",
    whatsapp: "https://wa.me/6281234567890",
    location: "Jakarta Pusat, Indonesia",
    socials: [
      { name: "GitHub", url: "https://github.com/username", icon: "github" },
      { name: "LinkedIn", url: "https://linkedin.com/in/username", icon: "linkedin" },
      { name: "Instagram", url: "https://instagram.com/username", icon: "instagram" },
      { name: "Dribbble", url: "https://dribbble.com/username", icon: "globe" },
    ],
  },

  // Konten Multi-Bahasa (Indonesia & English)
  locales: {
    id: {
      ui: {
        nav: {
          about: "Biodata",
          education: "Pendidikan",
          experience: "Pengalaman",
          skills: "Keahlian",
          projects: "Proyek",
          certifications: "Sertifikasi",
          contact: "Kontak",
        },
        hero: {
          greeting: "Halo, saya",
          ctaProjects: "Lihat Proyek",
          ctaCV: "Pratinjau & Cetak CV",
          ctaContact: "Hubungi Saya",
          terminalTitle: "terminal — tentang-saya",
          terminalHint: "Ketik 'help' untuk daftar perintah",
        },
        sections: {
          aboutTag: "Profil & Biodata",
          aboutTitle: "Mengenal Lebih Dekat",
          aboutDesc: "Informasi pribadi singkat, latar belakang, dan hal-hal yang saya tekuni.",
          eduTag: "Perjalanan Akademik",
          eduTitle: "Riwayat Pendidikan",
          eduDesc: "Pendidikan formal dan pelatihan intensif yang membentuk fondasi keahlian saya.",
          expTag: "Rekam Jejak",
          expTitle: "Pengalaman & Organisasi",
          expDesc: "Kontribusi profesional dalam pengembangan produk digital serta keterlibatan organisasi.",
          tabWork: "Pengalaman Kerja",
          tabOrg: "Organisasi & Kepanitiaan",
          skillsTag: "Kompetensi",
          skillsTitle: "Keahlian & Teknologi",
          skillsDesc: "Alat, bahasa pemrograman, dan keahlian non-teknis yang saya gunakan sehari-hari.",
          softSkillsTitle: "Soft Skills & Cara Kerja",
          projectsTag: "Karya Pilihan",
          projectsTitle: "Proyek Portofolio",
          projectsDesc: "Kumpulan proyek yang pernah saya rancang dan bangun dari konsep hingga rilis.",
          searchPlaceholder: "Cari proyek atau teknologi...",
          certTag: "Kredensial",
          certTitle: "Sertifikasi & Pencapaian",
          certDesc: "Penghargaan kompetisi dan sertifikasi profesional yang telah diraih.",
          contactTag: "Mari Terhubung",
          contactTitle: "Diskusikan Ide atau Peluang Kerja",
          contactDesc: "Tertarik berkolaborasi, merekrut, atau sekadar berdiskusi teknologi? Kirimkan pesan melalui formulir atau salin kontak di samping.",
        },
        biodataLabels: {
          fullName: "Nama Lengkap",
          birthPlaceDate: "Tempat, Tanggal Lahir",
          domicile: "Domisili",
          status: "Status Saat Ini",
          languages: "Bahasa",
          interests: "Minat & Hobi",
          email: "Email",
          phone: "Telepon / WhatsApp",
        },
        actions: {
          copyEmail: "Salin Email",
          copyPhone: "Salin Nomor",
          copied: "Tersalin ke clipboard!",
          detail: "Detail Proyek",
          demo: "Demo Langsung",
          repo: "Kode Sumber",
          send: "Kirim Pesan",
          printCV: "Cetak / Simpan PDF",
          close: "Tutup",
          commandPalette: "Cari Cepat",
        },
        form: {
          nameLabel: "Nama Anda",
          namePlaceholder: "Contoh: Budi Santoso",
          emailLabel: "Alamat Email",
          emailPlaceholder: "nama@email.com",
          subjectLabel: "Subjek",
          subjectPlaceholder: "Kolaborasi Proyek / Tawaran Kerja",
          messageLabel: "Pesan",
          messagePlaceholder: "Ceritakan singkat tentang proyek atau kebutuhan Anda...",
          successMsg: "Pesan siap dikirim! Membuka aplikasi email Anda atau Anda dapat menghubungi langsung lewat WhatsApp.",
          errorRequired: "Mohon lengkapi semua kolom dengan benar.",
        },
        filters: {
          all: "Semua",
        },
        footer: "Dibangun dengan kode bersih & perhatian terhadap detail.",
      },

      profile: {
        fullName: "Banyu Nugraha",
        shortName: "Banyu Nugraha",
        availability: "Mahasiswa Baru 2026 • Terbuka untuk Belajar & Kolaborasi",
        roles: [
          "Mahasiswa Teknik Informatika 2026",
          "Pembelajar C++, Java & SQL",
          "Database & Software Enthusiast",
          "Tech Learner",
        ],
        heroSummary:
          "Mahasiswa baru Teknik Informatika angkatan 2026 di Universitas Tarumanagara yang sedang membangun fondasi pemrograman dan basis data menggunakan C++, Java, serta Oracle SQL.",
        aboutParagraphs: [
          "Saya adalah mahasiswa baru program studi Teknik Informatika angkatan 2026 di Universitas Tarumanagara. Saat ini saya berfokus mempelajari algoritma, pemrograman berorientasi objek, dan perancangan basis data relasional.",
          "Keahlian teknis yang saya kuasai dan pelajari saat ini meliputi C++, Java, serta SQL (Oracle SQL) termasuk perancangan ERD, normalisasi hingga 3NF, dan pembuatan query analitik.",
        ],
        biodata: {
          fullName: "Banyu Nugraha",
          birthPlaceDate: "Jakarta, 25 Juli 2008",
          domicile: "Jakarta Pusat, DKI Jakarta",
          status: "Pelajar / Mahasiswa",
          languages: "Indonesia (Aktif), Inggris (Menengah)",
          interests: "Pemrograman C++ & Java, Perancangan Basis Data SQL, Teknologi Informasi",
        },
      },

      stats: [
        { value: 2026, suffix: "", label: "Mahasiswa Baru UNTAR" },
        { value: 3, suffix: "", label: "Keahlian (C++, Java, SQL)" },
        { value: 1, suffix: "", label: "Proyek Basis Data" },
        { value: 0, suffix: "", label: "Sertifikat (Segera Hadir)" },
      ],

      education: [
        {
          period: "2026 — Sekarang",
          institution: "Universitas Tarumanagara (UNTAR)",
          degree: "S1 Teknik Informatika",
          location: "Jakarta, Indonesia",
          gpa: "Mahasiswa Baru • Angkatan 2026",
          description:
            "Menempuh pendidikan sarjana pada Program Studi Teknik Informatika di Universitas Tarumanagara, mempelajari dasar algoritma, pemrograman, dan sistem basis data.",
          highlights: [
            "Mahasiswa Baru Angkatan 2026 — Teknik Informatika",
            "Fokus pembelajaran saat ini: C++, Java, dan Oracle SQL",
          ],
        },
      ],

      experience: {
        work: [],
        org: [],
      },

      skills: {
        categories: [
          { id: "all", label: "Semua" },
          { id: "language", label: "Bahasa Pemrograman" },
          { id: "database", label: "Basis Data" },
        ],
        items: [
          { name: "SQL (Oracle SQL)", level: 78, category: "database", note: "DDL/DML, ERD, Normalisasi 3NF & Query Analitik" },
          { name: "C++", level: 65, category: "language", note: "Dasar pemrograman, logika, & algoritma" },
          { name: "Java", level: 65, category: "language", note: "Dasar pemrograman & konsep OOP" },
        ],
        softSkills: [
          "Semangat Belajar Tinggi",
          "Pemecahan Masalah Logis",
          "Perancangan Struktur Data Teratur",
          "Kerja Sama Tim Proyek",
          "Manajemen Waktu",
        ],
      },

      projects: {
        categories: [
          { id: "all", label: "Semua" },
          { id: "sql", label: "SQL & Basis Data" },
          { id: "cpp", label: "C++" },
          { id: "java", label: "Java" },
        ],
        items: [
          {
            id: "simrs-database",
            title: "Perancangan Basis Data Sistem Informasi Manajemen Rumah Sakit",
            category: "sql",
            categoryLabel: "SQL & Basis Data",
            year: "2026",
            accent: "#0d9488",
            summary:
              "Perancangan skema basis data relasional berskala lengkap untuk operasional rumah sakit (21 tabel ternormalisasi 3NF) menggunakan Oracle SQL, mencakup pendaftaran pasien, pemeriksaan medis, resep obat, rawat inap, pembayaran, hingga pengadaan logistik.",
            challenge:
              "Alur rumah sakit memiliki aturan bisnis kompleks—seperti memastikan pasien hanya mendaftar ke dokter yang benar-benar bertugas di poliklinik tujuan, serta mencegah satu baris pengadaan mencampur item obat dan alat medis.",
            solution:
              "Menerapkan normalisasi UNF hingga 3NF (11 tabel master & 10 tabel transaksi), composite foreign key pada jadwal penugasan dokter-poliklinik, constraint CHECK XOR untuk pengadaan logistik, serta skrip uji validasi gagal constraint.",
            features: [
              "21 tabel relasional 3NF mencakup 2 relasi ternary (Pendaftaran & Pembayaran) dan 5 relasi many-to-many",
              "Integritas data ketat: PK, FK komposit (fk_daftar_penugasan), UNIQUE, dan CHECK XOR (ck_dp_item_xor)",
              "Skrip pengujian negatif (constraint test) untuk membuktikan penolakan input tidak valid",
              "10 query analitik menggunakan INNER/LEFT JOIN, NVL, TRUNC, ROUND, GROUP BY, dan HAVING",
            ],
            tech: ["Oracle SQL", "ERD", "Normalisasi 3NF", "DDL / DML", "Query Analitik"],
            codeSnippet: `-- Composite FK: pasien hanya bisa daftar ke dokter & poli yang sesuai jadwal\nCONSTRAINT fk_daftar_penugasan FOREIGN KEY (id_dokter, id_poli)\n    REFERENCES penugasan_dokter_poli(id_dokter, id_poli),\n\n-- Check XOR: setiap detail pengadaan wajib memilih obat ATAU alat medis\nCONSTRAINT ck_dp_item_xor CHECK (\n    (id_obat IS NOT NULL AND id_alat IS NULL) OR\n    (id_obat IS NULL AND id_alat IS NOT NULL)\n);\n\n-- Query Analitik: obat yang diresepkan > 10 unit selama November 2026\nSELECT o.nama_obat, SUM(dr.jumlah_obat) AS total_unit\nFROM detail_resep dr\nJOIN obat o ON dr.id_obat = o.id_obat\nJOIN pemeriksaan pr ON dr.id_pemeriksaan = pr.id_pemeriksaan\nJOIN pendaftaran p ON pr.id_pendaftaran = p.id_pendaftaran\nWHERE p.tanggal_kunjungan >= TO_DATE('2026-11-01','YYYY-MM-DD')\n  AND p.tanggal_kunjungan <  TO_DATE('2026-12-01','YYYY-MM-DD')\nGROUP BY o.id_obat, o.nama_obat\nHAVING SUM(dr.jumlah_obat) > 10\nORDER BY total_unit DESC;`,
            demoUrl: "",
            repoUrl: "",
          },
        ],
      },

      certifications: [],
    },

    // =========================================================================
    // VERSI BAHASA INGGRIS (ENGLISH)
    // =========================================================================
    en: {
      ui: {
        nav: {
          about: "About",
          education: "Education",
          experience: "Experience",
          skills: "Skills",
          projects: "Projects",
          certifications: "Awards",
          contact: "Contact",
        },
        hero: {
          greeting: "Hi, I'm",
          ctaProjects: "Explore Projects",
          ctaCV: "Preview & Print CV",
          ctaContact: "Get in Touch",
          terminalTitle: "terminal — about-me",
          terminalHint: "Type 'help' for available commands",
        },
        sections: {
          aboutTag: "Profile & Biodata",
          aboutTitle: "About Me",
          aboutDesc: "Personal background, key details, and what drives my work.",
          eduTag: "Academic Journey",
          eduTitle: "Education History",
          eduDesc: "Formal degrees and intensive bootcamps that shaped my engineering foundation.",
          expTag: "Track Record",
          expTitle: "Experience & Organizations",
          expDesc: "Professional contributions in building digital products and community leadership.",
          tabWork: "Work Experience",
          tabOrg: "Organizations & Volunteering",
          skillsTag: "Competencies",
          skillsTitle: "Skills & Tech Stack",
          skillsDesc: "Languages, frameworks, and tools I work with to ship reliable products.",
          softSkillsTitle: "Soft Skills & Work Ethic",
          projectsTag: "Selected Work",
          projectsTitle: "Portfolio Projects",
          projectsDesc: "Products and tools I designed and built from concept to production.",
          searchPlaceholder: "Search projects or tech stack...",
          certTag: "Credentials",
          certTitle: "Certifications & Awards",
          certDesc: "Verified credentials and competition milestones.",
          contactTag: "Let's Connect",
          contactTitle: "Start a Conversation",
          contactDesc: "Interested in collaborating, hiring, or chatting about web engineering? Send a message or copy my contact info.",
        },
        biodataLabels: {
          fullName: "Full Name",
          birthPlaceDate: "Place & Date of Birth",
          domicile: "Location",
          status: "Current Status",
          languages: "Languages",
          interests: "Interests & Hobbies",
          email: "Email",
          phone: "Phone / WhatsApp",
        },
        actions: {
          copyEmail: "Copy Email",
          copyPhone: "Copy Phone",
          copied: "Copied to clipboard!",
          detail: "View Details",
          demo: "Live Demo",
          repo: "Source Code",
          send: "Send Message",
          printCV: "Print / Save PDF",
          close: "Close",
          commandPalette: "Quick Search",
        },
        form: {
          nameLabel: "Your Name",
          namePlaceholder: "e.g., Alex Morgan",
          emailLabel: "Email Address",
          emailPlaceholder: "you@example.com",
          subjectLabel: "Subject",
          subjectPlaceholder: "Project Collaboration / Job Inquiry",
          messageLabel: "Message",
          messagePlaceholder: "Tell me briefly about your project or opportunity...",
          successMsg: "Message prepared! Opening your email client, or reach out directly via WhatsApp.",
          errorRequired: "Please fill in all fields accurately.",
        },
        filters: {
          all: "All",
        },
        footer: "Built with clean code & attention to detail.",
      },

      profile: {
        fullName: "Banyu Nugraha",
        shortName: "Banyu Nugraha",
        availability: "2026 Freshman • Open to Learning & Collaboration",
        roles: [
          "Informatics Engineering Freshman '26",
          "C++, Java & SQL Learner",
          "Database & Software Enthusiast",
          "Tech Learner",
        ],
        heroSummary:
          "2026 Informatics Engineering freshman at Universitas Tarumanagara building strong programming and relational database foundations with C++, Java, and Oracle SQL.",
        aboutParagraphs: [
          "I am a 2026 freshman majoring in Informatics Engineering at Universitas Tarumanagara, Jakarta. Currently, I focus on algorithms, object-oriented programming, and relational database design.",
          "My current technical skills include C++, Java, and SQL (Oracle SQL)—covering ERD modeling, normalization up to 3NF, constraint enforcement, and analytical queries.",
        ],
        biodata: {
          fullName: "Banyu Nugraha",
          birthPlaceDate: "Jakarta, July 25, 2008",
          domicile: "Central Jakarta, Indonesia",
          status: "Student / University Student",
          languages: "Indonesian (Native), English (Intermediate)",
          interests: "C++ & Java Programming, SQL Database Design, Information Technology",
        },
      },

      stats: [
        { value: 2026, suffix: "", label: "UNTAR Freshman Batch" },
        { value: 3, suffix: "", label: "Skills (C++, Java, SQL)" },
        { value: 1, suffix: "", label: "Database Project" },
        { value: 0, suffix: "", label: "Certificates (Coming Soon)" },
      ],

      education: [
        {
          period: "2026 — Present",
          institution: "Universitas Tarumanagara (UNTAR)",
          degree: "B.Sc. in Informatics Engineering",
          location: "Jakarta, Indonesia",
          gpa: "Freshman • Class of 2026",
          description:
            "Undergraduate student in Informatics Engineering at Universitas Tarumanagara, studying algorithms, programming, and database systems.",
          highlights: [
            "Class of 2026 Freshman — Informatics Engineering",
            "Current technical focus: C++, Java, and Oracle SQL",
          ],
        },
      ],

      experience: {
        work: [],
        org: [],
      },

      skills: {
        categories: [
          { id: "all", label: "All" },
          { id: "language", label: "Programming Languages" },
          { id: "database", label: "Databases" },
        ],
        items: [
          { name: "SQL (Oracle SQL)", level: 78, category: "database", note: "DDL/DML, ERD, 3NF Normalization & Analytical Queries" },
          { name: "C++", level: 65, category: "language", note: "Programming fundamentals, logic & algorithms" },
          { name: "Java", level: 65, category: "language", note: "Programming fundamentals & OOP concepts" },
        ],
        softSkills: [
          "Eager to Learn",
          "Logical Problem Solving",
          "Structured Data Modeling",
          "Team Collaboration",
          "Time Management",
        ],
      },

      projects: {
        categories: [
          { id: "all", label: "All" },
          { id: "sql", label: "SQL & Databases" },
          { id: "cpp", label: "C++" },
          { id: "java", label: "Java" },
        ],
        items: [
          {
            id: "simrs-database",
            title: "Hospital Management Information System Database Design",
            category: "sql",
            categoryLabel: "SQL & Databases",
            year: "2026",
            accent: "#0d9488",
            summary:
              "End-to-end relational database schema for hospital operations (21 normalized 3NF tables) built in Oracle SQL, covering patient registration, medical checkups, prescriptions, inpatient stays, billing, and procurement.",
            challenge:
              "Hospital workflows enforce strict domain rules—such as ensuring patients can only register with doctors assigned to that clinic, and preventing procurement lines from mixing medicine and medical equipment IDs.",
            solution:
              "Normalized the schema from UNF to 3NF (11 master & 10 transaction tables), applied a composite foreign key on doctor-clinic assignments, enforced an XOR CHECK constraint on procurement items, and validated failures with negative-test scripts.",
            features: [
              "21 3NF tables featuring 2 ternary relationships (Registration & Payment) and 5 many-to-many bridges",
              "Strict integrity: PKs, composite FK (fk_daftar_penugasan), UNIQUE, and CHECK XOR (ck_dp_item_xor)",
              "Dedicated negative-test SQL script verifying constraint rejection on invalid inputs",
              "10 analytical queries using INNER/LEFT JOIN, NVL, TRUNC, ROUND, GROUP BY, and HAVING",
            ],
            tech: ["Oracle SQL", "ERD", "3NF Normalization", "DDL / DML", "Analytical Queries"],
            codeSnippet: `-- Composite FK: patients can only register with an assigned doctor-clinic pair\nCONSTRAINT fk_daftar_penugasan FOREIGN KEY (id_dokter, id_poli)\n    REFERENCES penugasan_dokter_poli(id_dokter, id_poli),\n\n-- XOR Check: procurement line must reference medicine OR equipment\nCONSTRAINT ck_dp_item_xor CHECK (\n    (id_obat IS NOT NULL AND id_alat IS NULL) OR\n    (id_obat IS NULL AND id_alat IS NOT NULL)\n);\n\n-- Analytical Query: medicines prescribed > 10 units in November 2026\nSELECT o.nama_obat, SUM(dr.jumlah_obat) AS total_unit\nFROM detail_resep dr\nJOIN obat o ON dr.id_obat = o.id_obat\nJOIN pemeriksaan pr ON dr.id_pemeriksaan = pr.id_pemeriksaan\nJOIN pendaftaran p ON pr.id_pendaftaran = p.id_pendaftaran\nWHERE p.tanggal_kunjungan >= TO_DATE('2026-11-01','YYYY-MM-DD')\n  AND p.tanggal_kunjungan <  TO_DATE('2026-12-01','YYYY-MM-DD')\nGROUP BY o.id_obat, o.nama_obat\nHAVING SUM(dr.jumlah_obat) > 10\nORDER BY total_unit DESC;`,
            demoUrl: "",
            repoUrl: "",
          },
        ],
      },

      certifications: [],
    },
  },
};
