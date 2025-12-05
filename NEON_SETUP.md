# Setup Neon Postgres

## Langkah 1: Buat Neon Account & Project

1. **Buka [Neon Console](https://console.neon.tech)**
2. **Sign up** atau **Login** (bisa pakai GitHub, Google, atau email)
3. Setelah login, klik **Create a project** (jika belum ada)
4. Isi form:
   - **Project name**: `pdf-storage` (atau nama lain)
   - **Region**: Pilih yang terdekat (misal: AWS US East untuk global, atau sesuai kebutuhan)
   - **Postgres version**: Biarkan default (latest)
5. Klik **Create project**

## Langkah 2: Dapatkan Connection String

Setelah project dibuat, Anda akan melihat **Connection Details**:

### Format Connection String:
```
postgresql://[user]:[password]@[host]/[database]?sslmode=require
```

### Contoh:
```
postgresql://neondb_owner:npg_IeFXi3BHL7KE@ep-frosty-waterfall-ahhzo23z-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require
```

### Cara Copy:
1. Di Neon Dashboard, klik **Connection Details**
2. Pilih **Connection string**
3. Pilih **Pooled connection** (recommended untuk serverless)
4. Copy string yang muncul
5. Paste ke `.env.local` sebagai `DATABASE_URL`

## Langkah 3: Setup Database Table

### Via Neon SQL Editor (Recommended):

1. Di Neon Console, klik **SQL Editor** di sidebar
2. Copy SQL dari file `setup.sql`:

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

3. Paste di SQL Editor
4. Klik **Run** atau tekan `Ctrl+Enter`
5. Verifikasi table dibuat dengan query:
```sql
SELECT * FROM pdfs;
```

### Via psql (Alternative):

```bash
psql "postgresql://neondb_owner:npg_IeFXi3BHL7KE@ep-frosty-waterfall-ahhzo23z-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require" -f setup.sql
```

## Langkah 4: Update .env.local

File `.env.local` Anda sudah diupdate dengan connection string:

```env
# Cloudflare R2 Configuration
R2_ENDPOINT=https://55ed021853678061255332dfff03db56.r2.cloudflarestorage.com
R2_ACCESS_KEY_ID=76fd0db21dca7fcd9a018adb0cfccecd
R2_SECRET_ACCESS_KEY=87d4e71fbb96defde721d0af46a92ae86751df1b440c86b707f73110e74523ed
R2_BUCKET_NAME=pdf

# Neon Postgres
DATABASE_URL=postgresql://neondb_owner:npg_IeFXi3BHL7KE@ep-frosty-waterfall-ahhzo23z-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require
```

## Langkah 5: Test Connection

```bash
npm run dev
```

Buka http://localhost:3000 dan test:
1. Upload PDF
2. Lihat list
3. Search
4. View PDF
5. Delete PDF

## Keuntungan Neon Postgres

✅ **Free tier generous**: 0.5 GB storage, 3 GB data transfer/month
✅ **Serverless**: Auto-scale, pay per use
✅ **Fast**: Connection pooling built-in
✅ **Branching**: Bisa buat database branches untuk testing
✅ **No sleep**: Database tidak sleep seperti Heroku
✅ **Global**: Deploy di berbagai region

## Troubleshooting

### Error: "connection refused"
- Pastikan connection string benar
- Cek apakah project Neon masih aktif
- Pastikan `sslmode=require` ada di connection string

### Error: "relation pdfs does not exist"
- Jalankan `setup.sql` di SQL Editor
- Atau manual create table

### Error: "too many connections"
- Gunakan **Pooled connection** (bukan Direct connection)
- Connection string harus include `-pooler` di hostname

### Slow queries
- Pastikan indexes sudah dibuat (ada di `setup.sql`)
- Check query di Neon Monitoring dashboard

## Deploy ke Vercel

Saat deploy ke Vercel:

1. Push code ke GitHub
2. Import project di Vercel
3. Tambahkan environment variable:
   - Key: `DATABASE_URL`
   - Value: Connection string dari Neon
4. Deploy!

Neon connection string bisa digunakan langsung di Vercel tanpa konfigurasi tambahan.

## Tips

1. **Backup**: Neon auto-backup, tapi bisa manual export via SQL Editor
2. **Monitoring**: Cek usage di Neon Dashboard > Monitoring
3. **Branching**: Buat branch untuk testing tanpa affect production
4. **Security**: Jangan commit `.env.local` ke Git
5. **Performance**: Gunakan pooled connection untuk serverless apps

Selesai! Database Neon sudah siap digunakan. 🚀
