# 🚨 Cara Fix Error "password authentication failed" SEKARANG

## Masalah
Connection string Neon yang Anda punya sudah tidak valid atau password sudah berubah.

## ✅ Solusi Tercepat (5 Menit)

### Opsi 1: Setup Manual via Neon SQL Editor (RECOMMENDED)

**Langkah 1: Buka Neon Console**
1. Buka: https://console.neon.tech
2. Login dengan account Anda

**Langkah 2: Cari Project Anda**
- Cari project dengan endpoint: `ep-frosty-waterfall-ahhzo23z`
- Atau buat project baru jika tidak ada

**Langkah 3: Buka SQL Editor**
1. Di sidebar kiri, klik **"SQL Editor"**
2. Copy paste SQL ini:

```sql
CREATE TABLE IF NOT EXISTS pdfs (
  id SERIAL PRIMARY KEY,
  filename VARCHAR(255) NOT NULL,
  original_name VARCHAR(255) NOT NULL,
  file_size INTEGER NOT NULL,
  uploaded_at TIMESTAMP DEFAULT NOW(),
  r2_key VARCHAR(255) UNIQUE NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_original_name ON pdfs(original_name);
CREATE INDEX IF NOT EXISTS idx_uploaded_at ON pdfs(uploaded_at DESC);
```

3. Klik **"Run"** atau tekan `Ctrl+Enter`
4. Tunggu sampai muncul "Success"

**Langkah 4: Reset Password / Get New Connection String**
1. Di Neon Console, klik **"Dashboard"**
2. Klik **"Connection Details"** atau **"Settings"**
3. Klik **"Reset password"** atau **"Generate new password"**
4. Setelah reset, akan muncul connection string baru
5. **Toggle "Pooled connection" ON**
6. **Copy connection string yang baru**

**Langkah 5: Update .env.local**
1. Buka file `.env.local`
2. Ganti baris `DATABASE_URL=...` dengan connection string yang baru
3. Save file

**Langkah 6: Restart Dev Server**
```bash
# Stop server (Ctrl+C)
npm run dev
```

**Langkah 7: Test Upload**
- Buka http://localhost:3000
- Upload PDF
- Seharusnya sudah berhasil!

---

### Opsi 2: Gunakan Vercel Postgres (Alternatif)

Jika Neon terus bermasalah, gunakan Vercel Postgres:

**Langkah 1: Buat Vercel Postgres**
1. Login ke https://vercel.com
2. Pilih project atau buat baru
3. Klik tab **"Storage"**
4. Klik **"Create Database"**
5. Pilih **"Postgres"**
6. Pilih region
7. Klik **"Create"**

**Langkah 2: Get Connection Strings**
1. Setelah database ready, klik database
2. Klik tab **".env.local"**
3. Copy semua environment variables

**Langkah 3: Update .env.local**
Paste semua POSTGRES_* variables ke `.env.local`:
```env
POSTGRES_URL="..."
POSTGRES_PRISMA_URL="..."
POSTGRES_URL_NON_POOLING="..."
POSTGRES_USER="..."
POSTGRES_HOST="..."
POSTGRES_PASSWORD="..."
POSTGRES_DATABASE="..."
```

**Langkah 4: Setup Table**
1. Di Vercel Postgres dashboard, klik **"Query"**
2. Copy paste SQL dari `setup.sql`
3. Klik **"Run Query"**

**Langkah 5: Update Code**
Aplikasi sudah support Vercel Postgres (baru saja saya update).

**Langkah 6: Test**
```bash
npm run dev
```

---

### Opsi 3: Buat Project Neon Baru

Jika project lama bermasalah:

1. **Buat project baru:**
   - https://console.neon.tech → **"New Project"**
   - Nama: `pdf-storage-new`
   - Region: Pilih yang berbeda (misal: EU Central atau US West)
   - Klik **"Create"**

2. **Copy connection string:**
   - Setelah dibuat, copy connection string
   - Toggle **"Pooled connection"** ON

3. **Setup table:**
   - SQL Editor → paste SQL dari `setup.sql`
   - Run

4. **Update .env.local:**
   - Ganti `DATABASE_URL` dengan connection string baru

5. **Test:**
   ```bash
   npm run dev
   ```

---

## 🎯 Rekomendasi Saya

**Untuk development lokal:** Gunakan **Neon** (gratis, mudah)
**Untuk production:** Gunakan **Vercel Postgres** (terintegrasi langsung)

Atau gunakan keduanya:
- `.env.local` → Neon (development)
- Vercel env vars → Vercel Postgres (production)

---

## 📞 Butuh Bantuan?

Jika masih error setelah ikuti langkah di atas:

1. **Screenshot error** yang muncul
2. **Copy connection string baru** dari Neon Console
3. **Paste di chat** dan saya akan bantu update file

Atau langsung setup manual via SQL Editor (paling aman dan pasti berhasil).

---

**Pilih salah satu opsi di atas dan ikuti langkah-langkahnya. Aplikasi akan jalan!** 🚀
