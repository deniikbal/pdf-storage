import { NextRequest, NextResponse } from 'next/server';
import { getAllPDFs, searchPDFs } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get('q');

    const pdfs = query ? await searchPDFs(query) : await getAllPDFs();

    return NextResponse.json({ success: true, data: pdfs });
  } catch (error) {
    console.error('Fetch error:', error);
    return NextResponse.json({ success: false, message: 'Failed to fetch PDFs' }, { status: 500 });
  }
}
