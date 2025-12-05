export interface PDFMetadata {
  id: number;
  filename: string;
  original_name: string;
  file_size: number;
  uploaded_at: string;
  r2_key: string;
}

export interface UploadResponse {
  success: boolean;
  message?: string;
  data?: PDFMetadata;
}
