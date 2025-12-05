# Panduan Setup PDF Storage

## Langkah 1: Setup Cloudflare R2

### Membuat Bucket
1. Login ke [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Pilih **R2** dari sidebar
3. Klik **Create bucket**
4. Beri nama bucket (contoh: `pdf-storage`)
5. Pilih region (pilih yang terdekat)
6. Klik **Create bucket**

### Generate API Token
1. Di halaman R2, klik **Manage R2 API Tokens**
2. Klik **Create API token**
3. Beri nama token (contoh: `pdf-storage-token`)
4. Permissions: pilih **Object Read & Write**
5. Klik **Create API Token**
6. **PENTING**: Copy dan simpan:
   - Access Key ID
   - Secret Access Key
   - Endpoint URL (format: `https://ACCOUNT_ID.r2.cloudflarestorage.com`)

### CORS Configuration (Optional)
Jika ingin akses langsung dari browser:
1. Pilih bucket Anda
2. Klik **Settings** > **CORS Policy**
3. Tambahkan rule:
```json
[
  {
    "AllowedOrigins": ["*"],
    "AllowedMethods": ["GET", "PUT", "DELETE"],
    "AllowedHeaders": ["*"]
  }
]
```

## Langkah 2: Setup Vercel Postgres

### Membuat Database
1. Login ke [Vercel Dashboard](https://vercel.com)
2. Pilih project atau buat baru
3. Klik **Storage** tab
4. Klik **Create Database**
5. Pilih **Postgres**
6. Pilih region (pilih yang sama dengan deployment)
7. Klik **Create**

### Setup Table
1. Setelah database dibuat, klik **Query**
2. Copy isi file `setup.sql` dan paste di query editor
3. Klik **Run Query**
4. Verifikasi table `pdfs` sudah dibuat

### Get Connection Strings
1. Di halaman database, klik **Settings**
2. Scroll ke **Connection Strings**
3. Copy semua environment variables yang ditampilkan

## Langkah 3: Setup Environment Variables

1. Copy file `.env.local.example` ke `.env.local`:
```bash
cp .env.local.example .env.local
```

2. Edit `.env.local` dan isi dengan data Anda:

```env
# Dari Cloudflare R2
R2_ENDPOINT=https://YOUR_ACCOUNT_ID.r2.cloudflarestorage.com
R2_ACCESS_KEY_ID=your_access_key_id_here
R2_SECRET_ACCESS_KEY=your_secret_access_key_here
R2_BUCKET_NAME=pdf-storage

# Dari Vercel Postgres (copy paste semua)
POSTGRES_URL=postgres://...
POSTGRES_PRISMA_URL=postgres://...
POSTGRES_URL_NON_POOLING=postgres://...
POSTGRES_USER=default
POSTGRES_HOST=...
POSTGRES_PASSWORD=...
POSTGRES_DATABASE=verceldb
```

## Langkah 4: Install & Run

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Buka http://localhost:3000

## Langkah 5: Deploy ke Vercel

### Via GitHub
1. Push code ke GitHub repository
2. Login ke Vercel Dashboard
3. Klik **Add New** > **Project**
4. Import repository GitHub Anda
5. Vercel akan auto-detect Next.js

### Setup Environment Variables di Vercel
1. Di project settings, klik **Environment Variables**
2. Tambahkan semua variable dari `.env.local`:
   - `R2_ENDPOINT`
   - `R2_ACCESS_KEY_ID`
   - `R2_SECRET_ACCESS_KEY`
   - `R2_BUCKET_NAME`
   - Semua `POSTGRES_*` variables (sudah auto-added jika database di Vercel)

3. Klik **Deploy**

### Verifikasi Deployment
1. Tunggu deployment selesai
2. Klik URL yang diberikan Vercel
3. Test upload PDF
4. Test search
5. Test view PDF

## Troubleshooting

### Error: "Failed to upload"
- Cek R2 credentials di environment variables
- Pastikan bucket name benar
- Cek R2 API token masih aktif

### Error: "Failed to fetch PDFs"
- Cek Postgres connection strings
- Pastikan table `pdfs` sudah dibuat
- Cek di Vercel logs untuk error detail

### PDF tidak bisa di-view
- Cek CORS settings di R2 bucket
- Pastikan file berhasil di-upload ke R2
- Cek browser console untuk error

### Deployment gagal di Vercel
- Pastikan semua environment variables sudah diset
- Cek build logs di Vercel
- Pastikan `npm run build` berhasil di local

## Tips

1. **Backup Database**: Export table `pdfs` secara berkala
2. **Monitor Usage**: Cek R2 storage usage di Cloudflare Dashboard
3. **Security**: Jangan commit `.env.local` ke Git
4. **Performance**: R2 gratis untuk 10GB storage pertama
5. **Limits**: Vercel Postgres free tier: 256MB storage

## Support

Jika ada masalah:
1. Cek Vercel deployment logs
2. Cek browser console untuk error
3. Cek R2 bucket settings
4. Cek database connection
