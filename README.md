# Website Portofolio Pribadi

Website portofolio modern, responsif, dan interaktif yang dibangun menggunakan **HTML5, CSS3, dan Vanilla JavaScript** tanpa dependensi build yang rumit (bisa langsung dibuka di browser maupun di-deploy ke GitHub Pages / Netlify / Vercel).

## Fitur Utama
- **Biodata & Profil Lengkap**: Foto/avatar inisial otomatis, informasi pribadi terstruktur, status ketersediaan kerja, dan tombol salin email/telepon cepat.
- **Riwayat Pendidikan (Timeline)**: Tampilan kronologis pendidikan formal dan sertifikasi intensif lengkap dengan IPK/prestasi.
- **Pengalaman Kerja & Organisasi**: Tab terpisah untuk pengalaman profesional dan aktivitas organisasi/kepanitiaan.
- **Keahlian & Tech Stack**: Filter kategori (*Frontend*, *Backend & Data*, *Desain & Tools*) disertai indikator tingkat penguasaan dan daftar *Soft Skills*.
- **Portofolio Proyek + Modal Detail**: Filter kategori, pencarian langsung (*live search*), dan popup detail studi kasus (*Tantangan*, *Solusi*, *Fitur Utama*).
- **Sertifikasi & Pencapaian**: Daftar kredensial dan penghargaan.
- **Terminal Interaktif**: Pengunjung dapat mengetik perintah (`help`, `whoami`, `biodata`, `skills`, `education`, `contact`, `cv`, `theme`, `lang`, `clear`) langsung di hero section.
- **Command Palette (`Ctrl + K` / `Cmd + K`)**: Navigasi cepat ke bagian mana pun atau menjalankan aksi dengan keyboard.
- **Pratinjau & Cetak CV (PDF)**: Menghasilkan CV siap cetak (A4) secara otomatis dari data profil Anda via tombol **Pratinjau & Cetak CV**.
- **Mode Gelap / Terang & Multi-Bahasa (`ID` / `EN`)**: Tersimpan otomatis di `localStorage`.

## Cara Mengubah Data Diri Anda
Cukup edit satu file saja: **`js/profile-data.js`**.
1. Ubah `meta.brandName`, `meta.initials`, atau isi `meta.avatarUrl` (misalnya `"assets/foto.jpg"`) untuk memakai foto pribadi Anda.
2. Ubah `contact` (email, telepon, lokasi, tautan GitHub/LinkedIn/Instagram).
3. Sesuaikan data pada bagian `locales.id` (Bahasa Indonesia) dan `locales.en` (Bahasa Inggris) untuk biodata, pendidikan, pengalaman, keahlian, proyek, dan sertifikasi.

## Cara Menjalankan
- **Langsung**: Klik dua kali file `index.html` untuk membukanya di browser.
- **Dengan Local Server**: Jalankan `npx serve .` atau gunakan ekstensi **Live Server** di VS Code.
