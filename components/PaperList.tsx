import React, { useRef } from 'react';
import { Paper } from '../types';

interface PaperListProps {
  papers: Paper[];
  activePaperId: string | null;
  onSelectPaper: (id: string) => void;
  onUpload: (files: FileList) => void;
  isUploading: boolean;
}

const PaperList: React.FC<PaperListProps> = ({
  papers,
  activePaperId,
  onSelectPaper,
  onUpload,
  isUploading
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onUpload(e.target.files);
    }
    // Reset input
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-white border-r border-slate-200 min-w-[300px] max-w-md">
      {/* Header & Upload */}
      <div className="p-4 border-b border-slate-100 shadow-sm z-10 bg-white">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-slate-800">Library</h2>
          <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
            {papers.length} Papers
          </span>
        </div>
        
        <input
          type="file"
          multiple
          accept=".pdf"
          ref={fileInputRef}
          className="hidden"
          onChange={handleFileChange}
        />
        
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={isUploading}
          className={`w-full flex justify-center items-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${
            isUploading 
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
              : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm hover:shadow-md'
          }`}
        >
          {isUploading ? (
             <>
               <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-slate-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
               Processing...
             </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="size-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
              </svg>
              Import PDF
            </>
          )}
        </button>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {papers.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-slate-400 text-center px-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="size-12 mb-2 text-slate-300">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
            </svg>
            <p className="text-sm">No papers in this partition.</p>
            <p className="text-xs mt-1">Import a PDF to get started.</p>
          </div>
        ) : (
          papers.map((paper) => (
            <div
              key={paper.id}
              onClick={() => onSelectPaper(paper.id)}
              className={`p-4 rounded-lg cursor-pointer border transition-all duration-200 ${
                activePaperId === paper.id
                  ? 'bg-indigo-50 border-indigo-200 shadow-sm ring-1 ring-indigo-200'
                  : 'bg-white border-transparent hover:border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="flex justify-between items-start mb-1">
                 <h3 className={`text-sm font-bold line-clamp-2 leading-tight ${activePaperId === paper.id ? 'text-indigo-900' : 'text-slate-800'}`}>
                    {paper.isProcessing ? (
                        <span className="italic text-slate-500">Analyzing... {paper.fileName}</span>
                    ) : (
                        paper.title || paper.fileName
                    )}
                 </h3>
              </div>
              
              {!paper.isProcessing && (
                <>
                  <p className="text-xs text-slate-500 mb-2 truncate">
                    {paper.authors.length > 0 ? paper.authors.join(', ') : 'Unknown Author'}
                  </p>
                  
                  <div className="flex items-center justify-between text-[10px] text-slate-400 uppercase tracking-wider font-medium">
                    <span className="truncate max-w-[70%]">{paper.journal || 'Preprint'}</span>
                    <span>{paper.publishDate || new Date(paper.dateAdded).getFullYear()}</span>
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default PaperList;
