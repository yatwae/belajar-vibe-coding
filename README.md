# Backend API: Elysia.js + Drizzle + MySQL dengan Bun

Project ini merupakan backend RESTful API sederhana untuk mengelola data user menggunakan runtime **Bun**, framework **Elysia.js**, ORM **Drizzle**, dan database **MySQL**.

## Kebutuhan (Tech Stack)
- [Bun](https://bun.sh/) (Runtime)
- [Elysia.js](https://elysiajs.com/) (Web Framework)
- [Drizzle ORM](https://orm.drizzle.team/) (ORM)
- [MySQL](https://www.mysql.com/) (Database)

## Struktur Project
```
├── drizzle/              # File migrasi SQL hasil generate Drizzle Kit
├── src/
│   ├── db/
│   │   ├── index.ts      # Koneksi database MySQL dengan Drizzle pool
│   │   └── schema.ts     # Skema tabel database (tabel 'users')
│   ├── routes/
│   │   └── users.ts      # Routing API CRUD endpoint
│   └── index.ts          # Entry point utama aplikasi
├── .env.example          # Template environment variable
├── drizzle.config.ts     # Konfigurasi Drizzle Kit
├── package.json
└── tsconfig.json
```

## Cara Menjalankan Project

### 1. Kloning dan Instalasi
Pastikan Bun sudah terinstall di komputer Anda. Lalu install seluruh dependensi dengan perintah:
```bash
bun install
```

### 2. Konfigurasi Environment Variables
Salin file `.env.example` menjadi `.env` lalu sesuaikan kredensial database MySQL Anda:
```bash
cp .env.example .env
```
Isi file `.env`:
```env
PORT=3000
DATABASE_URL=mysql://username:password@localhost:3306/nama_database
```

### 3. Migrasi Database
Untuk generate file SQL migrasi dari skema typescript:
```bash
bun run db:generate
```

Untuk menerapkan (push) skema tabel langsung ke database MySQL:
```bash
bun run db:push
```

### 4. Menjalankan Server
Jalankan server dalam mode development (dengan hot reload otomatis):
```bash
bun run dev
```
Secara default, aplikasi akan berjalan di `http://localhost:3000`.

---

## Endpoint API

### 1. Home / Root
* **Path:** `GET /`
* **Response:**
  ```json
  {
    "message": "Hello World",
    "service": "Backend API Elysia + Drizzle + Bun"
  }
  ```

### 2. CRUD Users
* **Get All Users:** `GET /users`
* **Get User By ID:** `GET /users/:id`
* **Create User:** `POST /users`
  * **Body:**
    ```json
    {
      "name": "John Doe",
      "email": "johndoe@example.com"
    }
    ```
* **Update User:** `PUT /users/:id`
  * **Body:** (Semua properti bersifat opsional)
    ```json
    {
      "name": "John New Name",
      "email": "johnnew@example.com"
    }
    ```
* **Delete User:** `DELETE /users/:id`
