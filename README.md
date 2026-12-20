# CENTRAL INFORMATICS AGENCY

Website organisasi untuk menampilkan profil, program, library, dan ruang akses anggota CENTRAL INFORMATICS AGENCY.

## Teknologi

- Next.js 15 dengan App Router
- React 19
- TypeScript
- Tailwind CSS
- Prisma ORM
- PostgreSQL
- Auth.js / NextAuth v5
- Argon2 untuk hashing password

## Fitur

- Halaman beranda dengan profil, visi-misi, program, dan berita
- Library anggota, dokumentasi, artikel, dan lokasi organisasi
- Halaman login anggota
- Ruang anggota dengan antarmuka percakapan
- Halaman konsol administrator
- Autentikasi berbasis email atau username menggunakan NextAuth
- Model database untuk pengguna, organisasi, divisi, grup, pesan, konten, dan notifikasi

> Sebagian data pada halaman portal, admin, dan library saat ini masih menggunakan data statis atau demo. Prisma menyediakan struktur database untuk pengembangan integrasi data dinamis selanjutnya.

## Persyaratan

- Node.js 20 atau versi yang didukung Next.js
- npm
- PostgreSQL

## Instalasi

1. Masuk ke direktori project.

```bash
cd D:\CIA\CCIA
```

2. Pasang dependensi.

```bash
npm install
```

3. Buat file environment dari contoh yang tersedia.

```bash
copy .env.example .env
```

4. Isi `.env` dengan konfigurasi PostgreSQL dan akun administrator.

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"
AUTH_SECRET="replace-with-a-long-random-string"
ADMIN_EMAIL="admin@example.com"
ADMIN_USERNAME="admin"
ADMIN_PASSWORD="change-this-password"
```

`AUTH_SECRET` dapat dibuat dengan:

```bash
npx auth secret
```

5. Siapkan database Prisma.

```bash
npm run db:generate
npm run db:migrate
```

6. Buat akun administrator awal.

```bash
npm run db:seed
```

## Menjalankan Aplikasi

Mode pengembangan:

```bash
npm run dev
```

Buka `http://localhost:3000`.

Build production:

```bash
npm run build
npm run start
```

## Akun dan Autentikasi

Akun administrator dibuat melalui variabel:

- `ADMIN_EMAIL`
- `ADMIN_USERNAME`
- `ADMIN_PASSWORD`

Login tersedia pada `/member-access`. Pengguna dapat masuk menggunakan email atau username beserta password.

Rute utama:

| Rute | Keterangan |
| --- | --- |
| `/` | Beranda |
| `/library/anggota` | Daftar anggota |
| `/library/dokumentasi` | Dokumentasi sesi |
| `/library/artikel` | Artikel dan catatan |
| `/library/maps` | Lokasi organisasi |
| `/member-access` | Login anggota |
| `/member-portal` | Ruang anggota |
| `/admin` | Konsol administrator |

## Perintah Database

```bash
npm run db:generate   # Membuat Prisma Client
npm run db:migrate    # Membuat dan menerapkan migration pada development
npm run db:deploy     # Menerapkan migration yang sudah ada pada production
npm run db:seed       # Membuat/memperbarui akun administrator
```

## Struktur Utama

```text
app/
  page.tsx              # Halaman beranda
  admin/                # Konsol administrator
  library/              # Halaman library
  member-access/        # Halaman login
  member-portal/        # Ruang anggota
  api/auth/             # Handler NextAuth
components/
  site-header.tsx       # Navigasi utama
  library-page.tsx      # Layout halaman library
  home-hero.tsx         # Hero beranda
  footer.tsx            # Footer
lib/
  prisma.ts             # Instance Prisma Client
prisma/
  schema.prisma         # Model database
  seed.js               # Seed akun administrator
```

## Catatan Pengembangan

- Selalu gunakan database PostgreSQL yang terpisah untuk development dan production.
- Jangan commit `.env` atau kredensial asli ke repository.
- Perbarui `AUTH_SECRET` jika environment berubah atau untuk deployment production.