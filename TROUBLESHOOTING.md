# 🔧 Troubleshooting Guide

## Database Issues

### ❌ Error: "password authentication failed for user"

**Penyebab:**
- Connection string salah atau expired
- Password berubah
- Database dihapus

**Solusi:**
1. Login ke [Neon Console](https://console.neon.tech)
2. Pilih project Anda
3. Dashboard → **Connection Details**
4. Toggle **Pooled connection**
5. Copy connection string baru
6. Update `DATABASE_URL` di `.env.local`
7. Test: `node scripts/setup-db.js`

📖 Baca: `GET_NEON_CONNECTION.md`

---

### ❌ Error: "relation 'pdfs' does not exist"

**Penyebab:**
- Table belum dibuat di database

**Solusi:**

**Opsi 1 - Via Script:**
```bash
node scripts/setup-db.js
```

**Opsi 2 - Via Neon SQL Editor:**
1. Buka Neon Console → **SQL Editor**
2. Copy paste isi file `setup.sql`
3. Klik **Run**

**Opsi 3 - Via psql:**
```bash
psql "YOUR_DATABASE_URL" -f setup.sql
```

---

### ❌ Error: "too many connections"

**Penyebab:**
- Menggunakan direct connection bukan pooled

**Solusi:**
- Pastikan connection string menggunakan **pooled connection**
- Hostname harus ada `-pooler` di dalamnya
- Contoh: `ep-xxx-pooler.us-east-1.aws.neon.tech`

---

## R2 Storage Issues

### ❌ Error: "Failed to upload" / "Access Denied"

**Penyebab:**
- R2 credentials salah
- Bucket name salah
- API token tidak punya permission

**Solusi:**
1. Cek `.env.local`:
   - `R2_ENDPOINT` format benar?
   - `R2_ACCESS_KEY_ID` benar?
   - `R2_SECRET_ACCESS_KEY` benar?
   - `R2_BUCKET_NAME` sesuai dengan bucket yang dibuat?

2. Verifikasi di Cloudflare:
   - Login Cloudflare Dashboard
   - R2 → Cek bucket name
   - Manage R2 API Tokens → Cek token masih aktif
   - Cek permissions: harus **Object Read & Write**

3. Buat token baru jika perlu:
   - Delete token lama
   - Create API token baru
   - Update credentials di `.env.local`

---

### ❌ Error: "Bucket not found"

**Penyebab:**
- Bucket name salah atau bucket dihapus

**Solusi:**
1. Login Cloudflare Dashboard → R2
2. Cek nama bucket yang ada
3. Update `R2_BUCKET_NAME` di `.env.local` sesuai nama yang benar
4. Atau buat bucket baru dengan nama yang sama

---

## Upload Issues

### ❌ PDF tidak bisa di-upload

**Penyebab:**
- File bukan PDF
- File terlalu besar
- Network error

**Solusi:**
1. Pastikan file adalah PDF (`.pdf`)
2. Cek ukuran file (max ~100MB untuk free tier)
3. Cek browser console untuk error detail
4. Cek network tab di DevTools

---

### ❌ Upload stuck di "Uploading..."

**Penyebab:**
- Network lambat
- R2 endpoint tidak accessible
- CORS issue

**Solusi:**
1. Refresh page dan coba lagi
2. Cek internet connection
3. Cek browser console untuk error
4. Test dengan file PDF yang lebih kecil

---

## View/Preview Issues

### ❌ PDF tidak bisa di-view / blank screen

**Penyebab:**
- File tidak ada di R2
- CORS settings
- Browser PDF viewer issue

**Solusi:**
1. Cek apakah file berhasil di-upload:
   - Login Cloudflare Dashboard → R2 → Bucket
   - Lihat apakah file ada di list

2. Cek browser console untuk error

3. Test dengan browser lain (Chrome, Firefox, Edge)

4. Cek CORS settings di R2 bucket (optional):
   - Bucket → Settings → CORS Policy
   - Add rule:
   ```json
   [
     {
       "AllowedOrigins": ["*"],
       "AllowedMethods": ["GET", "PUT", "DELETE"],
       "AllowedHeaders": ["*"]
     }
   ]
   ```

---

## Search Issues

### ❌ Search tidak menampilkan hasil

**Penyebab:**
- Database connection issue
- Index belum dibuat

**Solusi:**
1. Cek database connection
2. Pastikan indexes sudah dibuat:
   ```bash
   node scripts/setup-db.js
   ```
3. Test query manual di Neon SQL Editor:
   ```sql
   SELECT * FROM pdfs WHERE original_name ILIKE '%test%';
   ```

---

## Development Issues

### ❌ Error: "Module not found"

**Solusi:**
```bash
rm -rf node_modules package-lock.json
npm install
```

---

### ❌ TypeScript errors

**Solusi:**
```bash
npm run type-check
```

Atau restart VS Code / IDE

---

### ❌ Port 3000 already in use

**Solusi:**

**Windows:**
```bash
netstat -ano | findstr :3000
taskkill /PID [PID_NUMBER] /F
```

**Atau gunakan port lain:**
```bash
npm run dev -- -p 3001
```

---

## Deployment Issues (Vercel)

### ❌ Build failed di Vercel

**Penyebab:**
- Environment variables belum di-set
- TypeScript errors
- Missing dependencies

**Solusi:**
1. Cek build logs di Vercel dashboard
2. Pastikan semua env vars sudah di-set:
   - `R2_ENDPOINT`
   - `R2_ACCESS_KEY_ID`
   - `R2_SECRET_ACCESS_KEY`
   - `R2_BUCKET_NAME`
   - `DATABASE_URL`
3. Test build local:
   ```bash
   npm run build
   ```
4. Fix errors yang muncul

---

### ❌ App deployed tapi tidak jalan

**Solusi:**
1. Cek Vercel logs: Project → Deployments → [Latest] → View Function Logs
2. Cek environment variables sudah benar
3. Test database connection dari Vercel:
   - Buat API route test: `/api/test-db`
   - Query simple: `SELECT 1`
4. Cek R2 accessible dari Vercel region

---

## Performance Issues

### ❌ Upload lambat

**Solusi:**
- Gunakan region R2 yang dekat dengan user
- Compress PDF sebelum upload (optional)
- Cek internet speed

---

### ❌ List PDF lambat

**Solusi:**
- Pastikan indexes sudah dibuat
- Limit jumlah PDFs yang di-fetch (add pagination)
- Cek Neon database performance di Monitoring tab

---

## General Tips

### 🔍 Debug Mode

Tambahkan di `.env.local`:
```env
NODE_ENV=development
```

### 📊 Check Logs

**Local:**
- Browser console (F12)
- Terminal output

**Vercel:**
- Dashboard → Deployments → Function Logs
- Real-time logs

### 🧪 Test Connection

**Database:**
```bash
psql "YOUR_DATABASE_URL" -c "SELECT version();"
```

**R2:**
Test upload via Cloudflare Dashboard → R2 → Bucket → Upload

---

## Still Having Issues?

1. **Check all environment variables** di `.env.local`
2. **Restart development server**: `Ctrl+C` → `npm run dev`
3. **Clear cache**: Delete `.next` folder → `npm run dev`
4. **Check documentation**:
   - `QUICKSTART.md` - Quick setup
   - `NEON_SETUP.md` - Database setup
   - `GET_NEON_CONNECTION.md` - Connection string
   - `SETUP_GUIDE.md` - Full guide

5. **Check service status**:
   - [Cloudflare Status](https://www.cloudflarestatus.com/)
   - [Neon Status](https://neonstatus.com/)
   - [Vercel Status](https://www.vercel-status.com/)

---

**Masih error?** Cek error message di console dan search di dokumentasi! 🔍
