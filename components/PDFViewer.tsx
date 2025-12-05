'use client';

interface PDFViewerProps {
  pdfKey: string | null;
  onClose: () => void;
}

export default function PDFViewer({ pdfKey, onClose }: PDFViewerProps) {
  if (!pdfKey) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-6xl h-[90vh] flex flex-col">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-bold text-gray-800">PDF Preview</h2>
          <button
            onClick={onClose}
            className="text-gray-600 hover:text-gray-800 text-3xl font-bold"
          >
            ×
          </button>
        </div>
        <div className="flex-1 overflow-hidden">
          <iframe
            src={`/api/view?key=${encodeURIComponent(pdfKey)}`}
            className="w-full h-full"
            title="PDF Viewer"
          />
        </div>
      </div>
    </div>
  );
}
