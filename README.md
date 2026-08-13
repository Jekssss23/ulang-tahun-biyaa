# Nabila's Birthday Website (Cinematic Love Letter)

Sebuah website ulang tahun bergaya "Cinematic Digital Love Letter" yang sangat premium, romantis, interaktif, dan elegan, khusus dibuat untuk merayakan ulang tahun **Fakhriatul Nabila (Biyaa)**.

## 🚀 Cara Menjalankan Project Secara Lokal

Pastikan Anda sudah menginstal **Node.js** di komputer Anda.

1. Buka terminal dan arahkan ke folder proyek ini.
2. Instal semua dependensi dengan menjalankan perintah:
   ```bash
   npm install
   ```
3. Jalankan development server:
   ```bash
   npm run dev
   ```
4. Buka browser dan akses `http://localhost:3000`.

## 🛠️ Cara Mengganti Konten (Nama, Teks, & Ucapan)

Semua teks pada website ini diatur di dalam satu file agar mudah dimodifikasi tanpa harus membongkar kode UI.

1. Buka file `src/data/birthday.ts`.
2. Anda akan melihat struktur data JSON/Objek. Anda bisa mengganti teks di dalam tanda kutip ganda (`" "`).
   - Ganti `name: "Fakhriatul Nabila"` jika ada perubahan.
   - Ganti isi array `paragraphs` di dalam bagian `letter` untuk mengubah isi surat.
   - Ganti teks pada `chapters` memori, atau teks pada `wishes`.
3. Simpan file, dan website akan otomatis diperbarui.

## 🖼️ Cara Mengganti Foto Galeri

1. Masukkan file gambar Anda ke dalam folder `public/images/`.
2. Beri nama file tersebut sesuai dengan yang ada di `src/data/birthday.ts` (misalnya `photo1.jpg`, `photo2.jpg`, dsb).
3. Jika nama file Anda berbeda (contoh: `pantai.png`), buka `src/data/birthday.ts` dan ubah bagian `src: "/images/photo1.jpg"` menjadi `src: "/images/pantai.png"`.

## 🎵 Cara Menambahkan Musik Latar (Background Music)

1. Siapkan file musik berekstensi MP3.
2. Ganti nama file tersebut menjadi `birthday.mp3`.
3. Masukkan file tersebut ke dalam folder `public/music/` (jika folder `music` belum ada di dalam `public`, buat foldernya terlebih dahulu).
4. Klik tombol *Play* berbentuk ikon musik di pojok kanan bawah saat membuka website untuk mendengarkan.

## 🌐 Cara Deploy ke Vercel

Proyek ini sudah siap di-deploy secara instan ke Vercel (karena tidak memerlukan PHP atau database).

1. Buat akun di [Vercel](https://vercel.com/).
2. Upload proyek ini ke GitHub.
3. Di *dashboard* Vercel, pilih **Add New Project**, lalu *import* repository GitHub Anda.
4. Klik **Deploy**. Vercel akan otomatis mendeteksi bahwa ini adalah proyek Next.js dan melakukan *build*. Selesai!
