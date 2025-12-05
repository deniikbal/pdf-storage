# Setup Database Manual via Neon Console

Karena ada masalah dengan connection string, mari kita setup database secara manual via Neon Console.

## Langkah 1: Buka Neon SQL Editor

1. Login ke [https://console.neon.tech](https://console.neon.tech)
2. Pilih project Anda (yang connection string-nya: `ep-frosty-waterfall-ahhzo23z`)
3. Di sidebar kiri, klik **"SQL Editor"** atau **"Query"**

## Langkah 2: Jalankan SQL untuk Create Table

Copy SQL di bawah ini dan paste di SQL Editor:

```sql
-- Create table untuk menyimpan metadata PDF
CREATE TABLE IF NOT EXISTS pdfs (
  id SERIAL PRIMARY KEY,
  filename VARCHAR(255) NOT NULL,
  original_name VARCHAR(255) NOT NULL,
  file_size INTEGER NOT NULL,
  uploaded_at TIMESTAMP DEFAULT NOW(),
  r2_key VARCHAR(255) UNIQUE NOT NULL
);

-- Create indexes untuk performance
CREATE INDEX IF NOT EXISTS idx_original_name ON pdfs(original_name);
CREATE INDEX IF NOT EXISTS idx_uploaded_at ON pdfs(uploaded_at DESC);
```

## Langkah 3: Run Query

1. Setelah paste SQL di atas, klik tombol **"Run"** atau tekan `Ctrl+Enter`
2. Tunggu sampai muncul pesan sukses
3. Verifikasi table sudah dibuat dengan query:

```sql
SELECT * FROM pdfs;
```

Harusnya return empty result (0 rows) karena belum ada data.

## Langkah 4: Dapatkan Connection String yang Benar

Setelah table dibuat, kita perlu connection string yang valid:

1. Di Neon Console, klik **"Dashboard"**
2. Lihat section **"Connection Details"**
3. **PENTING:** Pastikan pilih **"Pooled connection"** (toggle ON)
4. Copy connection string yang muncul
5. Paste connection string tersebut di sini atau update langsung di `.env.local`

**Format yang benar:**
```
postgresql://[user]:[password]@[host]-pooler.us-east-1.aws.neon.tech/[database]?sslmode=require
```

**Ciri-ciri connection string yang valid:**
- ✅ Ada `-pooler` di hostname
- ✅ Password tidak ada spasi
- ✅ Ada `?sslmode=require` di akhir
- ✅ Region sesuai (us-east-1, eu-central-1, dll)

## Langkah 5: Update .env.local

Setelah dapat connection string yang benar, update file `.env.local`:

```env
DATABASE_URL=postgresql://[PASTE_CONNECTION_STRING_DISINI]
```

## Langkah 6: Test Aplikasi

```bash
npm run dev
```

Buka http://localhost:3000 dan test upload PDF.

---

## Troubleshooting

### Jika masih error "password authentication failed":

**Kemungkinan penyebab:**
1. Connection string expired atau salah
2. Password berubah
3. Region tidak sesuai
4. Database sudah dihapus

**Solusi:**

#### Opsi 1: Reset Password
1. Di Neon Console → Settings → Reset Password
2. Copy connection string baru
3. Update `.env.local`

#### Opsi 2: Buat Project Baru
1. Klik **"New Project"**
2. Nama: `pdf-storage-new`
3. Region: Pilih yang berbeda (misal: AWS US West atau EU Central)
4. Copy connection string
5. Jalankan SQL create table di SQL Editor
6. Update `.env.local`

#### Opsi 3: Cek Region
Connection string Anda menunjukkan region `us-east-1`. Pastikan:
- Project Neon Anda memang di region tersebut
- Tidak ada firewall yang block koneksi ke region tersebut

---

## Alternative: Gunakan Database Lain

Jika Neon terus bermasalah, Anda bisa gunakan:

### 1. Vercel Postgres
- Gratis 256 MB
- Terintegrasi dengan Vercel
- Setup mudah

### 2. Supabase
- Gratis 500 MB
- Include auth & storage
- Dashboard bagus

### 3. Railway
- Gratis $5 credit/month
- Support PostgreSQL
- Deploy mudah

---

**Setelah table berhasil dibuat dan connection string valid, aplikasi akan jalan dengan baik!**
