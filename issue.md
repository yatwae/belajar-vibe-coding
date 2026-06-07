# Project Setup: Elysia.js + Drizzle + MySQL dengan Bun

## Kebutuhan Utama
- Bun
- Elysia.js
- Drizzle
- MySQL

## Instruksi Implementasi (High-Level)

### 1. Inisialisasi Project
- Inisialisasi project Bun di direktori ini (misalnya dengan `bun init`).
- Pastikan file konfigurasi dasar sudah di-generate.

### 2. Instalasi Dependensi
- Install package untuk framework: `elysia`.
- Install package untuk ORM dan database: `drizzle-orm`, `drizzle-kit`, serta driver MySQL yang dibutuhkan (contoh: `mysql2`).

### 3. Setup Server (Elysia.js)
- Buat file utama untuk menjalankan server.
- Inisialisasi server dengan Elysia dan buat satu endpoint sederhana untuk pengetesan.
- Jalankan server di port yang ditentukan.

### 4. Setup Database (Drizzle & MySQL)
- Konfigurasikan koneksi ke database MySQL menggunakan Drizzle.
- Gunakan environment variables (seperti `DATABASE_URL`) untuk mengatur kredensial.
- Buat satu contoh skema tabel.
- Siapkan script untuk melakukan migrasi database (generate dan push) melalui Drizzle Kit.

### 5. Pembuatan Endpoint
- Buat endpoint dasar (contoh: operasi CRUD) untuk berinteraksi dengan skema tabel yang sudah dibuat.
- Integrasikan endpoint tersebut di dalam aplikasi Elysia agar dapat memproses request dan melakukan aksi ke database via Drizzle ORM.

### 6. Validasi
- Jalankan aplikasi dan pastikan server menyala tanpa error.
- Lakukan pengetesan pada endpoint yang dibuat untuk memastikan koneksi ke MySQL dan logika kode berjalan dengan baik.

## Catatan Implementasi
- Tuliskan kode secara modular dan bersih (Clean Code) agar ke depannya mudah untuk di-*maintenance*.
- Hindari meletakkan kredensial database (`DB_USER`, `DB_PASS`, dsb) di dalam baris kode. Selalu gunakan file environment (`.env`).
- Pastikan menggunakan penamaan endpoint, fungsi, dan variabel yang deskriptif.
- Jangan lupa sediakan komentar secukupnya untuk *logic* yang sekiranya kompleks.
- Sediakan file `README.md` terpisah yang menjelaskan cara melakukan instalasi, *run*, dan migrasi agar developer lain bisa menjalankannya dengan mudah di lokal.
