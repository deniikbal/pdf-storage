import { neon } from '@neondatabase/serverless';
import { PDFMetadata } from '@/types/pdf';

const sql = neon(process.env.DATABASE_URL!);

export async function createPDFRecord(data: Omit<PDFMetadata, 'id' | 'uploaded_at'>) {
  const result = await sql`
    INSERT INTO pdfs (filename, original_name, file_size, r2_key)
    VALUES (${data.filename}, ${data.original_name}, ${data.file_size}, ${data.r2_key})
    RETURNING *
  `;
  return result[0] as PDFMetadata;
}

export async function getAllPDFs() {
  const result = await sql`
    SELECT * FROM pdfs ORDER BY uploaded_at DESC
  `;
  return result as PDFMetadata[];
}

export async function deletePDFRecord(id: number) {
  await sql`DELETE FROM pdfs WHERE id = ${id}`;
}

export async function searchPDFs(query: string) {
  const result = await sql`
    SELECT * FROM pdfs 
    WHERE original_name ILIKE ${`%${query}%`}
    ORDER BY uploaded_at DESC
  `;
  return result as PDFMetadata[];
}
