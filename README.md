# 📄 PDF Storage App

Aplikasi personal untuk menyimpan, mencari, dan melihat file PDF dengan mudah.

![Next.js](https://img.shields.io/badge/Next.js-14+-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4+-38B2AC?style=flat-square&logo=tailwind-css)

## ✨ Features

- 📤 **Upload PDF** - Drag & drop atau file picker
- 🔍 **Search** - Real-time search by nama file
- 👁️ **Preview** - View PDF langsung di browser
- 🗑️ **Delete** - Hapus PDF dengan mudah
- 🎨 **Modern UI** - Gradient colorful & responsive
- ⚡ **Fast** - Serverless architecture

## 🚀 Quick Start

**Setup dalam 15 menit!** Ikuti panduan: [`QUICKSTART.md`](QUICKSTART.md)

## Tech Stack

- **Next.js 14+** (App Router, TypeScript)
- **Tailwind CSS** untuk styling
- **Cloudflare R2** untuk object storage
- **Neon Postgres** untuk metadata
- **AWS SDK** untuk R2 client

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup Cloudflare R2

1. Login ke Cloudflare Dashboard
2. Buat R2 bucket baru
3. Generate API token di R2 > Manage R2 API Tokens
4. Copy Account ID, Access Key ID, dan Secret Access Key

### 3. Setup Neon Postgres

1. Login ke [Neon Console](https://console.neon.tech)
2. Buat project baru atau gunakan existing
3. Copy connection string

### 4. Create Database Table

Jalankan SQL ini di Neon SQL Editor:

```sql
CREATE TABLE pdfs (
  id SERIAL PRIMARY KEY,
  filename VARCHAR(255) NOT NULL,
  original_name VARCHAR(255) NOT NULL,
  file_size INTEGER NOT NULL,
  uploaded_at TIMESTAMP DEFAULT NOW(),
  r2_key VARCHAR(255) UNIQUE NOT NULL
);
```

### 5. Environment Variables

Copy `.env.local.example` ke `.env.local` dan isi dengan credentials Anda:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` dengan data Anda:

```env
# Dari Cloudflare R2
R2_ENDPOINT=https://YOUR_ACCOUNT_ID.r2.cloudflarestorage.com
R2_ACCESS_KEY_ID=your_access_key_id
R2_SECRET_ACCESS_KEY=your_secret_access_key
R2_BUCKET_NAME=your_bucket_name

# Dari Neon Console (Dashboard > Connection Details)
DATABASE_URL=postgresql://user:password@host-pooler.region.aws.neon.tech/database?sslmode=require
```

**Penting:** Gunakan **Pooled connection** dari Neon (hostname harus ada `-pooler`)

### 5b. Setup Database (Automated)

Jalankan script untuk create table otomatis:

```bash
node scripts/setup-db.js
```

Atau manual via Neon SQL Editor (copy paste dari `setup.sql`)

### 6. Run Development Server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000)

## Deploy ke Vercel

1. Push code ke GitHub
2. Import project di Vercel
3. Tambahkan environment variables di Vercel Dashboard
4. Deploy!

## Fitur

- ✅ Upload PDF dengan drag & drop
- ✅ Search PDF by nama
- ✅ Preview PDF di browser
- ✅ Delete PDF
- ✅ UI modern dengan gradient colorful
- ✅ Responsive design

## 📚 Dokumentasi

- **[QUICKSTART.md](QUICKSTART.md)** - Setup cepat (15 menit)
- **[NEON_SETUP.md](NEON_SETUP.md)** - Setup Neon Postgres detail
- **[GET_NEON_CONNECTION.md](GET_NEON_CONNECTION.md)** - Cara dapat connection string
- **[TROUBLESHOOTING.md](TROUBLESHOOTING.md)** - Solusi error umum
- **[COMMANDS.md](COMMANDS.md)** - Command reference

## 🛠️ Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build production
npm run start        # Start production server

# Database
npm run setup-db     # Setup database table
npm run type-check   # TypeScript check
```

## 📁 Struktur Project

```
pdf-storage/
├── app/
│   ├── api/              # API routes (upload, view, delete)
│   ├── page.tsx          # Main page
│   └── layout.tsx        # Root layout
├── components/           # React components
│   ├── UploadZone.tsx    # Drag & drop upload
│   ├── PDFList.tsx       # List & search PDFs
│   └── PDFViewer.tsx     # PDF preview modal
├── lib/
│   ├── r2.ts            # Cloudflare R2 client
│   └── db.ts            # Neon Postgres queries
├── scripts/
│   └── setup-db.js      # Database setup script
└── types/
    └── pdf.ts           # TypeScript types
```

## 🔒 Security

- ✅ Environment variables tidak di-commit (`.gitignore`)
- ✅ SSL/TLS untuk database connection
- ✅ Signed URLs untuk R2 access
- ✅ Input validation untuk upload

## 💰 Cost

**Free tier:**
- Cloudflare R2: 10 GB storage gratis
- Neon Postgres: 0.5 GB storage, 3 GB transfer/month
- Vercel: 100 GB bandwidth/month

**Cukup untuk personal use!**
