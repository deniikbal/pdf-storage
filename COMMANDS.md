# Quick Commands Reference

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Type check
npm run type-check
```

## Database Setup

```bash
# Connect to Neon Postgres
# Copy content dari setup.sql dan paste di Neon SQL Editor
# Atau via psql:
psql "postgresql://neondb_owner:npg_IeFXi3BHL7KE@ep-frosty-waterfall-ahhzo23z-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require" -f setup.sql
```

## Deployment

```bash
# Install Vercel CLI (optional)
npm i -g vercel

# Deploy to Vercel
vercel

# Deploy to production
vercel --prod
```

## Testing Locally

1. Pastikan `.env.local` sudah diisi
2. Pastikan database table sudah dibuat
3. Run `npm run dev`
4. Buka http://localhost:3000
5. Test upload PDF
6. Test search
7. Test view PDF
8. Test delete PDF

## Environment Variables Checklist

- [ ] R2_ENDPOINT
- [ ] R2_ACCESS_KEY_ID
- [ ] R2_SECRET_ACCESS_KEY
- [ ] R2_BUCKET_NAME
- [ ] DATABASE_URL
