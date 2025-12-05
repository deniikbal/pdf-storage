# Cara Mendapatkan Neon Connection String yang Benar

## ⚠️ Error: "password authentication failed"

Ini terjadi karena:
1. Connection string expired atau salah
2. Password sudah berubah
3. Database sudah dihapus

## ✅ Solusi: Dapatkan Connection String Baru

### Langkah 1: Login ke Neon Console

1. Buka [https://console.neon.tech](https://console.neon.tech)
2. Login dengan akun Anda

### Langkah 2: Pilih atau Buat Project

**Jika sudah ada project:**
- Klik project yang ingin digunakan

**Jika belum ada project:**
1. Klik **New Project**
2. Beri nama: `pdf-storage`
3. Pilih region terdekat
4. Klik **Create Project**

### Langkah 3: Dapatkan Connection String

Setelah masuk ke project:

1. **Lihat Dashboard** - akan ada section **Connection Details**
2. Atau klik **Dashboard** di sidebar kiri
3. Cari section **Connection string**

### Langkah 4: Copy Connection String yang Benar

Ada 2 jenis connection:

#### A. Pooled Connection (RECOMMENDED untuk Next.js)
```
postgresql://[user]:[password]@[host]-pooler.[region].aws.neon.tech/[database]?sslmode=require
```

**Cara copy:**
1. Di Connection Details, pilih **Pooled connection**
2. Klik **Copy** atau select dan copy manual
3. Contoh hasil:
```
postgresql://alex:AbC123XyZ@ep-cool-name-123456-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require
```

#### B. Direct Connection (untuk psql)
```
postgresql://[user]:[password]@[host].[region].aws.neon.tech/[database]?sslmode=require
```

### Langkah 5: Update .env.local

1. Buka file `.env.local`
2. Replace `DATABASE_URL` dengan connection string yang baru:

```env
DATABASE_URL=postgresql://[PASTE_CONNECTION_STRING_DISINI]
```

**Contoh:**
```env
DATABASE_URL=postgresql://alex:AbC123XyZ@ep-cool-name-123456-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require
```

### Langkah 6: Test Connection

```bash
node scripts/setup-db.js
```

Jika berhasil, akan muncul:
```
✅ Table pdfs created
✅ Indexes created
✅ Table verified. Current rows: 0
🎉 Database setup complete!
```

## 🔍 Tips Mendapatkan Connection String

### Via Neon Dashboard:

1. **Dashboard** → **Connection Details** → **Connection string**
2. Toggle **Pooled connection** ON
3. Klik icon **Copy** di sebelah kanan
4. Paste ke `.env.local`

### Via Neon CLI (Advanced):

```bash
# Install Neon CLI
npm install -g neonctl

# Login
neonctl auth

# List projects
neonctl projects list

# Get connection string
neonctl connection-string [project-name]
```

## 📸 Screenshot Lokasi Connection String

Di Neon Console, connection string ada di:

```
Dashboard
  └── Connection Details
       ├── Host: ep-xxx-pooler.us-east-1.aws.neon.tech
       ├── Database: neondb
       ├── User: [username]
       ├── Password: [password]
       └── Connection string: [COPY INI] 👈
```

## ⚡ Quick Fix

Jika masih error, coba:

1. **Reset Password:**
   - Di Neon Console → Settings → Reset Password
   - Copy connection string baru

2. **Buat Database Baru:**
   - Klik **New Project**
   - Copy connection string yang fresh

3. **Check Region:**
   - Pastikan region accessible dari lokasi Anda
   - Coba region lain jika perlu

## 🎯 Format Connection String yang Benar

```
postgresql://USER:PASSWORD@HOST-pooler.REGION.aws.neon.tech/DATABASE?sslmode=require
```

**Komponen:**
- `USER`: Username database (biasanya `neondb_owner` atau custom)
- `PASSWORD`: Password (huruf, angka, simbol)
- `HOST`: Endpoint hostname (contoh: `ep-frosty-waterfall-ahhzo23z`)
- `REGION`: AWS region (contoh: `us-east-1`, `eu-central-1`)
- `DATABASE`: Nama database (default: `neondb`)

**Penting:**
- Harus ada `-pooler` di hostname untuk pooled connection
- Harus ada `?sslmode=require` di akhir
- Password tidak boleh ada spasi atau karakter special yang tidak di-encode

## ✅ Verifikasi Connection String

Test dengan psql:
```bash
psql "postgresql://[YOUR_CONNECTION_STRING]" -c "SELECT version();"
```

Jika berhasil, akan muncul versi PostgreSQL.

---

**Setelah dapat connection string yang benar, update `.env.local` dan jalankan:**

```bash
node scripts/setup-db.js
npm run dev
```

Good luck! 🚀
