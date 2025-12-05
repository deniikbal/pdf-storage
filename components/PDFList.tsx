'use client';

import { PDFMetadata } from '@/types/pdf';
import { useState } from 'react';

interface PDFListProps {
  pdfs: PDFMetadata[];
  onDelete: (id: number, r2_key: string) => void;
  onView: (r2_key: string) => void;
}

export default function PDFList({ pdfs, onDelete, onView }: PDFListProps) {
  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (pdfs.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <div className="text-6xl mb-4">📭</div>
        <p className="text-xl">No PDFs found</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {pdfs.map((pdf) => (
        <div
          key={pdf.id}
          className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all border-2 border-transparent hover:border-purple-300"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="text-4xl">📄</div>
            <button
              onClick={() => onDelete(pdf.id, pdf.r2_key)}
              className="text-red-500 hover:text-red-700 font-bold text-xl"
            >
              ×
            </button>
          </div>
          <h3 className="font-semibold text-gray-800 mb-2 truncate" title={pdf.original_name}>
            {pdf.original_name}
          </h3>
          <div className="text-sm text-gray-500 space-y-1 mb-4">
            <p>{formatFileSize(pdf.file_size)}</p>
            <p>{formatDate(pdf.uploaded_at)}</p>
          </div>
          <button
            onClick={() => onView(pdf.r2_key)}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-2 rounded-lg font-semibold hover:shadow-lg transition-all"
          >
            View PDF
          </button>
        </div>
      ))}
    </div>
  );
}
