# 🚀 Quick Start Guide

## 1️⃣ Setup Cloudflare R2 (5 menit)

1. Login [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Klik **R2** → **Create bucket** → Nama: `pdf` → **Create**
3. Klik **Manage R2 API Tokens** → **Create API token**
4. Permissions: **Object Read & Write** → **Create**
5. **COPY** semua credentials yang muncul (Access Key ID, Secret, Endpoint)

## 2️⃣ Setup Neon Postgres (3 menit)

1. Login [Neon Console](https://console.neon.tech)
2. **New Project** → Nama: `pdf-storage` → **Create**
3. Di Dashboard, lihat **Connection Details**
4. Toggle **Pooled connection** → **Copy** connection string

## 3️⃣ Setup Environment Variables (2 menit)

Buat file `.env.local` di root folder:

```env
# Cloudflare R2
R2_ENDPOINT=https://[ACCOUNT_ID].r2.cloudflarestorage.com
R2_ACCESS_KEY_ID=[ACCESS_KEY_ID]
R2_SECRET_ACCESS_KEY=[SECRET_ACCESS_KEY]
R2_BUCKET_NAME=pdf

# Neon Postgres
DATABASE_URL=postgresql://[USER]:[PASSWORD]@[HOST]-pooler.[REGION].aws.neon.tech/neondb?sslmode=require
```

**Ganti** `[...]` dengan credentials Anda.

## 4️⃣ Setup Database Table (1 menit)

```bash
node scripts/setup-db.js
```

Atau manual:
1. Buka Neon Console → **SQL Editor**
2. Copy paste isi file `setup.sql`
3. Klik **Run**

## 5️⃣ Run Development Server

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000)

## 6️⃣ Test Aplikasi

1. ✅ Drag & drop file PDF
2. ✅ Lihat PDF muncul di list
3. ✅ Klik **View PDF** untuk preview
4. ✅ Test search dengan ketik nama file
5. ✅ Klik **×** untuk delete

## 7️⃣ Deploy ke Vercel (5 menit)

1. Push code ke GitHub
2. Login [Vercel](https://vercel.com) → **New Project**
3. Import repository GitHub
4. Tambahkan **Environment Variables**:
   - `R2_ENDPOINT`
   - `R2_ACCESS_KEY_ID`
   - `R2_SECRET_ACCESS_KEY`
   - `R2_BUCKET_NAME`
   - `DATABASE_URL`
5. **Deploy**

Done! 🎉

---

## 🆘 Troubleshooting

### Error: "password authentication failed"
→ Dapatkan connection string baru dari Neon Console
→ Baca: `GET_NEON_CONNECTION.md`

### Error: "Failed to upload"
→ Cek R2 credentials di `.env.local`
→ Pastikan bucket name benar

### Error: "relation pdfs does not exist"
→ Jalankan `node scripts/setup-db.js`
→ Atau manual create table via Neon SQL Editor

### PDF tidak bisa di-view
→ Cek browser console untuk error
→ Pastikan file berhasil di-upload ke R2

---

## 📚 Dokumentasi Lengkap

- **Setup R2**: Lihat `SETUP_GUIDE.md`
- **Setup Neon**: Lihat `NEON_SETUP.md`
- **Get Connection String**: Lihat `GET_NEON_CONNECTION.md`
- **Commands**: Lihat `COMMANDS.md`

---

**Total waktu setup: ~15 menit** ⏱️

Selamat coding! 🚀
