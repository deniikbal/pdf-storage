'use client';

import { useState, useEffect } from 'react';
import UploadZone from '@/components/UploadZone';
import PDFList from '@/components/PDFList';
import PDFViewer from '@/components/PDFViewer';
import { PDFMetadata } from '@/types/pdf';

export default function Home() {
  const [pdfs, setPdfs] = useState<PDFMetadata[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewingPDF, setViewingPDF] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchPDFs = async (query = '') => {
    setLoading(true);
    try {
      const url = query ? `/api/pdfs?q=${encodeURIComponent(query)}` : '/api/pdfs';
      const res = await fetch(url);
      const data = await res.json();
      if (data.success) {
        setPdfs(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch PDFs:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPDFs();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchPDFs(searchQuery);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleDelete = async (id: number, r2_key: string) => {
    if (!confirm('Delete this PDF?')) return;

    try {
      const res = await fetch('/api/delete', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, r2_key }),
      });
      const data = await res.json();
      if (data.success) {
        fetchPDFs(searchQuery);
      }
    } catch (error) {
      console.error('Delete failed:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            PDF Storage
          </h1>
          <p className="text-gray-600">Upload, search, and view your PDFs easily</p>
        </header>

        <div className="max-w-4xl mx-auto mb-12">
          <UploadZone onUploadSuccess={() => fetchPDFs(searchQuery)} />
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="mb-6">
            <input
              type="text"
              placeholder="🔍 Search PDFs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-6 py-4 rounded-xl border-2 border-gray-300 focus:border-purple-500 focus:outline-none text-lg"
            />
          </div>

          {loading ? (
            <div className="text-center py-12 text-gray-600">Loading...</div>
          ) : (
            <PDFList
              pdfs={pdfs}
              onDelete={handleDelete}
              onView={setViewingPDF}
            />
          )}
        </div>
      </div>

      <PDFViewer pdfKey={viewingPDF} onClose={() => setViewingPDF(null)} />
    </div>
  );
}
