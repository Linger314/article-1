export interface Paper {
  id: string;
  partitionId: string;
  title: string;
  authors: string[];
  journal: string;
  abstract: string;
  publishDate?: string;
  
  // User Generated Content
  lingerContent: string; // "Linger-本文核心"
  partnerNotes: string; // "伙伴-灵感及留言"
  
  // System
  fileName: string;
  dateAdded: number;
  isProcessing: boolean; // For AI extraction status
}

export interface Partition {
  id: string;
  name: string;
  icon?: string; 
}

export interface ProcessingStatus {
  file: string;
  status: 'pending' | 'processing' | 'success' | 'error';
  message?: string;
}
